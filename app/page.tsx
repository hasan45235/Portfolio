import { Github, Linkedin } from "lucide-react";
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

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 pb-24 pr-20 pt-8 text-sm text-muted sm:py-8 sm:pr-6">
          &copy; {new Date().getFullYear()} {site.name}. Built with Next.js and Tailwind CSS.
        </div>
      </footer>

      <BackToTop />
    </>
  );
}
