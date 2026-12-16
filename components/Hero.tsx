"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import { useState, type MouseEvent, type ReactNode } from "react";
import { site } from "@/data/site";
import GlowField from "./GlowField";

const K = ({ children }: { children: ReactNode }) => (
  <span className="text-accent">{children}</span>
);
const S = ({ children }: { children: ReactNode }) => (
  <span className="text-warm">{children}</span>
);
const P = ({ children }: { children: ReactNode }) => (
  <span className="text-muted">{children}</span>
);

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const [webgl, setWebgl] = useState(false); // true once the WebGL glow is running
  const { scrollY } = useScroll();
  // The JSON card drifts up slightly as you scroll away
  const cardY = useTransform(scrollY, [0, 600], [0, -40]);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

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

  const words = site.name.split(" ");
  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease },
  });

  return (
    <section onMouseMove={onMove} className="relative overflow-hidden">
      {/* Live WebGL light. Desktop only; everyone else keeps the static glow below. */}
      <GlowField onActiveChange={setWebgl} />
      {/* Dot grid, faded toward the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(#252E4A_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]"
      />
      {/* Simple glow: follows the cursor, and stays as the fallback when WebGL isn't running */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          webgl ? "opacity-0" : "opacity-100"
        }`}
        style={{
          background:
            "radial-gradient(600px circle at var(--mx, 70%) var(--my, 30%), rgba(124,196,255,0.12), transparent 60%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 px-6 pb-16 pt-12 sm:gap-14 sm:pb-24 sm:pt-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] min-[1200px]:grid-cols-[1.1fr_1fr] lg:items-center lg:pt-28">
        <div>
          <h1
            aria-label={site.name}
            className="font-display text-[length:clamp(2.5rem,15vw,3.75rem)] font-semibold leading-[1.02] tracking-tight sm:text-8xl lg:text-[length:clamp(3.5rem,calc((100vw_-_6.5rem)_*_0.0935),6rem)]"
          >
            {words.map((word, i) => (
              <span key={word} aria-hidden className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.12, ease }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p {...fadeUp(0.45)} className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            {site.intro}
          </motion.p>

          <motion.div {...fadeUp(0.6)} className="mt-9 flex flex-wrap items-center gap-3">
            <div className="flex w-full items-center gap-3 sm:w-auto">
              <a
                href="#projects"
                className="flex-1 rounded-md bg-accent px-5 py-3 text-center text-sm font-semibold text-ink transition hover:bg-white sm:flex-none"
              >
                View projects
              </a>
              <a
                href="#contact"
                className="flex-1 rounded-md border border-line px-5 py-3 text-center text-sm font-semibold transition hover:border-accent hover:text-accent sm:flex-none"
              >
                Get in touch
              </a>
            </div>
            <span className="mx-2 hidden h-6 w-px bg-line sm:block" aria-hidden />
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-md p-3 text-muted transition hover:text-fg sm:p-2.5"
            >
              <Github size={20} />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-md p-3 text-muted transition hover:text-fg sm:p-2.5"
            >
              <Linkedin size={20} />
            </a>
          </motion.div>
        </div>

        {/* The one memorable element: the page introduces him as an API response */}
        <motion.div style={reduce ? undefined : { y: cardY }}>
          <div
            className="overflow-hidden rounded-lg border border-line bg-panel shadow-2xl shadow-black/30"
            aria-label={`Summary of ${site.name} as a JSON response`}
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-xs text-muted">
              <span>GET /api/hasan</span>
              <span className="flex items-center gap-2 text-fg">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                200 OK
              </span>
            </div>
            <pre className="overflow-x-auto whitespace-pre-wrap break-words p-5 font-mono text-[12.5px] leading-7 sm:text-sm lg:text-[length:clamp(12px,1.15vw,14px)] min-[1200px]:whitespace-pre min-[1200px]:break-normal min-[1200px]:text-sm">
              {lines.map((line, i) => (
                <motion.div
                  key={i}
                  style={{ paddingLeft: `${line.depth * 1.25}rem` }}
                  initial={reduce ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduce ? 0 : 0.5 + i * 0.12, duration: 0.3 }}
                >
                  {line.node}
                </motion.div>
              ))}
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
