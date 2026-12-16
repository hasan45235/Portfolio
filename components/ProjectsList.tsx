"use client";

import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import type { Project } from "@/data/site";
import { scrollToElement } from "@/lib/scroll";
import CaseStudy from "./CaseStudy";
import ProjectRow from "./ProjectRow";

export default function ProjectsList({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  // The command palette asks for a project by title
  useEffect(() => {
    const onOpenProject = (e: Event) => {
      const title = (e as CustomEvent<string>).detail;
      const project = projects.find((p) => p.title === title);
      if (!project) return;

      // Bring its card into view first, so the preview glides from the right place
      const trigger = Array.from(document.querySelectorAll<HTMLElement>("button[aria-label]")).find(
        (b) => b.getAttribute("aria-label") === `Open case study for ${title}`
      );
      if (trigger) scrollToElement(trigger, true);
      requestAnimationFrame(() => requestAnimationFrame(() => setSelected(project)));
    };
    window.addEventListener("open-project", onOpenProject);
    return () => window.removeEventListener("open-project", onOpenProject);
  }, [projects]);

  return (
    <>
      <ul className="space-y-6">
        {projects.map((p) => (
          <ProjectRow key={p.title} project={p} onOpen={() => setSelected(p)} />
        ))}
      </ul>
      <AnimatePresence>
        {selected && <CaseStudy key={selected.title} project={selected} onClose={close} />}
      </AnimatePresence>
    </>
  );
}
