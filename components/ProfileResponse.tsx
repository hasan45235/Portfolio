"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const response = JSON.stringify({
  name: site.name,
  role: site.role,
  location: site.location,
  stack: site.stackShort,
  learning: "data engineering",
  workflow: "AI-assisted, human-reviewed",
  status: site.availability.toLowerCase(),
}, null, 2);
const lines = response.split("\n");

export default function ProfileResponse() {
  const reduce = useReducedMotion();
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(""), 2200);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(response);
      setFeedback("Copied");
    } catch {
      setFeedback("Select text to copy");
    }
  }

  return (
    <div className="h-full rounded-xl border border-line bg-panel font-mono text-muted">
      <div className="flex items-center gap-1 whitespace-nowrap border-b border-line px-2 py-2 text-[11px] min-[375px]:gap-3 min-[375px]:px-4 min-[375px]:text-xs">
        <span>GET /api/hasan</span>
        <span className="ml-auto flex items-center gap-2 text-fg">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />200 OK
        </span>
        <button type="button" className="relative rounded p-2 hover:text-accent" onClick={copy} aria-label="Copy profile JSON">
          {feedback === "Copied" ? <Check size={16} /> : <Copy size={16} />}
          <span role="status" className="absolute right-0 top-full z-10 whitespace-nowrap rounded bg-ink px-2 py-1 text-fg empty:hidden">{feedback}</span>
        </button>
      </div>
      <motion.pre
        aria-label={`Summary of ${site.name} as a JSON response`}
        className="whitespace-pre-wrap p-2 text-xs leading-6 [overflow-wrap:anywhere] min-[375px]:p-4 sm:p-5 sm:text-[13px] sm:leading-7"
        initial={reduce ? false : "hidden"} whileInView="shown" viewport={{ once: true }}
        variants={{ shown: { transition: { staggerChildren: 0.055 } } }}
      >
        {lines.map((line, index) => (
          <motion.span key={index} variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}>
            {line.split(/("(?:\\.|[^"\\])*")/).map((part, i, parts) => i % 2 ? (
              <span key={i} className={parts[i+1].startsWith(":") ? "text-accent" : "text-warm"}>{part}</span>
            ) : part)}
            {index < lines.length - 1 && "\n"}
          </motion.span>
        ))}
      </motion.pre>
    </div>
  );
}
