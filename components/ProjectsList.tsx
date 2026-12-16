"use client";

import { AnimatePresence } from "framer-motion";
import { useCallback, useState } from "react";
import type { Project } from "@/data/site";
import CaseStudy from "./CaseStudy";
import ProjectRow from "./ProjectRow";

export default function ProjectsList({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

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
