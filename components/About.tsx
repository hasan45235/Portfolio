import { ArrowUpRight, Download } from "lucide-react";
import { about, site } from "@/data/site";
import GitHistory from "./GitHistory";
import Reveal from "./Reveal";

export default function About() {
  return (
    <>
      <Reveal>
        <h3 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-[2.6rem]">
          Always building. <span className="inline-block text-accent">Still learning.</span>
        </h3>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg/80 sm:text-lg sm:leading-relaxed">
          {about.bio[0]}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6 text-sm font-semibold">
          <a href="#contact" className="inline-flex min-h-11 items-center gap-1.5 text-accent transition hover:text-white">
            Get in touch <ArrowUpRight size={16} />
          </a>
          {site.resume && (
            <a href={site.resume} download className="inline-flex min-h-11 items-center gap-2 hover:text-accent">
              <Download size={16} /> Download resume
            </a>
          )}
        </div>
      </Reveal>
      <GitHistory />
    </>
  );
}
