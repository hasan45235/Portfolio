"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type Step = { title: string; note: string; status: string };

// A vertical path whose line fills in as you scroll through it.
export default function LearningPath({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <ol ref={ref} className="relative ml-2 mt-8 space-y-9 border-l border-line pl-8">
      <motion.span
        aria-hidden
        style={{ height }}
        className="absolute -left-px top-0 w-px bg-accent"
      />
      {steps.map((s) => (
        <li key={s.title} className="relative">
          <motion.span
            aria-hidden
            initial={{ backgroundColor: "#0E1424", borderColor: "#252E4A" }}
            whileInView={{ backgroundColor: "#7CC4FF", borderColor: "#7CC4FF" }}
            viewport={{ margin: "-40% 0px -40% 0px" }}
            transition={{ duration: 0.3 }}
            className="absolute -left-[39px] top-1.5 h-3 w-3 rounded-full border-2"
          />
          <div className="flex flex-wrap items-baseline gap-x-3">
            <h3 className="font-display text-lg font-semibold">{s.title}</h3>
            <span className="font-mono text-xs text-warm">{s.status}</span>
          </div>
          <p className="mt-1 max-w-md text-sm leading-relaxed text-muted">{s.note}</p>
        </li>
      ))}
    </ol>
  );
}
