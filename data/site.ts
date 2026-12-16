// ============================================================
// EDIT THIS FILE to change what your portfolio says.
// Every piece of text, link and project lives here.
// ============================================================

export type Project = {
  title: string;
  year: string;
  summary: string;
  stack: string[];
  hue: number; // 0-360, colour of the placeholder preview (ignored if you add an image)
  image?: string; // optional screenshot, e.g. "/projects/taskboard.png" (put the file in /public/projects)
  live?: string; // link to the deployed app (leave out if none)
  repo?: string; // link to the GitHub repository
};

export const site = {
  name: "Muhammad Hasan",
  role: "Full Stack Developer",
  intro:
    "I build full stack web and mobile apps with Next.js, the MERN stack and PostgreSQL.",

  // TODO: replace these with your real links
  email: "your.email@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-username",

  availability: "Open to work",

  // Shown in the hero's API-response card
  stackShort: ["MERN", "Next.js", "PostgreSQL", "Prisma"],
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["Next.js", "React", "HTML", "CSS", "JavaScript", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "Authentication"] },
  { group: "Databases", items: ["PostgreSQL", "Prisma", "MongoDB"] },
  { group: "Mobile", items: ["App development", "React Native"] },
];

// MOCK DATA: swap these for your real projects.
export const projects: Project[] = [
  {
    title: "Taskboard",
    year: "2026",
    summary:
      "A team kanban board with sign-in, shared boards and live updates when a teammate moves a card.",
    stack: ["MongoDB", "Express", "React", "Node.js", "Socket.io"],
    hue: 205,
    live: "https://example.com",
    repo: "https://github.com/your-username/taskboard",
  },
  {
    title: "ShopLane",
    year: "2026",
    summary:
      "An online store with product search, a cart, card payments and an admin page for managing orders.",
    stack: ["Next.js", "PostgreSQL", "Prisma", "Stripe", "Tailwind CSS"],
    hue: 265,
    live: "https://example.com",
    repo: "https://github.com/your-username/shoplane",
  },
  {
    title: "Pocket Ledger",
    year: "2025",
    summary:
      "A mobile app that tracks daily spending, sorts it into categories and shows a monthly summary.",
    stack: ["React Native", "Node.js", "PostgreSQL"],
    hue: 155,
    repo: "https://github.com/your-username/pocket-ledger",
  },
  {
    title: "Linkly",
    year: "2025",
    summary:
      "A link shortener with click analytics, so you can see which links get used and when.",
    stack: ["Next.js", "Prisma", "PostgreSQL"],
    hue: 35,
    live: "https://example.com",
    repo: "https://github.com/your-username/linkly",
  },
];

export const learning = {
  summary:
    "I'm learning data engineering: moving data from where it's created to where people can use it.",
  // In the order I'm learning them
  path: [
    {
      title: "SQL and data modeling",
      note: "Writing queries and designing tables that stay easy to change.",
      status: "Learning now",
    },
    {
      title: "Python for ETL",
      note: "Scripts that extract data, clean it and load it somewhere useful.",
      status: "Up next",
    },
    {
      title: "Workflow tools like Airflow",
      note: "Scheduling pipelines so they run on their own and report failures.",
      status: "Up next",
    },
    {
      title: "Transforming data with dbt",
      note: "Turning raw tables into clean ones with tested SQL.",
      status: "Up next",
    },
  ],
  building:
    "The goal: a small pipeline that pulls data from an API, cleans it and loads it into PostgreSQL.",
};

export const workflow = {
  summary:
    "I use AI tools every day to move faster. They help me scaffold features, explore options and write first drafts.",
  points: [
    {
      title: "I read what it writes",
      text: "Every piece of generated code gets reviewed and tested before it goes into a project.",
    },
    {
      title: "I make the decisions",
      text: "Database design, structure and trade-offs are my calls. AI suggests, I choose.",
    },
    {
      title: "I can debug it",
      text: "When something breaks, I trace it to the cause instead of re-prompting until it works.",
    },
  ],
};
