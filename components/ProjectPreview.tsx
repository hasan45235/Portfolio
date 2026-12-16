"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Project } from "@/data/site";

// Your screenshot if you set `image` in data/site.ts, otherwise a placeholder.
// The layoutId lets it glide between the card and the case study.
export default function ProjectPreview({
  project: p,
  className = "aspect-[16/10]",
  sizes = "280px",
}: {
  project: Project;
  className?: string;
  sizes?: string;
}) {
  return (
    <motion.div
      layoutId={`preview-${p.title}`}
      style={{ borderRadius: 8 }}
      className={`relative overflow-hidden border border-line ${className}`}
    >
      {p.image ? (
        <Image
          src={p.image}
          alt={`Screenshot of ${p.title}`}
          fill
          sizes={sizes}
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 transition duration-500 group-hover:scale-105"
          style={{
            background: `linear-gradient(135deg, hsl(${p.hue} 65% 24%), hsl(${(p.hue + 50) % 360} 55% 12%))`,
          }}
        >
          <div className="flex gap-1.5 border-b border-white/10 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
          </div>
          <div className="space-y-2 p-4">
            <p className="font-display text-xl font-semibold text-white/90">{p.title}</p>
            <div className="h-1.5 w-3/4 rounded bg-white/15" />
            <div className="h-1.5 w-1/2 rounded bg-white/15" />
            <div className="h-1.5 w-2/3 rounded bg-white/10" />
          </div>
        </div>
      )}
    </motion.div>
  );
}
