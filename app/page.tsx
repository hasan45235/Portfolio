import { ArrowUp, ArrowUpRight, Github, Linkedin, MapPin } from "lucide-react";
import About from "@/components/About";
import BackToTop from "@/components/BackToTop";
import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import Hero from "@/components/Hero";
import HowIWork from "@/components/HowIWork";
import LearningPath from "@/components/LearningPath";
import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import ProjectsList from "@/components/ProjectsList";
import Reveal from "@/components/Reveal";
import ScrollProgress from "@/components/ScrollProgress";
import Section from "@/components/Section";
import Skills from "@/components/Skills";
import { learning, projects, site } from "@/data/site";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main id="top">
        <Hero />
        <Marquee />

        <Section id="projects" title="Projects">
          <ProjectsList projects={projects} />
        </Section>

        <Section id="about" title="About">
          <About />
        </Section>

        <Section id="skills" title="Skills">
          <Skills />
        </Section>

        <Section id="workflow" title="How I work">
          <HowIWork />
        </Section>

        <Section id="learning" title="Learning now">
          <Reveal>
            <p className="max-w-xl text-lg leading-relaxed">{learning.summary}</p>
          </Reveal>
          <LearningPath steps={learning.path} />
          <Reveal>
            <p className="mt-10 max-w-xl text-muted">{learning.building}</p>
          </Reveal>
        </Section>

        <Section id="contact" title="Contact">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <Reveal>
              <p className="font-display text-3xl font-semibold leading-tight sm:text-4xl md:text-3xl lg:text-4xl">
                Have a project or a role in mind? Send me a message.
              </p>
              <p className="mt-4 max-w-sm leading-relaxed text-muted">
                Use the form, or reach me directly. I usually reply within a day or two.
              </p>
              <CopyEmail email={site.email} />
              <div className="mt-6 flex gap-6 text-sm font-semibold">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted transition hover:text-fg"
                >
                  <Github size={18} /> GitHub
                </a>
                {site.linkedin && (
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted transition hover:text-fg"
                  >
                    <Linkedin size={18} /> LinkedIn
                  </a>
                )}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </Section>
      </main>

      <footer className="relative isolate overflow-hidden border-t border-line">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(124,196,255,0.09), transparent 68%)" }}
        />
        <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 sm:pb-8">
          <div className="grid gap-8 border-b border-line py-10 sm:py-14 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:text-xs">
                <span className="inline-flex items-center gap-2 text-emerald-300">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-40" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                  </span>
                  {site.availability}
                </span>
                <span className="text-line">/</span>
                <span className="inline-flex items-center gap-1.5"><MapPin size={13} />{site.location}</span>
              </p>
              <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
                Until the next build.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                Thanks for spending some time here. If something sparked an idea, I&apos;d be glad to hear about it.
              </p>
            </div>
            <nav aria-label="Footer links" className="flex flex-wrap items-center gap-2 sm:gap-3">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-3.5 text-sm font-semibold text-muted transition hover:border-accent/60 hover:text-fg"
              >
                <Github size={16} /> GitHub <ArrowUpRight size={14} />
              </a>
              {site.linkedin && (
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-3.5 text-sm font-semibold text-muted transition hover:border-accent/60 hover:text-fg"
                >
                  <Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} />
                </a>
              )}
              <a
                href="#top"
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent px-4 text-sm font-semibold text-ink transition hover:bg-white"
              >
                Back to top <ArrowUp size={16} />
              </a>
            </nav>
          </div>

          <div className="overflow-hidden pt-7">
            <p aria-hidden className="select-none whitespace-nowrap font-display text-[clamp(2rem,8.5vw,7rem)] font-semibold leading-[0.8] tracking-[-0.07em] text-fg/5">
              Muhammad Hasan
            </p>
            <div className="mt-7 flex flex-col gap-2 border-t border-line/70 pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
              <span>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</span>
              <span>Built with Next.js 16 and React 19</span>
            </div>
          </div>
        </div>
      </footer>

      <BackToTop />
    </>
  );
}
