import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import { learning, projects, site, skills, workflow } from "@/data/site";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-ink/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 text-sm">
          <a href="#top" className="font-display text-base font-semibold">
            {site.name}
          </a>
          <ul className="flex gap-5 text-muted sm:gap-7">
            <li><a className="transition hover:text-fg" href="#skills">Skills</a></li>
            <li><a className="transition hover:text-fg" href="#projects">Projects</a></li>
            <li className="hidden sm:block"><a className="transition hover:text-fg" href="#learning">Learning</a></li>
            <li><a className="transition hover:text-fg" href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main id="top">
        <Hero />

        <Section id="skills" title="Skills">
          <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.group}>
                <dt className="font-display text-lg font-semibold">{group.group}</dt>
                <dd className="mt-1 text-muted">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="projects" title="Projects">
          <ul className="divide-y divide-line">
            {projects.map((p) => (
              <li key={p.title} className="grid gap-4 py-8 first:pt-0 last:pb-0 lg:grid-cols-[1fr_auto]">
                <div>
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
                    <span className="font-mono text-xs text-muted">{p.year}</span>
                  </div>
                  <p className="mt-2 max-w-xl leading-relaxed text-muted">{p.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <li
                        key={s}
                        className="rounded border border-line px-2.5 py-1 font-mono text-xs text-fg/80"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex gap-4 text-sm font-semibold lg:flex-col lg:items-end lg:gap-2">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-accent hover:text-white"
                    >
                      Live site <ArrowUpRight size={16} />
                    </a>
                  )}
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-muted hover:text-fg"
                    >
                      Source code <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="workflow" title="How I work">
          <p className="max-w-xl text-lg leading-relaxed">{workflow.summary}</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
            {workflow.points.map((pt) => (
              <li key={pt.title}>
                <h3 className="font-display text-lg font-semibold">{pt.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{pt.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="learning" title="Learning now">
          <p className="max-w-xl text-lg leading-relaxed">{learning.summary}</p>
          <ul className="mt-6 grid gap-2 text-muted sm:grid-cols-2">
            {learning.topics.map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-warm" />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-xl text-muted">{learning.building}</p>
        </Section>

        <Section id="contact" title="Contact">
          <p className="max-w-xl font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Have a project or a role in mind? Send me a message.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:bg-white"
          >
            <Mail size={18} /> {site.email}
          </a>
          <div className="mt-6 flex gap-6 text-sm font-semibold">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-muted hover:text-fg"
            >
              <Github size={18} /> GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-muted hover:text-fg"
            >
              <Linkedin size={18} /> LinkedIn
            </a>
          </div>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-muted">
          &copy; {new Date().getFullYear()} {site.name}. Built with Next.js and Tailwind CSS.
        </div>
      </footer>
    </>
  );
}
