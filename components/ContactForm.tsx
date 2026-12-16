"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const field =
  "mt-1.5 w-full rounded-md border border-line bg-ink/60 px-3.5 py-2.5 text-base text-fg outline-none transition placeholder:text-muted/60 focus:border-accent";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [sentTo, setSentTo] = useState("");
  const startedAt = useRef(Date.now());

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    // Quick checks in the browser. The server checks everything again.
    const found: Errors = {};
    if (values.name.length < 2) found.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) found.email = "Please enter a valid email address.";
    if (values.message.length < 10) found.message = "Please write at least 10 characters.";
    setErrors(found);
    setServerError("");
    if (Object.keys(found).length > 0) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: String(data.get("website") ?? ""),
          elapsed: Date.now() - startedAt.current,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Errors;
      };
      if (res.ok && json.ok) {
        setSentTo(values.email);
        setStatus("success");
        form.reset();
        return;
      }
      if (json.fieldErrors) setErrors(json.fieldErrors);
      setServerError(json.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerError("Couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <div className="rounded-xl border border-line bg-panel/40 p-5 sm:p-6">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="status"
            className="flex min-h-[320px] flex-col items-start justify-center"
          >
            <span className="rounded-full bg-emerald-400/15 p-3 text-emerald-300">
              <Check size={22} />
            </span>
            <h3 className="mt-5 font-display text-2xl font-semibold">Message sent</h3>
            <p className="mt-2 max-w-sm leading-relaxed text-muted">
              Thanks for reaching out. I'll reply to {sentTo} as soon as I can.
            </p>
            <button
              type="button"
              onClick={() => {
                startedAt.current = Date.now();
                setStatus("idle");
              }}
              className="mt-6 text-sm font-semibold text-accent transition hover:text-white"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            {/* Hidden trap for spam bots. People never see or fill it in. */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div>
              <label htmlFor="cf-name" className="text-sm font-semibold">
                Your name
              </label>
              <input
                id="cf-name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={80}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "cf-name-err" : undefined}
                className={field}
              />
              {errors.name && (
                <p id="cf-name-err" className="mt-1.5 text-sm text-rose-300">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="cf-email" className="text-sm font-semibold">
                Your email
              </label>
              <input
                id="cf-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={120}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "cf-email-err" : undefined}
                className={field}
              />
              {errors.email && (
                <p id="cf-email-err" className="mt-1.5 text-sm text-rose-300">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="cf-message" className="text-sm font-semibold">
                Message
              </label>
              <textarea
                id="cf-message"
                name="message"
                rows={5}
                maxLength={2000}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "cf-message-err" : undefined}
                className={`${field} resize-y`}
              />
              {errors.message && (
                <p id="cf-message-err" className="mt-1.5 text-sm text-rose-300">
                  {errors.message}
                </p>
              )}
            </div>

            {status === "error" && serverError && (
              <p role="alert" className="text-sm leading-relaxed text-rose-300">
                {serverError} You can also email me directly at{" "}
                <a href={`mailto:${site.email}`} className="underline">
                  {site.email}
                </a>
                .
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "sending" ? (
                <>
                  <Loader2 size={17} className="animate-spin" /> Sending
                </>
              ) : (
                <>
                  <Send size={17} /> Send message
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
