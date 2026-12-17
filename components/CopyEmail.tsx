"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copyState, setCopyState] = useState<"copied" | "unavailable" | null>(null);

  useEffect(() => {
    if (!copyState) return;
    const timer = setTimeout(() => setCopyState(null), 2200);
    return () => clearTimeout(timer);
  }, [copyState]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyState("copied");
    } catch {
      setCopyState("unavailable");
    }
  };

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <button
        type="button"
        disabled
        className="inline-flex cursor-not-allowed items-center gap-2 rounded-md border border-line px-5 py-3 text-sm font-semibold text-muted opacity-65"
      >
        <Mail size={18} /> Email
      </button>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy email address ${email}`}
        className="inline-flex max-w-full items-center gap-2 rounded-md border border-line px-5 py-3 text-left text-sm font-semibold transition hover:border-accent hover:text-accent"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copyState === "copied" ? "done" : "idle"}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.15 }}
            className="flex shrink-0"
          >
            {copyState === "copied" ? <Check size={18} /> : <Copy size={18} />}
          </motion.span>
        </AnimatePresence>
        <span className="min-w-0 break-all">{copyState === "copied" ? "Email copied" : email}</span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copyState === "copied" ? "Email address copied to clipboard" :
          copyState === "unavailable" ? "Clipboard unavailable. The email address is shown for manual copying." : ""}
      </span>
    </div>
  );
}
