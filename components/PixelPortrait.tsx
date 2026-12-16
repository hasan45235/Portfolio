"use client";

import { useEffect, useRef } from "react";

type PixelPortraitProps = {
  /** Transparent head-and-shoulders portrait. */
  src?: string;
  alt?: string;
  className?: string;
  /** Cell dimensions in a 608px-wide design space. */
  pixelSize?: number;
  gap?: number;
  dispersion?: number;
  contrast?: number;
  colors?: readonly string[];
  strokes?: boolean;
  interactive?: boolean;
  seed?: number;
};

const spectrum = ["#7cc4ff", "#818cf8", "#67e8f9", "#a5d8ff", "#ffc857", "#7cc4ff", "#67e8f9"];
const clamp = (x: number) => Math.max(0, Math.min(1, x));

export default function PixelPortrait({
  src = "/hasan.webp", alt = "Pixel portrait of Muhammad Hasan", className,
  pixelSize = 5, gap = 1.4, dispersion = 0.35, contrast = 1.4,
  colors = spectrum, strokes = true, interactive = false, seed = 74,
}: PixelPortraitProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const image = new Image();
    image.crossOrigin = "anonymous";
    const palette = colors.length ? colors : spectrum;
    const step = Math.max(2, pixelSize + gap);
    const cols = Math.max(1, Math.round(608 / step));
    const rows = Math.max(1, Math.round(509 / (step * 0.87)));
    const sample = document.createElement("canvas");
    let data: Uint8ClampedArray | undefined;

    // Cache the detailed mosaic; animate small tiles from it without resampling the photo.
    const mosaic = document.createElement("canvas");
    const tiles: { x: number; y: number; dx: number; dy: number; delay: number }[] = [];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false, frame = 0, start = 0, lastFrame = 0;
    let pointerX = 0, pointerY = 0, strength = 0, target = 0;

    function requestDraw() {
      if (visible && !frame && tiles.length) frame = requestAnimationFrame(paint);
    }

    function paint(time: number) {
      frame = 0;
      if (!ctx) return;
      if (!start) start = time;
      const animate = interactive && !reduced.matches;
      const progress = animate ? clamp((time - start) / 1450) : 1;
      const delta = Math.max(1, time - lastFrame) / 300;
      lastFrame = time;
      strength = animate ? clamp(strength + (target ? delta : -delta)) : 0;
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, 608, 509);
      const w = 608 / cols, h = 509 / rows;
      if (progress === 1) {
        ctx.drawImage(mosaic, 0, 0, 608, 509);
        if (!animate || strength === 0) return;
        ctx.save();
        ctx.beginPath();
        ctx.arc(pointerX, pointerY, 76, 0, 2 * Math.PI);
        ctx.clip();
        ctx.clearRect(0, 0, 608, 509);
      }
      for (const tile of tiles) {
        const x = tile.x * w, y = tile.y * h;
        const dx = x - pointerX, dy = y - pointerY;
        if (progress === 1 && (Math.abs(dx) > 76 + w || Math.abs(dy) > 76 + h)) continue;
        const t = clamp((progress - tile.delay) / 0.65);
        if (!t) continue;
        const drift = (1 - t) ** 3;
        const force = strength * 1.5 * clamp(1 - Math.hypot(dx, dy) / 76) ** 2;
        ctx.globalAlpha = Math.min(1, 2 * t);
        ctx.drawImage(mosaic, tile.x * mosaic.width / cols, tile.y * mosaic.height / rows,
          mosaic.width / cols, mosaic.height / rows,
          x + tile.dx * drift + dx * force, y + tile.dy * drift + dy * force, w, h);
      }
      if (progress === 1) ctx.restore();
      if (animate && (progress < 1 || strength !== target)) requestDraw();
    }

    function move(event: PointerEvent) {
      if (reduced.matches || event.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      pointerX = 608 * (event.clientX - rect.left) / rect.width;
      pointerY = 509 * (event.clientY - rect.top) / rect.height;
      if (!target) lastFrame = performance.now();
      target = 1;
      requestDraw();
    }

    function reset() {
      lastFrame = performance.now();
      target = 0;
      requestDraw();
    }

    function draw() {
      const ctx = mosaic.getContext("2d");
      if (!ctx || !data || !canvas.clientWidth) return;
      const pixels = data;
      const width = Math.min(2432, Math.round(canvas.clientWidth * Math.min(Math.max(devicePixelRatio, 2), 3)));
      canvas.width = mosaic.width = width;
      canvas.height = mosaic.height = Math.round(width * 509 / 608);
      canvas.getContext("2d")!.scale(width / 608, canvas.height / 509);
      ctx.scale(width / 608, canvas.height / 509);
      let state = seed;
      const rand = () => ((state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296);
      const hue = () => palette[Math.floor(rand() * palette.length)];
      if (strokes) {
        ctx.strokeStyle = "rgba(219,224,231,.51)";
        ctx.lineWidth = 1.6;
        ctx.stroke(new Path2D("M-5 251 Q92 210 161 180 L401 103 L516 70 Q440 90 361 74 M55 51 C71 168 40 331 56 472 M370 48 C444 -4 451 198 482 200 Q496 207 506 185 L555 109 C566 92 576 175 613 120"));
        ctx.globalCompositeOperation = "destination-out";
        ctx.drawImage(sample, 0, 0, 608, 509);
        ctx.globalCompositeOperation = "source-over";
      }
      for (let i = 0; i < 850 * clamp(dispersion); i++) {
        ctx.globalAlpha = rand() * 0.65;
        ctx.fillStyle = rand() < 0.22 ? hue() : "#fff";
        ctx.fillRect(rand() * 608, rand() * 509, 0.6 + rand() * 2, 0.6 + rand());
      }
      // Sample luminance separately from the colored flecks so facial detail stays legible.
      const light = (i: number) => (pixels[i] * 0.3 + pixels[i+1] * 0.6 + pixels[i+2] * 0.1) / 255;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const i = (row * cols + col) * 4;
          const alpha = data[i+3] / 255;
          if (alpha < 0.1) continue;
          const u = (col + 0.5) / cols, v = (row + 0.5) / rows;
          const l = light(i);
          const edge = !row || !col || row === rows-1 || col === cols-1;
          const detail = edge ? 0 : l - (light(i-4) + light(i+4) + light(i-cols*4) + light(i+cols*4)) / 4;
          const tone = clamp((l - 0.42) * contrast + 0.49 + detail);
          const side = clamp((u - 0.46) * 4.8);
          const jacket = clamp((v - 0.73) * 8) * clamp((Math.abs(u - 0.515) - 0.09) * 16);
          const power = clamp((0.17 + tone * 1.15 - 0.59 * side) * (1 - jacket * 0.72) * alpha);
          const scatter = rand() < dispersion * (1 - power) * 0.6;
          const fade = clamp((1 - v) * 7);
          const size = Math.max(0.48, pixelSize * power * (0.8 + rand() * 0.5)) * (scatter ? 0.65 : 1) * fade;
          const x = u * 608 - size / 2 + (scatter ? (rand() - 0.5) * 63 : 0);
          const y = v * 509 - size / 2 + (scatter ? (rand() - 0.5) * 39 : 0);
          ctx.globalAlpha = 0.5 + rand() * 0.5;
          ctx.fillStyle = rand() < 0.24 ? hue() : "#f2f6ff";
          ctx.fillRect(x, y, size, size * 0.88);
          if (size < 1.5) continue;
          for (let k = 0; k < 4; k++) {
            ctx.fillStyle = rand() < 0.36 ? hue() : rand() < 0.5 ? "#101323" : "#fff";
            ctx.globalAlpha = 0.35 + rand() * 0.62;
            ctx.fillRect(x + rand()*size*0.62, y + rand()*size*0.66, size*0.38, size*0.21);
          }
        }
      }
      tiles.length = 0;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          tiles.push({ x, y, dx: (rand() - 0.5) * 200, dy: (rand() - 0.5) * 150, delay: rand() * 0.35 });
        }
      }
      requestDraw();
    }

    const observer = new ResizeObserver(draw);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      reset();
    });
    visibility.observe(canvas);
    if (interactive) {
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerleave", reset);
      reduced.addEventListener("change", reset);
    }
    image.onload = () => {
      sample.width = cols;
      sample.height = rows;
      const g = sample.getContext("2d");
      if (!g) return;
      const scale = Math.max(608 / image.width, 509 / image.height);
      const w = 608 / scale, h = 509 / scale;
      g.imageSmoothingQuality = "high";
      g.drawImage(image, (image.width-w)/2, (image.height-h)/2, w, h, 0, 0, cols, rows);
      data = g.getImageData(0, 0, cols, rows).data;
      observer.observe(canvas);
    };
    image.src = src;
    return () => {
      image.onload = null;
      observer.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
      reduced.removeEventListener("change", reset);
    };
  }, [src, pixelSize, gap, dispersion, contrast, colors, strokes, interactive, seed]);

  return <canvas ref={ref} role="img" aria-label={alt} className={className}
    style={{ display: "block", width: "100%", aspectRatio: "608 / 509" }} />;
}
