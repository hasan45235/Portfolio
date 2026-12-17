"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronsDownUp, ChevronsUpDown, FileCode2, GitBranch, Minus, Plus } from "lucide-react";
import { journey, type Milestone } from "@/data/journey";
import ProfileResponse from "./ProfileResponse";

const tracks = {
  main: { x: 10, color: "#7cc4ff" },
  data: { x: 22, color: "#bb9bff" },
  community: { x: 35, color: "#5ee3b5" },
  realtime: { x: 48, color: "#62deec" },
  product: { x: 61, color: "#ffc857" },
  api: { x: 74, color: "#a5b4ff" },
};

// Each segment spans two commit centers. Stretch only the rails, never the nodes.
function Graph({ index, active }: { index: number; active: boolean }) {
  const reduce = useReducedMotion();
  const { branch } = journey[index];
  const { x, color } = tracks[branch];
  const start = journey.findLastIndex((item, i) => i <= index && item.branch === "main");
  const end = journey.findIndex((item, i) => i > index && item.branch === "main");
  const branches = new Set(journey.slice(start + 1, end).map(item => item.branch));
  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-20">
      {index < journey.length - 1 && (
        <motion.svg
          viewBox="0 0 80 100" preserveAspectRatio="none" fill="none"
          className="absolute top-9 h-full w-full overflow-visible"
          initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }} viewport={{ once: true }}
          transition={{ duration: reduce ? 0 : 0.65, ease: "easeOut" }}
        >
          {["main" as const, ...branches].map(lane => {
            const track = tracks[lane];
            const from = index === start ? 10 : track.x;
            const to = index + 1 === end ? 10 : track.x;
            return (
              <path key={lane} stroke={track.color} strokeOpacity={0.74} strokeWidth={2}
                vectorEffect="non-scaling-stroke" strokeLinecap="round"
                d={`M${from} 0 C${from} 24 ${track.x} 12 ${track.x} 38 V62 C${track.x} 88 ${to} 76 ${to} 100`}
              />
            );
          })}
        </motion.svg>
      )}
      <span className="absolute top-9 z-10 grid size-3.5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 bg-ink transition-shadow"
        style={{ left: `${x / 80 * 100}%`, borderColor: color, boxShadow: active ? `0 0 0 5px ${color}22, 0 0 18px ${color}66` : undefined }}>
        {(active || !index) && <span className="size-1.5 rounded-full" style={{ background: color }} />}
      </span>
    </div>
  );
}

function Snapshot({ file, lines }: NonNullable<Milestone["snapshot"]>) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-ink/60 font-mono text-xs sm:text-[13px]">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2.5 text-muted sm:px-4">
        <FileCode2 size={15} />
        <span className="min-w-0 truncate">{file}</span>
        <span className="ml-auto shrink-0 text-[10px] uppercase tracking-wider text-accent/80">Project snapshot</span>
      </div>
      <ul className="space-y-1.5 px-3 py-3 leading-6 sm:px-4 sm:py-4">
        {lines.map(line => <li key={line} className="flex gap-2 text-fg/85">
          <span className="select-none text-accent">&gt;</span><span className="min-w-0 [overflow-wrap:anywhere]">{line}</span>
        </li>)}
      </ul>
    </div>
  );
}

export default function GitHistory() {
  const [open, setOpen] = useState<string[]>(["learning"]);
  const all = open.length === journey.length;
  const Toggle = all ? ChevronsDownUp : ChevronsUpDown;

  return (
    <div className="mt-8 sm:mt-10">
      <div className="mb-2 flex items-center justify-between gap-2 border-b border-line pb-3">
        <div>
          <h3 className="flex items-center gap-2 font-mono text-sm sm:text-base">
            <GitBranch className="text-accent" size={18} />hasan<span className="text-muted">/</span>journey
          </h3>
          <p className="mt-1 pl-7 font-mono text-[10px] text-muted sm:text-xs">Selected public projects and current learning; tracks are thematic.</p>
        </div>
        <button type="button" onClick={() => setOpen(all ? [] : journey.map(item => item.id))}
          className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-muted transition hover:text-accent sm:text-sm">
          <Toggle size={16} />{all ? "Collapse all" : "Expand all"}
        </button>
      </div>
      <ol aria-label="Development journey">
        {journey.map((item, i) => {
          const expanded = open.includes(item.id);
          const Icon = expanded ? Minus : Plus;
          const id = `journey-${item.id}`;
          const color = tracks[item.branch].color;
          return (
            <li key={item.id} className="relative pl-16 sm:pl-24">
              <Graph index={i} active={expanded} />
              <div className={i ? "border-t border-line/80" : ""}>
                <button type="button" aria-expanded={expanded} aria-controls={id}
                  onClick={() => setOpen(current => current.includes(item.id) ? current.filter(key => key !== item.id) : [...current, item.id])}
                  className="group flex min-h-[72px] w-full items-start gap-2 py-5 text-left sm:gap-4">
                  <span className="grid flex-1 grid-cols-1 items-start gap-1.5 sm:grid-cols-[5rem_minmax(0,1fr)_5rem] sm:items-center sm:gap-4">
                    <span className="flex h-5 items-center gap-1.5 font-mono text-xs sm:h-8 sm:w-20 sm:shrink-0" style={{ color }}>
                      {i === 0 ? <span className="rounded border border-accent/30 bg-accent/10 px-2 py-0.5">HEAD</span> :
                        <><GitBranch size={13} />{item.branch}</>}
                    </span>
                    <span className="text-balance font-display text-lg font-semibold leading-6 transition-colors group-hover:text-accent sm:text-xl sm:leading-8">{item.title}</span>
                    <span className="font-mono text-[11px] text-muted sm:text-right">{item.date}</span>
                  </span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full text-muted transition group-hover:bg-panel group-hover:text-fg">
                    <Icon size={18} />
                  </span>
                </button>
                <div id={id} inert={!expanded} className={`grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="min-w-0 overflow-hidden">
                    <div className="space-y-4 px-1 pb-7 pt-1 sm:pr-12">
                      <p className="max-w-prose leading-relaxed text-fg/75">{item.story}</p>
                      {item.snapshot && <Snapshot {...item.snapshot} />}
                      {item.profile && <ProfileResponse />}
                      {item.links?.map(link => <a key={link.href} href={link.href}
                        target={link.href.startsWith("https://") ? "_blank" : undefined}
                        rel={link.href.startsWith("https://") ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-white">
                          {link.label} <ArrowUpRight size={15} />
                        </a>)}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
