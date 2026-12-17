import { learning } from "./site";

// Selected public-project milestones; branch labels are thematic, not literal Git refs.
export type Milestone = {
  id: string;
  branch: "main" | "data" | "community" | "realtime" | "product" | "api";
  date: string;
  title: string;
  story: string;
  snapshot?: { file: string; lines: string[] };
  profile?: boolean;
  links?: { href: string; label: string }[];
};

export const journey: Milestone[] = [
  {
    id: "learning",
    branch: "data",
    date: "Now",
    title: "Follow the data beyond the API",
    story: `${learning.summary} I'm working toward a small pipeline that pulls from an API, cleans the records, and loads them into PostgreSQL.`,
    snapshot: {
      file: "learning.md",
      lines: [
        `Current: ${learning.path[0].title}`,
        `Next: ${learning.path[1].title}`,
        "Project goal: API -> clean -> PostgreSQL",
      ],
    },
    links: [{ href: "#learning", label: "Learning roadmap" }],
  },
  {
    id: "portfolio",
    branch: "main",
    date: "Dec '26",
    title: "Build a portfolio around how I think",
    story: "I wanted more than a list of tools. This portfolio brings together the work I build, the way I approach engineering, and what I want to learn next.",
    profile: true,
    links: [{ href: "https://github.com/hasan45235/Portfolio", label: "Portfolio repository" }],
  },
  {
    id: "community",
    branch: "community",
    date: "Jul-Aug '26",
    title: "Build EchoVia, feature by feature",
    story: "I developed a social platform in Next.js, adding its pieces over time: posts, community pages, comments, reactions, and image uploads.",
    snapshot: {
      file: "EchoVia-SMP/package.json",
      lines: [
        "Next.js 16 + React 19",
        "Prisma + PostgreSQL",
        "Cloudinary media uploads",
        "Posts, comments, and reactions",
      ],
    },
    links: [{ href: "https://github.com/hasan45235/EchoVia-SMP", label: "EchoVia repository" }],
  },
  {
    id: "realtime",
    branch: "realtime",
    date: "Jun-Jul '26",
    title: "Connect a video-calling client to its backend",
    story: "I worked across a React client and a separate Express backend, using Socket.IO for real-time communication and configuring TURN servers for calls.",
    snapshot: {
      file: "Video-Call / Video-Call-Backend",
      lines: [
        "Client: Vite + React + Socket.IO",
        "Server: Express + Socket.IO",
        "Persistence: MongoDB + Mongoose",
        "TURN server configuration",
      ],
    },
    links: [
      { href: "https://github.com/hasan45235/Video-Call", label: "Client repository" },
      { href: "https://github.com/hasan45235/Video-Call-Backend", label: "Backend repository" },
    ],
  },
  {
    id: "product",
    branch: "product",
    date: "Jan-Jul '26",
    title: "Design workflows for different roles",
    story: "On ODAS, I worked on the React frontend for patient, doctor, and admin experiences, including scheduling and account controls.",
    snapshot: {
      file: "ODAS-Frontend/package.json",
      lines: [
        "React 19 + Material UI",
        "Patient, doctor, and admin panels",
        "Doctor scheduling and signup",
        "User inactivation controls",
      ],
    },
    links: [{ href: "https://github.com/hasan45235/ODAS-Frontend", label: "ODAS frontend repository" }],
  },
  {
    id: "notebook",
    branch: "api",
    date: "Nov '25",
    title: "Give notes an account-backed home",
    story: "I connected a React notes interface to an Express and MongoDB backend. JWT authentication and user-scoped routes keep each person's notes tied to their account.",
    snapshot: {
      file: "inotebook-Backend/routes/notes.js",
      lines: [
        "JWT-authenticated note routes",
        "Fetch notes for the signed-in user",
        "Create, update, and delete notes",
        "Validate input before saving",
      ],
    },
    links: [
      { href: "https://github.com/hasan45235/inotebook", label: "Frontend repository" },
      { href: "https://github.com/hasan45235/inotebook-Backend", label: "Backend repository" },
    ],
  },
  {
    id: "news",
    branch: "main",
    date: "Oct '25",
    title: "Build a focused news reader",
    story: "I built a React reader for US headlines using NewsAPI, with category browsing, infinite scroll, keyword and source filters, and light and dark themes.",
    snapshot: {
      file: "News-Monkey-React/README.md",
      lines: [
        "React + NewsAPI",
        "Seven headline categories",
        "Infinite scroll and source filters",
        "Light and dark themes",
      ],
    },
    links: [{ href: "https://github.com/hasan45235/News-Monkey-React", label: "News Monkey repository" }],
  },
];
