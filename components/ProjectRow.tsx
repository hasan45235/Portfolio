"use client";

import { ArrowRight, ExternalLink, Github } from "lucide-react";
import type { MouseEvent } from "react";
import type { Project } from "@/data/site";
import ProjectPreview from "./ProjectPreview";
import Reveal from "./Reveal";

export default function ProjectRow({
  project: p,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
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
        className="group relative grid grid-cols-[minmax(0,1fr)] gap-6 overflow-hidden rounded-xl border border-line bg-panel/40 p-5 transition-colors duration-300 hover:border-accent/40 md:grid-cols-[280px_minmax(0,1fr)] md:p-6"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(124,196,255,0.09), transparent 65%)",
          }}
        />

        <button
          type="button"
          onClick={onOpen}
          aria-label={`Open case study for ${p.title}`}
          className="relative block w-full self-start text-left"
        >
          <ProjectPreview project={p} />
        </button>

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
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6 text-sm font-semibold">
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent/10 px-3.5 py-2.5 text-accent transition hover:bg-accent/20 sm:w-auto sm:py-2"
            >
              Read case study <ArrowRight size={16} />
            </button>
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-1 text-muted transition hover:text-fg sm:py-0"
              >
                <ExternalLink size={16} /> Live site
              </a>
            )}
            {p.repo && (
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-1 text-muted transition hover:text-fg sm:py-0"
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
