"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Folder } from "lucide-react";
import { SITE } from "@/lib/constants";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/profile";
import { education, certifications, awards } from "@/data/education";
import { cn } from "@/lib/utils";

const USER = "surbhi";
const HOST = "portfolio";
const PROMPT = `${USER}@${HOST} ~ %`;

type CommandDef = { name: string; desc: string };

// Portfolio commands (shown by `help`)
const PORTFOLIO_COMMANDS: CommandDef[] = [
  { name: "about", desc: "Who I am & what I do" },
  { name: "experience", desc: "Work history & measurable impact" },
  { name: "projects", desc: "Selected engineering work" },
  { name: "skills", desc: "Tech stack, grouped by category" },
  { name: "education", desc: "Degrees & certifications" },
  { name: "awards", desc: "Hackathon wins & recognition" },
  { name: "contact", desc: "How to reach me" },
  { name: "resume", desc: "Open my resume (PDF)" },
];

// Standard shell commands (shown by `help`)
const SHELL_COMMANDS: CommandDef[] = [
  { name: "ls", desc: "List sections" },
  { name: "cat <file>", desc: "Print a section, e.g. cat about.txt" },
  { name: "pwd", desc: "Print working directory" },
  { name: "whoami", desc: "Current user" },
  { name: "echo <text>", desc: "Print text" },
  { name: "open <file>", desc: "Open a file (e.g. resume.pdf)" },
  { name: "history", desc: "Show command history" },
  { name: "date", desc: "Current date & time" },
  { name: "clear", desc: "Clear the screen" },
  { name: "help", desc: "Show this help" },
];

const ALL_NAMES = [
  "help",
  "about",
  "experience",
  "projects",
  "skills",
  "education",
  "awards",
  "contact",
  "resume",
  "ls",
  "cat",
  "pwd",
  "whoami",
  "echo",
  "open",
  "history",
  "date",
  "clear",
  "cd",
  "man",
  "socials",
  "github",
  "linkedin",
  "email",
  "sudo",
];

// section files for ls / cat
const FILES: { name: string; cmd: string }[] = [
  { name: "about.txt", cmd: "about" },
  { name: "experience.txt", cmd: "experience" },
  { name: "projects.txt", cmd: "projects" },
  { name: "skills.txt", cmd: "skills" },
  { name: "education.txt", cmd: "education" },
  { name: "awards.txt", cmd: "awards" },
  { name: "contact.txt", cmd: "contact" },
  { name: "resume.pdf", cmd: "resume" },
];

type Line = { id: number; prompt: string | null; text: string; output: ReactNode };

/* ---------- output primitives ---------- */

function Bullet({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-2">
      <span className="select-none text-zinc-500">-</span>
      <span>{children}</span>
    </div>
  );
}

function TermLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http") || href.startsWith("mailto");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="cursor-pointer text-[#5aa0f2] underline decoration-[#5aa0f2]/40 underline-offset-2 hover:text-[#82bbff]"
    >
      {children}
    </a>
  );
}

/* ---------- command outputs ---------- */

function AboutOutput() {
  return (
    <div className="space-y-2">
      <p>
        Hi, I&apos;m <span className="text-white">Surbhi Jain</span> — a{" "}
        {SITE.title} at SAP Labs, based in {SITE.location}.
      </p>
      <p>
        Backend Software Engineer with 6.5+ years building high-performance,
        fault-tolerant, multi-tenant production services in Java, Spring Boot &amp;
        PostgreSQL on cloud-native platforms. I care about distributed systems,
        system design, and production debugging.
      </p>
      <div>
        <Bullet>Reduced failure-path latency by 99% with a circuit breaker</Bullet>
        <Bullet>Improved DB throughput ~30% via pooling &amp; index tuning</Bullet>
        <Bullet>Securely served 100+ tenants with zero data leakage</Bullet>
      </div>
    </div>
  );
}

function ExperienceOutput() {
  return (
    <div className="space-y-4">
      {experiences.map((exp) => (
        <div key={exp.id}>
          <p className="text-white">
            {exp.role} <span className="text-zinc-500">@</span> {exp.company}
          </p>
          <p className="text-zinc-500">
            {exp.duration}
            {exp.subtitle ? ` · ${exp.subtitle}` : ""}
            {exp.location ? ` · ${exp.location}` : ""}
          </p>
          <div className="mt-1">
            {exp.achievements.map((a) => (
              <Bullet key={a}>{a}</Bullet>
            ))}
          </div>
          <p className="mt-1 text-zinc-600">[{exp.technologies.join(", ")}]</p>
        </div>
      ))}
    </div>
  );
}

function ProjectsOutput() {
  return (
    <div className="space-y-4">
      {projects.map((p) => (
        <div key={p.id}>
          <p className="text-white">
            {p.title}
            {p.badge ? <span className="text-zinc-500"> — {p.badge}</span> : null}
          </p>
          <p>{p.overview}</p>
          <div className="mt-1">
            {p.impact.map((i) => (
              <Bullet key={i}>{i}</Bullet>
            ))}
          </div>
          <p className="mt-1 text-zinc-600">[{p.techStack.join(", ")}]</p>
          {p.github ? (
            <p className="mt-0.5">
              <TermLink href={p.github}>{p.github}</TermLink>
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function SkillsOutput() {
  const pad = Math.max(...skillGroups.map((g) => g.category.length));
  return (
    <div>
      {skillGroups.map((g) => (
        <div key={g.category} className="flex flex-col sm:flex-row sm:gap-3">
          <span
            className="shrink-0 text-white"
            style={{ minWidth: `${pad + 1}ch` }}
          >
            {g.category}
          </span>
          <span>{g.items.join("  ·  ")}</span>
        </div>
      ))}
    </div>
  );
}

function EducationOutput() {
  return (
    <div className="space-y-3">
      {education.map((e) => (
        <div key={e.id}>
          <p className="text-white">
            {e.degree}, {e.field}
            {e.score ? <span className="text-zinc-400"> — {e.score}</span> : null}
          </p>
          <p>{e.institution}</p>
          <p className="text-zinc-500">{e.duration}</p>
          {e.note ? <p className="text-zinc-500">{e.note}</p> : null}
        </div>
      ))}
      <div>
        <p className="text-white">Certifications</p>
        {certifications.map((c) => (
          <Bullet key={c}>{c}</Bullet>
        ))}
      </div>
    </div>
  );
}

function AwardsOutput() {
  return (
    <div className="space-y-2">
      {awards.map((a) => (
        <div key={a.id}>
          <p className="text-white">
            ★ {a.title}
            <span className="text-zinc-500"> — {a.event} ({a.year})</span>
          </p>
          <p className="pl-4">{a.description}</p>
        </div>
      ))}
    </div>
  );
}

function ContactOutput() {
  const row = (label: string, node: ReactNode) => (
    <div>
      <span className="inline-block w-24 text-zinc-500">{label}</span>
      {node}
    </div>
  );
  return (
    <div>
      {row("email", <TermLink href={`mailto:${SITE.email}`}>{SITE.email}</TermLink>)}
      {row("phone", <span>{SITE.phone}</span>)}
      {row("location", <span>{SITE.location}</span>)}
      {row("linkedin", <TermLink href={SITE.linkedin}>{SITE.linkedin}</TermLink>)}
      {row("github", <TermLink href={SITE.github}>{SITE.github}</TermLink>)}
      {row("resume", <TermLink href={SITE.resume}>{SITE.resume}</TermLink>)}
    </div>
  );
}

function HelpOutput({ run }: { run: (cmd: string) => void }) {
  const all = [...PORTFOLIO_COMMANDS, ...SHELL_COMMANDS];
  const pad = Math.max(...all.map((c) => c.name.length));
  const render = (list: CommandDef[]) =>
    list.map((c) => {
      const runnable = c.name.split(" ")[0];
      return (
        <div key={c.name} className="flex gap-3">
          <button
            onClick={() => run(runnable)}
            className="shrink-0 cursor-pointer text-left text-white hover:underline"
            style={{ minWidth: `${pad + 1}ch` }}
          >
            {c.name}
          </button>
          <span className="text-zinc-400">{c.desc}</span>
        </div>
      );
    });
  return (
    <div className="space-y-2">
      <div>
        <p className="text-zinc-500">portfolio</p>
        {render(PORTFOLIO_COMMANDS)}
      </div>
      <div>
        <p className="text-zinc-500">shell</p>
        {render(SHELL_COMMANDS)}
      </div>
      <p className="text-zinc-600">
        ↑/↓ history · Tab autocomplete · Ctrl+L clear · click any command
      </p>
    </div>
  );
}

/* ---------- main ---------- */

export function TerminalPortfolio() {
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const [focused, setFocused] = useState(true);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number | null>(null);
  const idRef = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const nextId = () => ++idRef.current;

  const push = (prompt: string | null, text: string, output: ReactNode) =>
    setLines((prev) => [...prev, { id: nextId(), prompt, text, output }]);

  const runCommand = useCallback((raw: string) => {
    const command = raw.trim();
    const parts = command.split(/\s+/);
    const base = (parts[0] || "").toLowerCase();
    const args = parts.slice(1);
    const argStr = args.join(" ");

    if (base === "clear") {
      setLines([]);
      return;
    }

    // Read-only guard: this is a public, view-only portfolio shell.
    // Block any content-mutating command or output redirection.
    const WRITE_CMDS = new Set([
      "rm",
      "rmdir",
      "mv",
      "cp",
      "touch",
      "mkdir",
      "vim",
      "vi",
      "nano",
      "emacs",
      "pico",
      "chmod",
      "chown",
      "ln",
      "tee",
      "dd",
      "install",
      "write",
      "edit",
    ]);
    if (base && (WRITE_CMDS.has(base) || command.includes(">"))) {
      push(
        PROMPT,
        command,
        <p className="text-[#ff6b6b]">
          zsh: read-only file system — this portfolio is view-only. Nothing here
          can be modified.
        </p>,
      );
      return;
    }

    let output: ReactNode = null;

    switch (base) {
      case "":
        break;
      case "help":
      case "man":
        output = <HelpOutput run={runCommand} />;
        break;
      case "about":
        output = <AboutOutput />;
        break;
      case "experience":
        output = <ExperienceOutput />;
        break;
      case "projects":
        output = <ProjectsOutput />;
        break;
      case "skills":
        output = <SkillsOutput />;
        break;
      case "education":
        output = <EducationOutput />;
        break;
      case "awards":
        output = <AwardsOutput />;
        break;
      case "contact":
        output = <ContactOutput />;
        break;
      case "socials":
        output = (
          <div>
            <div>
              <span className="inline-block w-20 text-zinc-500">github</span>
              <TermLink href={SITE.github}>{SITE.github}</TermLink>
            </div>
            <div>
              <span className="inline-block w-20 text-zinc-500">linkedin</span>
              <TermLink href={SITE.linkedin}>{SITE.linkedin}</TermLink>
            </div>
          </div>
        );
        break;
      case "resume":
      case "cv":
        window.open(SITE.resume, "_blank", "noopener,noreferrer");
        output = (
          <p>
            Opening <TermLink href={SITE.resume}>resume.pdf</TermLink> …
          </p>
        );
        break;
      case "github":
        window.open(SITE.github, "_blank", "noopener,noreferrer");
        output = <p>Opening GitHub…</p>;
        break;
      case "linkedin":
        window.open(SITE.linkedin, "_blank", "noopener,noreferrer");
        output = <p>Opening LinkedIn…</p>;
        break;
      case "email":
        window.open(`mailto:${SITE.email}`, "_blank");
        output = <p>Composing email to {SITE.email}…</p>;
        break;

      /* ---- shell basics ---- */
      case "pwd":
        output = <p>/Users/{USER}/portfolio</p>;
        break;
      case "whoami":
        output = <p>{USER}</p>;
        break;
      case "date":
        output = <p>{new Date().toString()}</p>;
        break;
      case "echo":
        output = <p>{argStr}</p>;
        break;
      case "ls": {
        const showAll = args.includes("-a") || args.includes("-la") || args.includes("-al");
        const names = FILES.map((f) => f.name);
        const list = showAll ? [".", "..", ...names] : names;
        output = (
          <div className="flex flex-wrap gap-x-6 gap-y-0.5">
            {list.map((n) => (
              <span
                key={n}
                className={n.endsWith("/") ? "text-[#4fd6be]" : "text-zinc-200"}
              >
                {n}
              </span>
            ))}
          </div>
        );
        break;
      }
      case "cat": {
        if (!argStr) {
          output = <p className="text-[#ff6b6b]">usage: cat &lt;file&gt;</p>;
          break;
        }
        const target = argStr.replace(/^\.\//, "").toLowerCase();
        if (target === "resume.pdf" || target === "resume") {
          window.open(SITE.resume, "_blank", "noopener,noreferrer");
          output = (
            <p>
              cat: resume.pdf: binary file — opening{" "}
              <TermLink href={SITE.resume}>resume.pdf</TermLink> instead.
            </p>
          );
          break;
        }
        const file = FILES.find(
          (f) => f.name === target || f.cmd === target || `${f.cmd}` === target.replace(/\.txt$/, ""),
        );
        if (file) {
          runCommand(file.cmd);
          return;
        }
        output = (
          <p className="text-[#ff6b6b]">
            cat: {argStr}: No such file or directory
          </p>
        );
        break;
      }
      case "open": {
        if (target(argStr) === "resume.pdf" || target(argStr) === "resume") {
          window.open(SITE.resume, "_blank", "noopener,noreferrer");
          output = <p>Opening resume.pdf…</p>;
        } else if (!argStr) {
          output = <p className="text-[#ff6b6b]">usage: open &lt;file&gt;</p>;
        } else {
          const file = FILES.find((f) => f.name === target(argStr));
          if (file) {
            runCommand(file.cmd);
            return;
          }
          output = (
            <p className="text-[#ff6b6b]">
              open: {argStr}: No such file or directory
            </p>
          );
        }
        break;
      }
      case "cd":
        output = null; // stay in ~
        break;
      case "history":
        output = (
          <div>
            {cmdHistory.length === 0 ? (
              <p className="text-zinc-500">(empty)</p>
            ) : (
              cmdHistory.map((c, i) => (
                <p key={`${c}-${i}`}>
                  <span className="mr-3 text-zinc-600">
                    {String(i + 1).padStart(3, " ")}
                  </span>
                  {c}
                </p>
              ))
            )}
          </div>
        );
        break;
      case "sudo":
        output = (
          <p className="text-[#ff6b6b]">
            {USER} is not in the sudoers file. This incident will be reported. 😉
          </p>
        );
        break;
      default:
        output = (
          <p className="text-[#ff6b6b]">
            zsh: command not found: {base} — type{" "}
            <span className="text-white">help</span>
          </p>
        );
    }

    push(PROMPT, command, output);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cmdHistory]);

  // last login + welcome (client only, avoids hydration mismatch)
  useEffect(() => {
    const now = new Date();
    const login = now.toDateString() + " " + now.toTimeString().slice(0, 8);
    setLines([
      {
        id: nextId(),
        prompt: null,
        text: "",
        output: (
          <div className="space-y-1">
            <p className="text-zinc-400">Last login: {login} on ttys000</p>
            <p>
              <span className="text-white">Surbhi Jain</span> · {SITE.title} @ SAP
              Labs
            </p>
            <p className="text-zinc-400">
              Type <span className="text-white">help</span> to list commands, or
              try <span className="text-white">ls</span>,{" "}
              <span className="text-white">about</span>,{" "}
              <span className="text-white">projects</span>.
            </p>
          </div>
        ),
      },
    ]);
  }, []);

  // auto-scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [lines]);

  const submit = () => {
    const value = input;
    if (value.trim()) setCmdHistory((prev) => [...prev, value.trim()]);
    runCommand(value);
    setInput("");
    setHistoryIdx(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
      return;
    }
    if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const idx =
        historyIdx === null ? cmdHistory.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(idx);
      setInput(cmdHistory[idx]);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx === null) return;
      const idx = historyIdx + 1;
      if (idx >= cmdHistory.length) {
        setHistoryIdx(null);
        setInput("");
      } else {
        setHistoryIdx(idx);
        setInput(cmdHistory[idx]);
      }
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const match = ALL_NAMES.filter((n) => n.startsWith(partial));
      if (match.length === 1) {
        setInput(match[0]);
      } else if (match.length > 1) {
        push(PROMPT, input, <p className="text-zinc-400">{match.join("   ")}</p>);
      }
    }
  };

  const focusInput = () => inputRef.current?.focus();

  return (
    <div
      className="flex min-h-screen w-full cursor-text items-center justify-center bg-[#0a0a0b] bg-[radial-gradient(circle_at_30%_0%,rgba(60,60,70,0.35),transparent_55%)] p-0 sm:p-6"
      onMouseDown={focusInput}
    >
      <div className="flex h-screen w-full max-w-3xl flex-col overflow-hidden border border-black/50 bg-[#1a1a1c]/98 shadow-[0_30px_90px_rgba(0,0,0,0.7)] sm:h-[85vh] sm:rounded-[10px]">
        {/* title bar */}
        <div className="relative flex items-center gap-2 border-b border-black/40 bg-gradient-to-b from-[#3a3a3d] to-[#2c2c2e] px-4 py-2.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57] shadow-inner" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e] shadow-inner" />
          <span className="h-3 w-3 rounded-full bg-[#28c840] shadow-inner" />
          <div className="pointer-events-none absolute inset-x-0 flex items-center justify-center gap-1.5 text-[13px] font-medium text-zinc-300">
            <Folder className="h-3.5 w-3.5 text-[#8fbcf2]" />
            {USER} — -zsh — 80×24
          </div>
        </div>

        {/* screen */}
        <div
          ref={scrollRef}
          data-lenis-prevent
          className="term-scroll flex-1 overflow-y-auto bg-[#161617] px-4 py-3 font-mono text-[13px] leading-[1.55] text-[#e5e5e5] sm:text-[13.5px]"
          onMouseUp={() => {
            // keep focus unless the user is selecting text
            if (!window.getSelection()?.toString()) focusInput();
          }}
        >
          {lines.map((line) => (
            <div key={line.id} className="term-line mb-2 whitespace-pre-wrap break-words">
              {line.prompt !== null && (
                <div>
                  <span className="text-[#7ee787]">{line.prompt}</span>{" "}
                  <span className="text-white">{line.text}</span>
                </div>
              )}
              {line.output && <div className="mt-0.5">{line.output}</div>}
            </div>
          ))}

          {/* live prompt with block cursor */}
          <div className="flex flex-wrap items-baseline">
            <span className="text-[#7ee787]">{PROMPT}</span>
            <span className="relative ml-2 whitespace-pre">
              <span className="text-white">{input}</span>
              <span
                className={cn("term-cursor", !focused && "term-cursor--idle")}
              />
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                autoFocus
                spellCheck={false}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                aria-label="Terminal command input"
                className="absolute inset-0 w-full cursor-text bg-transparent text-transparent caret-transparent outline-none"
              />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function target(arg: string) {
  return arg
    .trim()
    .replace(/^\.\//, "")
    .toLowerCase();
}
