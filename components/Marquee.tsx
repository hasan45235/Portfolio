import { techIcons } from "@/lib/icons";

const items = [
  "Next.js",
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "Prisma",
  "Tailwind CSS",
  "JavaScript",
  "HTML",
  "CSS",
  "React Native",
];

function Row() {
  return (
    <>
      {items.map((name) => {
        const Icon = techIcons[name];
        return (
          <li key={name} className="flex items-center gap-3 px-8 text-muted">
            {Icon && <Icon size={22} />}
            <span className="font-display text-lg">{name}</span>
          </li>
        );
      })}
    </>
  );
}

// Slow, endless strip of the tools I use. Pauses on hover.
export default function Marquee() {
  return (
    <div
      aria-label="Technologies I work with"
      className="group relative overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        <ul className="flex shrink-0">
          <Row />
        </ul>
        <ul className="flex shrink-0" aria-hidden>
          <Row />
        </ul>
      </div>
    </div>
  );
}
