"use client";

import { Command } from "cmdk";
import {
  Check,
  Copy,
  Download,
  Folder,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  User,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { projects, site } from "@/data/site";
import { sections } from "@/lib/sections";
import { lockScroll, scrollToSection, unlockScroll } from "@/lib/scroll";

const sectionIcons: Record<string, LucideIcon> = {
  projects: Folder,
  about: User,
  skills: Wrench,
  workflow: Workflow,
  learning: GraduationCap,
  contact: Mail,
};

const item =
  "flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm text-fg/90 data-[selected=true]:bg-accent/10 data-[selected=true]:text-accent";
const group =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted";

export default function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [copied, setCopied] = useState(false);

  // Freeze the page behind the palette
  useEffect(() => {
    if (!open) return;
    lockScroll();
    return unlockScroll;
  }, [open]);

  // Run an action just after the palette has closed
  const run = (fn: () => void) => {
    onOpenChange(false);
    setTimeout(fn, 150);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => {
        onOpenChange(false);
        setCopied(false);
      }, 900);
    } catch {
      run(() => (window.location.href = `mailto:${site.email}`));
    }
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={onOpenChange}
      label="Command menu"
      loop
      overlayClassName="fixed inset-0 z-[79] bg-ink/70 backdrop-blur-sm data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out motion-reduce:animate-none"
      contentClassName="fixed inset-x-4 top-[14vh] z-[80] mx-auto max-w-xl overflow-hidden rounded-xl border border-line bg-panel shadow-2xl shadow-black/50 data-[state=open]:animate-palette-in data-[state=closed]:animate-palette-out motion-reduce:animate-none"
    >
      <Command.Input
        placeholder="Search sections, projects, actions..."
        className="w-full border-b border-line bg-transparent px-4 py-4 text-base text-fg outline-none placeholder:text-muted"
      />
      <Command.List data-lenis-prevent className="max-h-[50vh] overflow-y-auto p-2">
        <Command.Empty className="px-3 py-8 text-center text-sm text-muted">
          Nothing matches that. Try another word.
        </Command.Empty>

        <Command.Group heading="Go to" className={group}>
          {sections.map((s) => {
            const Icon = sectionIcons[s.id] ?? Folder;
            return (
              <Command.Item
                key={s.id}
                value={`Go to ${s.label}`}
                onSelect={() => run(() => scrollToSection(s.id))}
                className={item}
              >
                <Icon size={17} />
                {s.label}
              </Command.Item>
            );
          })}
        </Command.Group>

        <Command.Group heading="Projects" className={group}>
          {projects.map((p) => (
            <Command.Item
              key={p.title}
              value={`Project ${p.title}`}
              keywords={p.stack}
              onSelect={() =>
                run(() => window.dispatchEvent(new CustomEvent("open-project", { detail: p.title })))
              }
              className={item}
            >
              <Folder size={17} />
              <span>{p.title}</span>
              <span className="ml-auto truncate font-mono text-xs text-muted">
                {p.stack.slice(0, 2).join(", ")}
              </span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Actions" className={group}>
          <Command.Item
            value="Copy email address"
            keywords={["contact", "mail"]}
            onSelect={copyEmail}
            className={item}
          >
            {copied ? <Check size={17} /> : <Copy size={17} />}
            {copied ? "Email copied" : "Copy email address"}
          </Command.Item>
          <Command.Item
            value="Send an email"
            keywords={["contact", "mail", "hire"]}
            onSelect={() => run(() => (window.location.href = `mailto:${site.email}`))}
            className={item}
          >
            <Mail size={17} />
            Send an email
          </Command.Item>
          <Command.Item
            value="Open GitHub"
            keywords={["code", "repos"]}
            onSelect={() => run(() => window.open(site.github, "_blank", "noopener,noreferrer"))}
            className={item}
          >
            <Github size={17} />
            Open GitHub
          </Command.Item>
          {site.linkedin && (
            <Command.Item
              value="Open LinkedIn"
              keywords={["profile", "connect"]}
              onSelect={() => run(() => window.open(site.linkedin, "_blank", "noopener,noreferrer"))}
              className={item}
            >
              <Linkedin size={17} />
              Open LinkedIn
            </Command.Item>
          )}
          {site.resume && (
            <Command.Item
              value="Download resume"
              keywords={["cv"]}
              onSelect={() => {
                const resume = site.resume as string;
                run(() => {
                  const a = document.createElement("a");
                  a.href = resume;
                  a.download = "";
                  a.click();
                });
              }}
              className={item}
            >
              <Download size={17} />
              Download resume
            </Command.Item>
          )}
        </Command.Group>
      </Command.List>

      <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-xs text-muted">
        <span>Use the arrow keys, then Enter</span>
        <span>Esc to close</span>
      </div>
    </Command.Dialog>
  );
}
