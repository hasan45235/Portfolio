"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { site } from "@/data/site";

const K = ({ children }: { children: ReactNode }) => (
  <span className="text-accent">{children}</span>
);
const S = ({ children }: { children: ReactNode }) => (
  <span className="text-warm">{children}</span>
);
const P = ({ children }: { children: ReactNode }) => (
  <span className="text-muted">{children}</span>
);

export default function Hero() {
  const reduce = useReducedMotion();

  const lines: { depth: number; node: ReactNode }[] = [
    { depth: 0, node: <P>{"{"}</P> },
    { depth: 1, node: <><K>"name"</K><P>: </P><S>"{site.name}"</S><P>,</P></> },
    { depth: 1, node: <><K>"role"</K><P>: </P><S>"{site.role}"</S><P>,</P></> },
    {
      depth: 1,
      node: (
        <>
          <K>"stack"</K>
          <P>: [</P>
          {site.stackShort.map((s, i) => (
            <span key={s}>
              <S>"{s}"</S>
              {i < site.stackShort.length - 1 && <P>, </P>}
            </span>
          ))}
          <P>],</P>
        </>
      ),
    },
    { depth: 1, node: <><K>"learning"</K><P>: </P><S>"data engineering"</S><P>,</P></> },
    { depth: 1, node: <><K>"workflow"</K><P>: </P><S>"AI-assisted, human-reviewed"</S><P>,</P></> },
    { depth: 1, node: <><K>"status"</K><P>: </P><S>"{site.availability.toLowerCase()}"</S></> },
    { depth: 0, node: <P>{"}"}</P> },
  ];

  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-24 pt-20 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:pt-28">
      <div>
        <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
          {site.name}
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{site.intro}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-md bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:bg-white"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="rounded-md border border-line px-5 py-3 text-sm font-semibold transition hover:border-accent hover:text-accent"
          >
            Get in touch
          </a>
        </div>
      </div>

      {/* The one memorable element: the page introduces him as an API response */}
      <div
        className="overflow-hidden rounded-lg border border-line bg-panel"
        aria-label={`Summary of ${site.name} as a JSON response`}
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-xs text-muted">
          <span>GET /api/hasan</span>
          <span className="flex items-center gap-2 text-fg">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            200 OK
          </span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 sm:text-sm">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              style={{ paddingLeft: `${line.depth * 1.25}rem` }}
              initial={reduce ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: reduce ? 0 : 0.25 + i * 0.12, duration: 0.3 }}
            >
              {line.node}
            </motion.div>
          ))}
        </pre>
      </div>
    </section>
  );
}
