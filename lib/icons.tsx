import type { ComponentType } from "react";
import { KeyRound, Smartphone, Webhook } from "lucide-react";
import {
  SiCss3,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";

type IconComponent = ComponentType<{ size?: number | string; className?: string }>;

// Maps a skill name (as written in data/site.ts) to an icon.
export const techIcons: Record<string, IconComponent> = {
  "Next.js": SiNextdotjs,
  React: SiReact,
  HTML: SiHtml5,
  CSS: SiCss3,
  JavaScript: SiJavascript,
  "Tailwind CSS": SiTailwindcss,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  "REST APIs": Webhook,
  Authentication: KeyRound,
  PostgreSQL: SiPostgresql,
  Prisma: SiPrisma,
  MongoDB: SiMongodb,
  "App development": Smartphone,
  "React Native": SiReact,
};
