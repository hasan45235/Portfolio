import { Download } from "lucide-react";
import Image from "next/image";
import { about, learning, site } from "@/data/site";
import { techIcons } from "@/lib/icons";
import Reveal from "./Reveal";

const tile = "h-full rounded-xl border border-line bg-panel/40 p-6";

// Bento-style About: photo, bio, go-to stack, and what I'm learning.
export default function About() {
  const initials = site.name
    .split(" ")
    .map((w) => w[0])
    .join("");
  const [now, next] = learning.path;

  return (
    <div className="grid gap-4 md:grid-cols-6">
      {/* Photo */}
      <Reveal className="md:col-span-2 md:row-span-2">
        <div className="relative h-full min-h-[260px] overflow-hidden rounded-xl border border-line md:min-h-[300px]">
          {site.photo ? (
            <Image
              src={site.photo}
              alt={`Portrait of ${site.name}`}
              fill
              sizes="(min-width: 768px) 280px, 100vw"
              className="object-cover object-top"
            />
          ) : (
            <div
              aria-hidden
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, hsl(205 65% 24%), hsl(255 55% 14%))" }}
            >
              <span className="font-display text-7xl font-semibold text-white/80">{initials}</span>
            </div>
          )}
        </div>
      </Reveal>

      {/* Bio */}
      <Reveal delay={0.08} className="md:col-span-4">
        <div className={tile}>
          <div className="space-y-4 text-lg leading-relaxed">
            {about.bio.map((para) => (
              <p key={para} className="max-w-xl first:text-fg [&:not(:first-child)]:text-muted">
                {para}
              </p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
            {site.resume && (
              <a
                href={site.resume}
                download
                className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-ink transition hover:bg-white"
              >
                <Download size={16} /> Download resume
              </a>
            )}
            <a
              href="#contact"
              className={
                site.resume
                  ? "inline-flex items-center rounded-md border border-line px-4 py-2.5 transition hover:border-accent hover:text-accent"
                  : "inline-flex items-center rounded-md bg-accent px-4 py-2.5 text-ink transition hover:bg-white"
              }
            >
              Get in touch
            </a>
          </div>
        </div>
      </Reveal>

      {/* Go-to stack */}
      <Reveal delay={0.16} className="md:col-span-2">
        <div className={tile}>
          <h3 className="font-display text-lg font-semibold">My go-to stack</h3>
          <ul className="mt-4 space-y-3">
            {about.goTo.map((name) => {
              const Icon = techIcons[name];
              return (
                <li key={name} className="flex items-center gap-3 text-muted">
                  {Icon && <Icon size={20} className="shrink-0 text-accent" />}
                  {name}
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>

      {/* Learning */}
      <Reveal delay={0.24} className="md:col-span-2">
        <div className={tile}>
          <h3 className="font-display text-lg font-semibold">Currently learning</h3>
          <p className="mt-4 text-fg">{now.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{now.note}</p>
          {next && <p className="mt-4 text-sm text-muted">Up next: {next.title}</p>}
        </div>
      </Reveal>
    </div>
  );
}
