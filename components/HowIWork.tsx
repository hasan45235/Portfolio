"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { useRef, useState } from "react";
import { workflow, type VisualLine } from "@/data/site";
import Reveal from "./Reveal";

const tone: Record<VisualLine["kind"], string> = {
  cmd: "text-accent",
  add: "text-emerald-300",
  del: "text-rose-300",
  ok: "text-emerald-300",
  note: "text-warm",
  plain: "text-muted",
};

function Visual({ title, lines, animate }: { title: string; lines: VisualLine[]; animate: boolean }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-panel">
      <div className="border-b border-line px-4 py-3 font-mono text-xs text-muted">{title}</div>
      <div className="space-y-1 p-5 font-mono text-[13px] leading-7 sm:text-sm">
        {lines.map((line, i) => (
          <motion.p
            key={line.text}
            initial={animate ? { opacity: 0, x: -6 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: animate ? 0.08 * i : 0, duration: 0.25 }}
            className={`break-words ${tone[line.kind]}`}
          >
            {line.text}
          </motion.p>
        ))}
      </div>
    </div>
  );
}

export default function HowIWork() {
  const reduce = useReducedMotion();
  const steps = workflow.steps;
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // On desktop the panel stays in place while you scroll, and the step changes with progress
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 15%", "end 60%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length))));
  });

  return (
    <>
      <Reveal>
        <p className="max-w-xl text-lg leading-relaxed">{workflow.summary}</p>
      </Reveal>

      {/* Desktop: scroll-driven */}
      <div
        ref={ref}
        className="relative mt-10 hidden md:block"
        style={{ height: `${steps.length * 55 + 40}vh` }}
      >
        <div className="sticky top-28 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start gap-10">
          <ol className="relative space-y-7 border-l border-line pl-7">
            <motion.span
              aria-hidden
              style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
              className="absolute -left-px top-0 h-full w-px bg-accent"
            />
            {steps.map((s, i) => (
              <li
                key={s.title}
                className={`transition-opacity duration-300 ${
                  i === active ? "opacity-100" : "opacity-40"
                }`}
              >
                <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>

          <div aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <Visual
                  title={`${steps[active].title} (step ${active + 1} of ${steps.length})`}
                  lines={steps[active].visual}
                  animate={!reduce}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile: a simple list */}
      <ol className="mt-8 space-y-10 md:hidden">
        {steps.map((s, i) => (
          <Reveal as="li" key={s.title}>
            <h3 className="font-display text-xl font-semibold">{s.title}</h3>
            <p className="mb-4 mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
            <Visual
              title={`${s.title} (step ${i + 1} of ${steps.length})`}
              lines={s.visual}
              animate={false}
            />
          </Reveal>
        ))}
      </ol>
    </>
  );
}
