"use client";

import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import type { MouseEvent } from "react";
import type { Project } from "@/data/site";
import Reveal from "./Reveal";

export default function ProjectRow({ project: p }: { project: Project }) {
  // A soft light follows the cursor across the card
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Reveal as="li">
      <article
        onMouseMove={onMove}
        className="group relative grid gap-6 overflow-hidden rounded-xl border border-line bg-panel/40 p-5 transition-colors duration-300 hover:border-accent/40 md:grid-cols-[280px_1fr] md:p-6"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(124,196,255,0.09), transparent 65%)",
          }}
        />

        {/* Preview: your screenshot if you add one, otherwise a placeholder */}
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line">
          {p.image ? (
            <Image
              src={p.image}
              alt={`Screenshot of ${p.title}`}
              fill
              sizes="280px"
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
        </div>

        <div className="relative flex flex-col">
          <div className="flex items-baseline gap-3">
            <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
            <span className="font-mono text-xs text-muted">{p.year}</span>
          </div>
          <p className="mt-2 max-w-xl leading-relaxed text-muted">{p.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li
                key={s}
                className="rounded border border-line px-2.5 py-1 font-mono text-xs text-fg/80"
              >
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex gap-5 pt-6 text-sm font-semibold">
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent transition hover:text-white"
              >
                <ExternalLink size={16} /> Live site
              </a>
            )}
            {p.repo && (
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted transition hover:text-fg"
              >
                <Github size={16} /> Source code
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
