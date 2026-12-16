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
  seed?: number;
};

const spectrum = ["#39a6ff", "#665aff", "#21f2ff", "#ff4776", "#fbdf44", "#78ed99", "#cc75ff"];
const clamp = (x: number) => Math.max(0, Math.min(1, x));

export default function PixelPortrait({
  src = "/hasan.webp", alt = "Pixel portrait of Muhammad Hasan", className,
  pixelSize = 5, gap = 1.4, dispersion = 0.35, contrast = 1.4,
  colors = spectrum, strokes = true, seed = 74,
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

    function draw() {
      if (!ctx || !data || !canvas.clientWidth) return;
      const pixels = data;
      const width = Math.min(2432, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 3)));
      canvas.width = width;
      canvas.height = Math.round(width * 509 / 608);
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
          const size = Math.max(0.48, pixelSize * power * (0.72 + rand() * 0.5)) * (scatter ? 0.65 : 1);
          const x = u * 608 - size / 2 + (scatter ? (rand() - 0.5) * 63 : 0);
          const y = v * 509 - size / 2 + (scatter ? (rand() - 0.5) * 39 : 0);
          ctx.globalAlpha = 0.35 + rand() * 0.65;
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
    }

    const observer = new ResizeObserver(draw);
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
    };
  }, [src, pixelSize, gap, dispersion, contrast, colors, strokes, seed]);

  return <canvas ref={ref} role="img" aria-label={alt} className={className}
    style={{ display: "block", width: "100%", aspectRatio: "608 / 509" }} />;
}
