import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-6 px-6 py-16 sm:gap-8 sm:py-20 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12 lg:py-24">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold tracking-tight">{title}</h2>
          </Reveal>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}
