import { learning } from "./site";

// A personal changelog, not the repository's commit log. Newest first.
export type Milestone = {
  id: string;
  branch: "main" | "data" | "mobile" | "api";
  title: string;
  story: string;
  diff?: { file: string; before?: string; after: string[] };
  link?: { href: string; label: string };
};

export const journey: Milestone[] = [
  {
    id: "profile",
    branch: "main",
    title: "Build and ship full stack apps",
    story: "I work across the stack, from the first screen to the database behind it. AI helps me draft code, but I review and test what I ship.",
    link: { href: "#workflow", label: "How I work" },
  },
  {
    id: "pipelines",
    branch: "data",
    title: "Explore data engineering",
    story: `I'm learning ${learning.path[0].title} by tracing what happens to data after an API responds. ${learning.building}`,
    diff: {
      file: "pipeline.ts",
      before: "return fetchRows();",
      after: ["const rows = await fetchRows();", "const data = clean(rows);", "await loadIntoPostgres(data);"],
    },
    link: { href: "#learning", label: "What I'm learning" },
  },
  {
    id: "merge",
    branch: "main",
    title: "Connect the interface to the API",
    story: "A button click is only the beginning. I like following the request through the server and back to the screen, especially when something goes wrong. What does the user see if a save fails?",
    diff: {
      file: "save.ts",
      before: "setStatus('saved');",
      after: ["setStatus('saving');", "const result = await saveChanges();", "setStatus(result.ok ? 'saved' : 'retry');"],
    },
    link: { href: "#projects", label: "View projects" },
  },
  {
    id: "native",
    branch: "mobile",
    title: "Take React beyond the browser",
    story: "React Native lets me bring familiar ideas to a phone. A small screen changes the decisions I make: what needs a tap, what belongs within thumb reach, and what can disappear?",
    diff: {
      file: "Action.tsx",
      before: "<button onClick={save}>Save</button>",
      after: ["<Pressable onPress={save}>", "  <Text>Save</Text>", "</Pressable>"],
    },
  },
  {
    id: "storage",
    branch: "api",
    title: "Move data out of local state",
    story: "A list in memory works until someone reloads the page. Building REST APIs with Node.js and Express brought me to the other half of the problem: how to store, relate and retrieve records.",
    diff: {
      file: "projects.ts",
      before: "const projects = [];",
      after: ["const projects = await prisma.project.findMany({", "  orderBy: { createdAt: 'desc' },", "});"],
    },
  },
  {
    id: "init",
    branch: "main",
    title: "Start with a page in the browser",
    story: "What I love about the web is the short distance between an idea and something I can try. A little HTML, some CSS, a refresh, and there's a page I can share.",
    diff: { file: "index.html", after: ["<main>", "  <h1>Hello, world.</h1>", "</main>"] },
  },
];
