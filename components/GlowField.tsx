"use client";

import { useEffect, useRef } from "react";

// ---------------------------------------------------------------
// A soft, slowly moving field of coloured light behind the hero.
// It leans toward your cursor. Built with OGL, a tiny WebGL library.
//
// Tuning knobs:
const INTENSITY = 1; // 0 = invisible, 1 = default, 1.5 = bolder
const RENDER_SCALE = 0.5; // 0.5 = draws at half resolution (the glow is soft, so nobody can tell)
// ---------------------------------------------------------------

const VERTEX = /* glsl */ `
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uFade;
uniform float uIntensity;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.02 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);
  float t = uTime * 0.05;

  // Two layers of slowly drifting noise, one bent by the other
  vec2 q = vec2(fbm(p * 1.6 + vec2(t, 0.0)), fbm(p * 1.6 + vec2(5.2, 1.3) - t));
  float f = fbm(p * 1.3 + 1.8 * q + t);
  float g = fbm(p * 2.0 + q * 2.0 - t);

  // A pool of light that follows the cursor
  float d = length(p - m);
  float cursor = exp(-d * d * 9.0);

  vec3 blue = vec3(0.486, 0.769, 1.0);
  vec3 indigo = vec3(0.43, 0.39, 1.0);
  vec3 amber = vec3(1.0, 0.78, 0.34);

  vec3 glow = vec3(0.0);
  glow += blue * smoothstep(0.35, 0.85, f) * 0.11;
  glow += indigo * smoothstep(0.45, 0.9, g) * 0.10;
  glow += amber * smoothstep(0.62, 0.95, f * q.x * 1.8) * 0.04;
  glow += blue * cursor * 0.18;

  // Melt into the page: soft vignette, and fade out toward the bottom edge
  float vignette = smoothstep(1.05, 0.35, length(p * vec2(0.75, 1.0)));
  float bottom = smoothstep(0.0, 0.4, vUv.y);
  glow *= vignette * bottom * uFade * uIntensity;

  // Tiny dither so dark gradients never show banding
  glow += (hash(gl_FragCoord.xy + uTime) - 0.5) / 255.0;
  glow = max(glow, 0.0);

  // Premultiplied alpha: the page shows through wherever there's no light
  float a = max(glow.r, max(glow.g, glow.b));
  gl_FragColor = vec4(glow, a);
}
`;

export default function GlowField({
  onActiveChange,
}: {
  onActiveChange?: (active: boolean) => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const host = wrap.parentElement ?? wrap;

    // Only run where it will look good and run smoothly:
    // desktop-class device, mouse, no reduced-motion or data-saver setting.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const wideScreen = window.innerWidth >= 1024;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    const saveData = connection?.saveData === true;
    const cores = navigator.hardwareConcurrency ?? 4;
    if (reduceMotion || !hasMouse || !wideScreen || saveData || cores < 4) return;

    let cancelled = false;
    let teardown: (() => void) | null = null;
    let idleId = 0;
    let timeoutId = 0;

    const init = async () => {
      try {
        // Loaded only now, after the page is interactive
        const { Renderer, Program, Mesh, Triangle } = await import("ogl");
        if (cancelled) return;

        const renderer = new Renderer({
          dpr: RENDER_SCALE,
          alpha: true,
          premultipliedAlpha: true,
          antialias: false,
          powerPreference: "low-power",
        });
        const gl = renderer.gl;
        gl.clearColor(0, 0, 0, 0);
        const canvas = gl.canvas as HTMLCanvasElement;
        canvas.style.display = "block";
        wrap.appendChild(canvas);

        const program = new Program(gl, {
          vertex: VERTEX,
          fragment: FRAGMENT,
          transparent: false,
          depthTest: false,
          depthWrite: false,
          cullFace: false,
          uniforms: {
            uTime: { value: 0 },
            uRes: { value: [1, 1] },
            uMouse: { value: [0.72, 0.5] },
            uFade: { value: 0 },
            uIntensity: { value: INTENSITY },
          },
        });
        const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

        const resize = () => {
          renderer.setSize(host.clientWidth, host.clientHeight);
          canvas.style.width = "100%";
          canvas.style.height = "100%";
          program.uniforms.uRes.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
        };
        resize();
        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(host);

        // Cursor tracking. When the cursor is away, the light drifts on its own.
        const target = [0.72, 0.5];
        const current = [0.72, 0.5];
        let pointerInside = false;
        const onMove = (e: PointerEvent) => {
          const r = host.getBoundingClientRect();
          target[0] = (e.clientX - r.left) / r.width;
          target[1] = 1 - (e.clientY - r.top) / r.height;
          pointerInside = true;
        };
        const onLeave = () => {
          pointerInside = false;
        };
        host.addEventListener("pointermove", onMove);
        host.addEventListener("pointerleave", onLeave);

        let raf = 0;
        let last = 0;
        let elapsed = 0;
        let frames = 0;
        let slowFrames = 0;
        let announced = false;

        const stop = () => {
          if (raf) cancelAnimationFrame(raf);
          raf = 0;
        };

        const fallBack = () => {
          teardown?.();
          teardown = null;
          wrap.style.opacity = "0";
          onActiveChange?.(false);
        };

        const frame = (now: number) => {
          raf = requestAnimationFrame(frame);
          const dt = Math.min(0.05, (now - last) / 1000);
          last = now;
          elapsed += dt;

          if (!pointerInside) {
            target[0] = 0.72 + 0.06 * Math.sin(elapsed * 0.35);
            target[1] = 0.5 + 0.08 * Math.cos(elapsed * 0.28);
          }
          const k = 1 - Math.exp(-dt * 3);
          current[0] += (target[0] - current[0]) * k;
          current[1] += (target[1] - current[1]) * k;

          program.uniforms.uTime.value = elapsed;
          program.uniforms.uMouse.value = [current[0], current[1]];
          program.uniforms.uFade.value = Math.min(1, elapsed / 1.5);
          renderer.render({ scene: mesh });

          if (!announced) {
            announced = true;
            wrap.style.opacity = "1";
            onActiveChange?.(true);
          }

          // Safety net: if the machine can't keep up, quietly give up
          // and let the static gradient take over.
          if (++frames > 20 && dt > 0.034) slowFrames++;
          if (frames >= 120 && slowFrames / frames > 0.5) fallBack();
        };

        // Only draw while the hero is on screen and the tab is in front
        let visible = true;
        const sync = () => {
          const shouldRun = visible && !document.hidden;
          if (shouldRun && !raf) {
            last = performance.now();
            raf = requestAnimationFrame(frame);
          } else if (!shouldRun) {
            stop();
          }
        };
        const intersection = new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
            sync();
          },
          { threshold: 0 }
        );
        intersection.observe(host);
        document.addEventListener("visibilitychange", sync);

        const onContextLost = (e: Event) => {
          e.preventDefault();
          fallBack();
        };
        canvas.addEventListener("webglcontextlost", onContextLost);

        teardown = () => {
          stop();
          intersection.disconnect();
          resizeObserver.disconnect();
          document.removeEventListener("visibilitychange", sync);
          host.removeEventListener("pointermove", onMove);
          host.removeEventListener("pointerleave", onLeave);
          canvas.removeEventListener("webglcontextlost", onContextLost);
          gl.getExtension("WEBGL_lose_context")?.loseContext();
          canvas.remove();
        };

        sync();
      } catch {
        // No WebGL, or something failed: the static gradient stays
        onActiveChange?.(false);
      }
    };

    // Wait until the page has loaded and the browser is idle
    const hasIdle = typeof window.requestIdleCallback === "function";
    const start = () => {
      if (hasIdle) {
        idleId = window.requestIdleCallback(() => void init(), { timeout: 3000 });
      } else {
        timeoutId = window.setTimeout(() => void init(), 800);
      }
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", start);
      if (idleId && hasIdle) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
      teardown?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-1000"
    />
  );
}
