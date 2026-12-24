"use client";

import { SquareTerminal, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useApp } from "@/components/AppProvider";
import { profile, projects, skillGroups, skillUsage } from "@/data/portfolio";
import { commandNames, runCommand } from "@/lib/terminal";
import { useModal } from "@/lib/useModal";

export function CommandTerminal() {
  const { overlay } = useApp();
  if (overlay === "palette") return <Palette />;
  if (overlay === "terminal") return <Terminal />;
  return null;
}

interface Command {
  label: string;
  group: string;
  run: () => void;
  /** Only listed once the visitor types something. */
  searchOnly?: boolean;
}

function Palette() {
  const { setOverlay, setProject, setSkill, copyEmail, paused, setPaused } = useApp();
  const router = useRouter();
  const ref = useModal<HTMLDivElement>(() => setOverlay(null));
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  const commands = useMemo<Command[]>(() => {
    const visit = (url: string) => () => window.open(url, "_blank", "noopener,noreferrer");
    const goTo = (path: string) => () => router.push(path);
    return [
      { group: "Go to", label: "Projects", run: goTo("/#projects") },
      { group: "Go to", label: "Skills", run: goTo("/#skills") },
      { group: "Go to", label: "Experience and education", run: goTo("/#experience") },
      { group: "Go to", label: "Achievements and certifications", run: goTo("/#credentials") },
      { group: "Go to", label: "Contact", run: goTo("/#contact") },
      { group: "Go to", label: "Personal side", run: goTo("/personal") },
      { group: "Do", label: "Copy email address", run: () => void copyEmail() },
      { group: "Do", label: "Open resume", run: visit(profile.links.resume) },
      { group: "Do", label: "Switch to CLI mode (terminal)", run: () => setOverlay("terminal") },
      { group: "Do", label: paused ? "Play animations" : "Pause animations", run: () => setPaused(!paused) },
      ...projects.map((project) => ({ group: "Project", label: `${project.name}: ${project.tagline}`, run: () => setProject(project.slug) })),
      { group: "Link", label: "GitHub", run: visit(profile.links.github) },
      { group: "Link", label: "LinkedIn", run: visit(profile.links.linkedin) },
      { group: "Link", label: "Codolio", run: visit(profile.links.codolio) },
      { group: "Link", label: "Instagram", run: visit(profile.links.instagram) },
      ...skillGroups
        .flatMap((group) => group.skills)
        .filter((skill) => skillUsage(skill) > 0)
        .map((skill) => ({
          group: "Filter",
          label: `Projects using ${skill}`,
          searchOnly: true,
          run: () => {
            setSkill(skill);
            router.push("/#projects");
          },
        })),
    ];
  }, [copyEmail, paused, router, setOverlay, setPaused, setProject, setSkill]);

  const needle = query.trim().toLowerCase();
  const results = commands.filter((command) => (needle ? `${command.group} ${command.label}`.toLowerCase().includes(needle) : !command.searchOnly));

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const choose = (command: Command | undefined) => {
    if (!command) return;
    setOverlay(null);
    // Let the palette unmount and hand back focus and scrolling first.
    setTimeout(command.run, 0);
  };

  const onKey = (event: KeyboardEvent) => {
    if (event.key === "Enter") {
      event.preventDefault();
      choose(results[index]);
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    if (results.length) setIndex((index + (event.key === "ArrowDown" ? 1 : -1) + results.length) % results.length);
  };

  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-label="Search and commands" className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]">
      <div aria-hidden="true" onClick={() => setOverlay(null)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="rise relative w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-panel shadow-2xl [animation-duration:0.2s]">
        <input
          data-autofocus
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={results.length ? `palette-${index}` : undefined}
          aria-label="Search sections, projects and skills"
          placeholder="Search sections, projects or skills"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIndex(0);
          }}
          onKeyDown={onKey}
          className="w-full border-b border-line bg-transparent px-5 py-4 text-base outline-none placeholder:text-muted"
        />
        <ul ref={list} id="palette-list" role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto overscroll-contain p-2">
          {results.map((command, position) => (
            <li
              key={command.group + command.label}
              id={`palette-${position}`}
              role="option"
              aria-selected={position === index}
              onPointerMove={() => setIndex(position)}
              onClick={() => choose(command)}
              className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-sm ${position === index ? "bg-accent-soft text-accent" : ""}`}
            >
              <span>{command.label}</span>
              <span className="shrink-0 text-xs text-muted">{command.group}</span>
            </li>
          ))}
          {!results.length && <li className="px-3 py-6 text-center text-sm text-muted">Nothing matches “{query}”.</li>}
        </ul>
      </div>
    </div>
  );
}

interface Line {
  command?: string;
  output: string;
}

function Terminal() {
  const { setOverlay, setProject } = useApp();
  const router = useRouter();
  const ref = useModal<HTMLDivElement>(() => setOverlay(null));
  const input = useRef<HTMLInputElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState("");
  const [cursor, setCursor] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const [lines, setLines] = useState<Line[]>([{ output: "Type help and press Enter to see the commands." }]);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [lines]);

  const submit = async (raw: string) => {
    const command = raw.trim();
    setValue("");
    if (!command) return;
    const next = [...history, command];
    setHistory(next);
    setCursor(next.length);
    const { output, action } = await runCommand(command);
    if (action?.type === "clear") return setLines([]);
    if (action?.type === "exit") return setOverlay(null);
    setLines((current) => [...current, { command, output }]);
    if (action?.type === "personal") {
      setOverlay(null);
      router.push("/personal");
    }
    if (action?.type === "open") {
      setOverlay(null);
      setTimeout(() => setProject(action.slug), 0);
    }
  };

  const onKey = (event: KeyboardEvent) => {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = Math.min(Math.max(cursor + (event.key === "ArrowUp" ? -1 : 1), 0), history.length);
      setCursor(next);
      setValue(history[next] ?? "");
    }
    if (event.key === "Tab" && !event.shiftKey && value) {
      const match = commandNames.find((name) => name.startsWith(value.toLowerCase()) && name !== value);
      if (match) {
        event.preventDefault();
        event.stopPropagation();
        setValue(match);
      }
    }
  };

  const prompt = <span className="text-accent">visitor@abhishek:~$ </span>;

  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-label="Terminal" className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-8">
      <div aria-hidden="true" onClick={() => setOverlay(null)} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div className="rise relative flex h-full max-h-[38rem] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#07080b] font-mono text-[0.8rem] text-slate-200 [animation-duration:0.2s] sm:text-sm">
        <header className="flex items-center justify-between border-b border-white/10 py-1.5 pl-4 pr-2">
          <span className="flex items-center gap-2 text-slate-400">
            <SquareTerminal size={16} aria-hidden="true" /> CLI mode
          </span>
          <button type="button" onClick={() => setOverlay(null)} aria-label="Close terminal" className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white">
            <X size={17} aria-hidden="true" />
          </button>
        </header>
        <div ref={screen} role="log" onClick={() => !window.getSelection()?.toString() && input.current?.focus()} className="flex-1 overflow-y-auto overscroll-contain p-4 leading-relaxed">
          {lines.map((line, index) => (
            <div key={index} className="mb-4">
              {line.command && (
                <p>
                  {prompt}
                  {line.command}
                </p>
              )}
              <pre className="whitespace-pre-wrap font-mono text-slate-300 [overflow-wrap:anywhere]">{line.output}</pre>
            </div>
          ))}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void submit(value);
            }}
            className="flex"
          >
            <label htmlFor="terminal-input" className="shrink-0 whitespace-pre">{prompt}</label>
            <input
              id="terminal-input"
              ref={input}
              data-autofocus
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={onKey}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-label="Command"
              className="min-w-0 flex-1 bg-transparent text-white caret-[#22d3ee] outline-none"
            />
          </form>
        </div>
        <div className="flex gap-2 overflow-x-auto border-t border-white/10 p-3">
          {["help", "whoami", "ls projects", "cat stack", "achievements", "contact"].map((command) => (
            <button key={command} type="button" onClick={() => submit(command)} className="shrink-0 rounded-md border border-white/20 px-2.5 py-1.5 text-xs hover:border-[#22d3ee] hover:text-[#22d3ee]">
              {command}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
