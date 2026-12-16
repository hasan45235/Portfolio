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
  image?: string; // screenshot, e.g. "/projects/taskboard.png" (file goes in /public/projects)
  live?: string; // link to the deployed app (leave out if none)
  repo?: string; // link to the GitHub repository
  // Case study (opens when someone clicks the project). All optional.
  problem?: string;
  built?: string[];
  learned?: string;
};

export const site = {
  name: "Muhammad Hasan",
  role: "Full Stack Developer",
  intro:
    "I build full stack web and mobile apps with Next.js, the MERN stack and PostgreSQL.",

  // TODO: after your first Vercel deploy, put your real address here.
  // It's used for the link preview image (LinkedIn, WhatsApp) and Google.
  url: "https://your-portfolio.vercel.app",

  // TODO: replace these with your real links
  email: "your.email@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-username",

  // Your photo: put the file in /public and set the path, e.g. "/photo.jpg"
  // (a square or portrait photo works best). Leave undefined to show your initials.
  photo: undefined as string | undefined,

  // Your resume: put the PDF in /public and set the path, e.g. "/resume.pdf".
  // Leave undefined to hide the Download button.
  resume: undefined as string | undefined,

  availability: "Open to work",

  // Shown in the hero's API-response card
  stackShort: ["MERN", "Next.js", "PostgreSQL", "Prisma"],
};

export const about = {
  // Keep it to two short paragraphs. Replace with your own words.
  bio: [
    "I'm a full stack developer who builds web and mobile apps with Next.js and the MERN stack, backed by PostgreSQL and Prisma. I like taking an idea from an empty folder to something people can actually use.",
    "I'm also learning data engineering, and I use AI tools to move faster while reviewing and testing everything that ships.",
  ],
  goTo: ["Next.js", "PostgreSQL", "Prisma"],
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
    problem:
      "Small teams juggle tasks across chat and spreadsheets, and nobody sees changes as they happen.",
    built: [
      "Email sign-in with secure sessions",
      "Boards, lists and cards with drag and drop",
      "Live updates over Socket.io, so everyone sees the same board",
    ],
    learned:
      "Keeping the screen in sync with the server taught me to plan for conflicts, like two people moving the same card at once.",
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
    problem:
      "Small shops want to sell online without paying for a heavy platform they'll never fully use.",
    built: [
      "Product catalog and search with Prisma and PostgreSQL",
      "Cart and card payments through Stripe Checkout",
      "Admin page to manage products and orders",
    ],
    learned:
      "Modeling orders, prices and stock in a relational database, and making payments safe to retry.",
  },
  {
    title: "Pocket Ledger",
    year: "2025",
    summary:
      "A mobile app that tracks daily spending, sorts it into categories and shows a monthly summary.",
    stack: ["React Native", "Node.js", "PostgreSQL"],
    hue: 155,
    repo: "https://github.com/your-username/pocket-ledger",
    problem: "Tracking small daily spending is easy to forget and tedious to review.",
    built: [
      "A quick-add screen: amount, category, done",
      "Monthly summary of spending by category",
      "Node API with PostgreSQL storage",
    ],
    learned: "Designing for a phone: fast input, small screens and spotty connections.",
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
    problem: "Short links are handy, but you rarely learn which ones people actually click.",
    built: [
      "Short link creation with custom aliases",
      "Click tracking by day and referrer",
      "A simple dashboard with charts",
    ],
    learned: "Writing efficient queries for analytics data, and adding indexes where it counted.",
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

export type VisualLine = {
  // cmd = a command, add/del = code changes, ok = passing check, note = comment, plain = output
  kind: "cmd" | "add" | "del" | "ok" | "note" | "plain";
  text: string;
};

export const workflow = {
  summary:
    "I use AI tools every day to move faster. Here's what a typical feature looks like, from first prompt to live site.",
  steps: [
    {
      title: "Prompt",
      text: "I describe the feature clearly and let AI draft a first version.",
      visual: [
        { kind: "cmd", text: "> Add a paginated GET /api/projects route using Prisma" },
        { kind: "plain", text: "Drafting route handler..." },
        { kind: "plain", text: "Created app/api/projects/route.ts" },
      ] as VisualLine[],
    },
    {
      title: "Review",
      text: "I read every line. If the logic or structure is wrong, I fix it or send it back.",
      visual: [
        { kind: "del", text: "- const all = await prisma.project.findMany()" },
        { kind: "add", text: "+ const rows = await prisma.project.findMany({ take: 10, skip })" },
        { kind: "note", text: "// first draft had no limit, so I changed it" },
      ] as VisualLine[],
    },
    {
      title: "Test",
      text: "I run it, try to break it, and check the edge cases the AI didn't think of.",
      visual: [
        { kind: "ok", text: "✓ returns 10 projects" },
        { kind: "ok", text: "✓ rejects page=-1" },
        { kind: "ok", text: "✓ empty page returns []" },
      ] as VisualLine[],
    },
    {
      title: "Ship",
      text: "I push to GitHub, Vercel deploys, and I check the live site myself.",
      visual: [
        { kind: "cmd", text: "$ git push origin main" },
        { kind: "plain", text: "Deploying to Vercel..." },
        { kind: "ok", text: "✓ Live" },
      ] as VisualLine[],
    },
  ],
};
