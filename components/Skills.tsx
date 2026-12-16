"use client";

import { useEffect, useRef, useState } from "react";
import { Activity, ArrowUpRight, Check, Network, Play, RotateCcw, Square } from "lucide-react";
import { projects, skills } from "@/data/site";
import { techIcons } from "@/lib/icons";
import styles from "./Skills.module.css";

const nodes = {
  web: {
    title: "Next.js", layer: "Web client", color: "#7cc4ff",
    tools: skills.find(group => group.group === "Frontend")!.items.filter(name => name !== "Next.js"),
    description: "I build responsive pages with React and Next.js, using Tailwind CSS to keep the interface consistent across screen sizes.",
  },
  mobile: {
    title: "React Native", layer: "Mobile client", color: "#62deec", tools: ["App development"],
    description: "I use React Native for phone interfaces, keeping common actions within reach and sharing the API with the web client.",
  },
  api: {
    title: "Node.js", layer: "API server", color: "#bb9bff", tools: ["Express", "REST APIs"],
    description: "I use Express to route requests, validate input and return JSON that both web and mobile clients can use.",
  },
  auth: {
    title: "Authentication", layer: "Access", color: "#ffc857", tools: [] as string[],
    description: "I check who is signed in and what they can access before returning private records from an API.",
  },
  sql: {
    title: "PostgreSQL", layer: "Relational", color: "#91bbff", tools: ["Prisma"],
    description: "I model relationships in PostgreSQL and use Prisma to query related records, such as orders and their line items.",
  },
  mongo: {
    title: "MongoDB", layer: "Document", color: "#5ee3b5", tools: [] as string[],
    description: "I use MongoDB with Express and Node.js when the data fits a document, like a task with its own checklist.",
  },
};

type Id = keyof typeof nodes;
const ids = Object.keys(nodes) as Id[];
const routes: Record<string, Id[]> = {
  Web: ["web", "api", "auth", "api", "mongo", "api", "web"],
  Mobile: ["mobile", "api", "auth", "api", "sql", "api", "mobile"],
  Data: ["api", "sql", "api", "mongo", "api"],
  "Full stack": ["web", "api", "auth", "api", "sql", "api", "web"],
};
const modes = ["Full stack", "Web", "Mobile", "Data"];
const duration = 800;

function describeHop(from: Id, to: Id) {
  if (to === "auth") return "Express asks whether the signed-in user can read these projects.";
  if (from === "auth") return "Access granted. The API can now look up the user's projects.";
  if (to === "sql") return "Prisma sends a query to PostgreSQL for the matching project records.";
  if (from === "sql") return "PostgreSQL returns the matching rows through Prisma.";
  if (to === "mongo") return "The server queries the relevant collection in MongoDB.";
  if (from === "mongo") return "MongoDB returns the matching documents to the API.";
  if (from === "api") return "Express returns JSON. The client renders the project list.";
  return `${nodes[from].title} requests the current user's projects from the Express API.`;
}

// Connect the actual button edges, including after wrapping or a font-size change.
function useConnections() {
  const map = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<Partial<Record<Id, string>>>({});
  useEffect(() => {
    const root = map.current!;
    const buttons = Array.from(root.querySelectorAll("button"));
    const observer = new ResizeObserver(() => {
      const hub = buttons[ids.indexOf("api")];
      const vertical = hub.offsetLeft === buttons[0].offsetLeft;
      const paths: Partial<Record<Id, string>> = {};
      buttons.forEach((button, index) => {
        if (button === hub) return;
        const id = ids[index];
        const horizontal = id === "auth" ? vertical : !vertical;
        const direction = horizontal ? Math.sign(button.offsetLeft - hub.offsetLeft) : Math.sign(button.offsetTop - hub.offsetTop);
        const split = id === "auth" ? 0 : (id === "web" || id === "sql" ? -1 : 1);
        const x = hub.offsetLeft + hub.offsetWidth * (horizontal ? (1 + direction) / 2 : 0.5 + split * 0.2);
        const y = hub.offsetTop + hub.offsetHeight * (horizontal ? 0.5 + split * 0.18 : (1 + direction) / 2);
        const endX = button.offsetLeft + button.offsetWidth * (horizontal ? (1 - direction) / 2 : 0.5);
        const endY = button.offsetTop + button.offsetHeight * (horizontal ? 0.5 : (1 - direction) / 2);
        const dx = horizontal ? (endX - x) * 0.65 : 0;
        const dy = horizontal ? 0 : (endY - y) * 0.65;
        paths[id] = `M${x} ${y} C${x+dx} ${y},${endX-dx} ${endY},${endX} ${endY}`;
      });
      setPaths(paths);
    });
    [root, ...buttons].forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return { map, paths };
}

export default function Skills() {
  const { map, paths } = useConnections();
  const [mode, setMode] = useState(modes[0]);
  const [selected, setSelected] = useState<Id | null>(null);
  const [hover, setHover] = useState<Id | null>(null);
  const [step, setStep] = useState(-1);
  const route = routes[mode];
  const complete = step === route.length - 1;
  const running = step >= 0 && !complete;
  const current = route[step];
  const next = route[step + 1];
  const focus = step < 0 ? selected ?? hover : null;
  const active = focus ? nodes[focus] : null;
  const related = active ? projects.filter(project => project.stack.includes(active.title)) : [];

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep(step + 1), duration);
    return () => clearTimeout(timer);
  }, [step, running]);

  function reset(view = modes[0]) {
    setMode(view);
    setStep(-1);
    setSelected(null);
    setHover(null);
  }

  function highlighted(id: Id) {
    if (running) return id === current || id === next;
    if (focus) return id === focus || id === "api" || focus === "api";
    return (!complete && mode === modes[0]) || route.includes(id);
  }

  const message = complete ? "200 OK · Simulation complete" : running ?
    `${nodes[current].title} → ${nodes[next].title}` : "Select a node to explore its role.";

  return (
    <div className={styles.shell}>
      <h3 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-[2.6rem]">
        From interface <span className="inline-block text-accent">to database.</span>
      </h3>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg/80 sm:text-lg sm:leading-relaxed">
        I build for the web and mobile. Follow a request through the tools I use, from a tap on the screen to a query and back.
      </p>

      <div className="mb-4 mt-8 flex flex-wrap items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 font-mono text-sm sm:text-base"><Network size={18} className="text-accent" />hasan <span className="text-muted">/</span> stack</span>
        <div className={styles.tabs} role="group" aria-label="Architecture view">
          {modes.map(view => <button type="button" key={view} aria-pressed={mode === view} onClick={() => reset(view)}>{view}</button>)}
        </div>
      </div>

      <div className="rounded-xl border border-line bg-ink/40">
        <div className={styles.map} ref={map} role="group" aria-label="Technology connections">
          <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
            {ids.map(id => {
              const path = paths[id];
              if (!path) return null;
              const moving = running && (current === id || next === id);
              const color = nodes[id].color;
              return (
                <g key={id} opacity={highlighted(id) ? 1 : 0.15}>
                  <path d={path} stroke={color} strokeWidth={moving ? 2.5 : 1.5} strokeOpacity={moving || focus ? 1 : 0.62} fill="none" />
                  {[0, 1].map(point => <circle key={point} r={3.2} fill={color} style={{ offsetPath: `path('${path}')`, offsetDistance: `${point*100}%` }} />)}
                  {moving && <circle key={step} r={4} fill="white" className={styles.packet} style={{
                    offsetPath: `path('${path}')`, animationDuration: `${duration}ms`,
                    animationDirection: current === id ? "reverse" : "normal", filter: `drop-shadow(0 0 6px ${color})`,
                  }} />}
                </g>
              );
            })}
          </svg>
          {ids.map(id => {
            const node = nodes[id];
            const Icon = techIcons[node.title];
            return (
              <button type="button" key={id} aria-pressed={selected === id} data-dim={!highlighted(id)}
                data-lit={focus === id || current === id || (running && next === id)}
                className={styles.node} style={{ gridArea: id, color: node.color }}
                onPointerEnter={event => { if (event.pointerType === "mouse") setHover(id); }}
                onPointerLeave={() => setHover(null)}
                onFocus={event => { if (event.currentTarget.matches(":focus-visible")) setHover(id); }}
                onBlur={() => setHover(null)}
                onClick={() => { setStep(-1); setHover(null); setSelected(selected === id ? null : id); }}>
                <span className={styles.layer}>{node.layer}</span>
                <span className={styles.title}><Icon size={24} /><span className="text-fg">{node.title}</span></span>
                {node.tools.length > 0 && <span className={styles.tools}>{node.tools.join(" · ")}</span>}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-panel/50 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2 font-mono text-xs text-fg/80" role="status">
            {complete ? <Check size={16} className="text-emerald-300" /> : <Activity size={16} className="shrink-0 text-accent" />}
            {running && `${step+1}/${route.length-1} `}{active ? active.layer : message}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => reset()} aria-label="Reset architecture" title="Reset architecture" className="rounded-md p-3 text-muted hover:text-fg"><RotateCcw size={17} /></button>
            <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent px-4 text-sm font-semibold text-ink hover:bg-white"
              onClick={() => { reset(mode); if (!running) setStep(0); }}>
              {running ? <Square size={14} /> : <Play size={14} fill="currentColor" />}
              {running ? "Stop simulation" : complete ? "Run again" : "Run a request"}
            </button>
          </div>
        </div>
        <div className="min-h-36 border-t border-line p-4 sm:px-6 sm:py-5">
          {active ? <>
            <h4 className="font-display text-lg font-semibold" style={{ color: active.color }}>{active.title}</h4>
            <p className="mt-1 text-sm leading-relaxed text-fg/80">{active.description}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {related.map(project => <button key={project.title} type="button" className="inline-flex items-center gap-1 text-sm text-accent hover:text-white"
                onClick={() => window.dispatchEvent(new CustomEvent("open-project", { detail: project.title }))}>
                {project.title} <ArrowUpRight size={14} />
              </button>)}
            </div>
          </> : <>
            <h4 className="font-mono text-xs text-accent">{mode === "Data" ? "GET /api/summary" : "GET /api/projects"} <span className="text-muted">· Simulation</span></h4>
            <p className="mt-2 text-sm leading-relaxed text-fg/80">
              {running ? describeHop(current, next) : mode === "Data" ? "The API combines records from PostgreSQL with activity from MongoDB to prepare a summary." :
                `The ${mode === "Mobile" ? "mobile" : "web"} client asks for projects. Express checks access, reads the list ${mode === "Web" ? "from MongoDB" : "from PostgreSQL through Prisma"}, and sends JSON back to the client.`}
            </p>
            <div className="mt-4 flex gap-1.5" aria-hidden>{route.slice(1).map((_, i) => <span key={i} className={`h-1 flex-1 rounded-full ${i < step ? "bg-emerald-300" : i === step ? "bg-accent" : "bg-line"}`} />)}</div>
          </>}
        </div>
      </div>
    </div>
  );
}
