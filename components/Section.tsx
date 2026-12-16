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
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-24 md:grid-cols-[200px_1fr] md:gap-12">
        <div className="md:sticky md:top-24 md:self-start">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold tracking-tight">{title}</h2>
          </Reveal>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}
