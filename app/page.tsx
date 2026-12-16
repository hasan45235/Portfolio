import { Bug, Compass, Eye, Github, Linkedin } from "lucide-react";
import About from "@/components/About";
import BackToTop from "@/components/BackToTop";
import CopyEmail from "@/components/CopyEmail";
import Hero from "@/components/Hero";
import LearningPath from "@/components/LearningPath";
import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import ProjectsList from "@/components/ProjectsList";
import Reveal from "@/components/Reveal";
import ScrollProgress from "@/components/ScrollProgress";
import Section from "@/components/Section";
import { learning, projects, site, skills, workflow } from "@/data/site";
import { techIcons } from "@/lib/icons";

const workflowIcons = [Eye, Compass, Bug];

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
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {skills.map((group, i) => (
              <Reveal key={group.group} delay={i * 0.08}>
                <dt className="font-display text-lg font-semibold">{group.group}</dt>
                <dd className="mt-3">
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => {
                      const Icon = techIcons[item];
                      return (
                        <li
                          key={item}
                          className="flex items-center gap-2 rounded-full border border-line bg-panel/60 px-3 py-1.5 text-sm text-fg/90 transition duration-200 hover:-translate-y-0.5 hover:border-accent/60"
                        >
                          {Icon && <Icon size={15} className="text-accent" />}
                          {item}
                        </li>
                      );
                    })}
                  </ul>
                </dd>
              </Reveal>
            ))}
          </dl>
        </Section>

        <Section id="workflow" title="How I work">
          <Reveal>
            <p className="max-w-xl text-lg leading-relaxed">{workflow.summary}</p>
          </Reveal>
          <ul className="mt-8 grid gap-5 sm:grid-cols-3">
            {workflow.points.map((pt, i) => {
              const Icon = workflowIcons[i % workflowIcons.length];
              return (
                <Reveal as="li" key={pt.title} delay={i * 0.1}>
                  <div className="h-full rounded-xl border border-line bg-panel/40 p-5 transition-colors duration-300 hover:border-accent/40">
                    <Icon size={22} className="text-accent" />
                    <h3 className="mt-4 font-display text-lg font-semibold">{pt.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{pt.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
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
          <Reveal>
            <p className="max-w-xl font-display text-3xl font-semibold leading-tight sm:text-5xl">
              Have a project or a role in mind? Send me a message.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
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
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted transition hover:text-fg"
              >
                <Linkedin size={18} /> LinkedIn
              </a>
            </div>
          </Reveal>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-muted">
          &copy; {new Date().getFullYear()} {site.name}. Built with Next.js and Tailwind CSS.
        </div>
      </footer>

      <BackToTop />
    </>
  );
}
