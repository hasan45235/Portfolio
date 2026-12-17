"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { site } from "@/data/site";
import GlowField from "./GlowField";
import PixelPortrait from "./PixelPortrait";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const [webgl, setWebgl] = useState(false); // true once the WebGL glow is running

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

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
            {site.linkedin && (
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-md p-3 text-muted transition hover:text-fg sm:p-2.5"
              >
                <Linkedin size={20} />
              </a>
            )}
          </motion.div>
        </div>

        <div className="mx-auto w-full max-w-[36rem] lg:-my-12 lg:scale-110">
          <PixelPortrait strokes={false} interactive />
        </div>
      </div>
    </section>
  );
}
