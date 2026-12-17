import { NextResponse } from "next/server";
import { z } from "zod";
import { site } from "@/data/site";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "That name is too long."),
  email: z
    .string()
    .trim()
    .pipe(z.email("Please enter a valid email address.").max(120, "That email is too long.")),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(2000, "Please keep it under 2000 characters."),
  website: z.string().max(200).optional(), // honeypot: real people leave this empty
  elapsed: z.number().optional(), // ms between page load and submit
});

// Best-effort rate limit: 3 messages per 10 minutes per IP.
// (On serverless hosting this memory can reset, so treat it as one layer of several.)
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 3;

function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_HITS;
}

function json(body: object, status = 200) {
  return NextResponse.json(body, { status });
}

export async function POST(req: Request) {
  // Only accept requests that come from this site
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return json({ ok: false, error: "Request blocked." }, 403);
    } catch {
      return json({ ok: false, error: "Request blocked." }, 403);
    }
  }

  const raw = await req.text();
  if (raw.length > 10_000) return json({ ok: false, error: "Message is too large." }, 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const flat = z.flattenError(parsed.error).fieldErrors;
    const fieldErrors = {
      name: flat.name?.[0],
      email: flat.email?.[0],
      message: flat.message?.[0],
    };
    return json({ ok: false, error: "Please fix the highlighted fields.", fieldErrors }, 400);
  }

  const { name, email, message, website, elapsed } = parsed.data;

  // Bots: filled the hidden field, or submitted faster than a person could.
  // Pretend it worked so they don't retry.
  if ((website && website.length > 0) || (typeof elapsed === "number" && elapsed < 2500)) {
    return json({ ok: true });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (tooMany(ip)) {
    return json({ ok: false, error: "Too many messages. Please try again in a few minutes." }, 429);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? site.email;
  if (!apiKey || !to) {
    return json({ ok: false, error: "The contact form isn't set up yet." }, 503);
  }

  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";
  const safeName = name.replace(/[\r\n]+/g, " ");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio message from ${safeName}`,
        text: `From: ${safeName} <${email}>\n\n${message}`,
      }),
    });

    if (!res.ok) {
      console.error("Resend error:", res.status, await res.text());
      return json({ ok: false, error: "Couldn't send your message." }, 502);
    }
    return json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return json({ ok: false, error: "Couldn't send your message." }, 502);
  }
}
