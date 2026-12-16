"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/site";
import "@/lib/scroll";
import ProjectPreview from "./ProjectPreview";

export default function CaseStudy({
  project: p,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    // Freeze the page behind the dialog
    const lenis = window.__lenis;
    if (lenis) lenis.stop();
    else document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      // Keep keyboard focus inside the dialog
      const nodes = panelRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!nodes || nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (lenis) lenis.start();
      else document.body.style.overflow = "";
      trigger?.focus();
    };
  }, [onClose]);

  const hasCase = p.problem || (p.built && p.built.length > 0) || p.learned;

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
      <motion.div
        aria-hidden
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-3xl overflow-hidden rounded-t-2xl border border-line bg-panel sm:rounded-2xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-3 top-3 z-10 rounded-full border border-line bg-ink/80 p-2 text-muted backdrop-blur transition hover:text-fg"
        >
          <X size={18} />
        </button>

        <div data-lenis-prevent className="max-h-[88vh] overflow-y-auto">
          <div className="p-4 sm:p-6">
            <ProjectPreview project={p} className="aspect-[16/9]" sizes="768px" />
          </div>

          <div className="px-5 pb-8 sm:px-8">
            <div className="flex items-baseline gap-3">
              <h3 id="case-study-title" className="font-display text-3xl font-semibold">
                {p.title}
              </h3>
              <span className="font-mono text-xs text-muted">{p.year}</span>
            </div>
            <p className="mt-3 max-w-xl text-lg leading-relaxed">{p.summary}</p>

            {hasCase && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.4 }}
                className="mt-8 grid gap-8 sm:grid-cols-2"
              >
                {p.problem && (
                  <div className="sm:col-span-2">
                    <h4 className="font-display text-lg font-semibold">The problem</h4>
                    <p className="mt-1.5 max-w-xl leading-relaxed text-muted">{p.problem}</p>
                  </div>
                )}
                {p.built && p.built.length > 0 && (
                  <div>
                    <h4 className="font-display text-lg font-semibold">What I built</h4>
                    <ul className="mt-2 space-y-2 text-muted">
                      {p.built.map((b) => (
                        <li key={b} className="flex gap-3 leading-relaxed">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {p.learned && (
                  <div>
                    <h4 className="font-display text-lg font-semibold">What I learned</h4>
                    <p className="mt-1.5 leading-relaxed text-muted">{p.learned}</p>
                  </div>
                )}
              </motion.div>
            )}

            <ul className="mt-8 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li
                  key={s}
                  className="rounded border border-line px-2.5 py-1 font-mono text-xs text-fg/80"
                >
                  {s}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-ink transition hover:bg-white"
                >
                  <ExternalLink size={16} /> Visit live site
                </a>
              )}
              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2.5 transition hover:border-accent hover:text-accent"
                >
                  <Github size={16} /> View source code
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
