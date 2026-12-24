import { achievements, education, experience, profile, projects, research, secondaryProjects, skillGroups } from "@/data/portfolio";
import type { GitHubStats } from "@/lib/github";

export type TerminalAction = { type: "clear" | "exit" | "personal" } | { type: "open"; slug: string };
export interface TerminalResult {
  output: string;
  action?: TerminalAction;
}

const HELP: [string, string][] = [
  ["whoami", "who this is"],
  ["ls projects", "list projects"],
  ["open <project>", "open a project, e.g. open codejudge"],
  ["cat stack", "technical skills"],
  ["experience", "internships"],
  ["education", "degrees"],
  ["achievements", "wins and events"],
  ["research", "current major project"],
  ["github", "live GitHub numbers"],
  ["contact", "email and links"],
  ["personal", "go to the personal side"],
  ["clear / exit", "clear the screen or leave"],
];

const table = (rows: [string, string][], width = 20) => rows.map(([a, b]) => `${a.padEnd(width)}${b}`).join("\n");

export const commandNames = ["help", "whoami", "ls projects", "cat stack", "experience", "education", "achievements", "research", "github", "contact", "personal", "clear", "exit"];

export async function runCommand(input: string): Promise<TerminalResult> {
  const command = input.trim().toLowerCase().replace(/\s+/g, " ");

  if (command.startsWith("open ")) {
    const target = command.slice(5);
    const project = projects.find((item) => item.slug.startsWith(target) || item.name.toLowerCase().startsWith(target));
    return project
      ? { output: `Opening ${project.name}…`, action: { type: "open", slug: project.slug } }
      : { output: `open: no project called "${target}". Try: ls projects` };
  }

  switch (command) {
    case "help":
      return { output: table(HELP) };
    case "whoami":
      return { output: `${profile.name}\n${profile.headline}\n${profile.location}\n\nOpen to: ${profile.roles.join(", ")}\nLocations: ${profile.preferredLocations.join(", ")}` };
    case "ls":
    case "ls projects":
    case "projects":
      return {
        output: `${table(projects.map((item) => [item.slug, item.tagline]), 24)}\n\nAlso:\n${secondaryProjects.map((item) => `  ${item.name}`).join("\n")}`,
      };
    case "cat stack":
    case "stack":
      return { output: skillGroups.map((group) => `${group.name}\n  ${group.skills.join(", ")}`).join("\n\n") };
    case "experience":
      return { output: experience.map((item) => `${item.role}\n  ${item.organisation}, ${item.period}`).join("\n\n") };
    case "education":
      return { output: education.map((item) => `${item.degree}\n  ${item.school}\n  ${item.period}, ${item.score}`).join("\n\n") };
    case "achievements":
      return { output: achievements.map((item) => `* ${item.title}\n  ${item.issuer}`).join("\n") };
    case "research":
      return { output: `${research.title}\n${research.context}\n${research.period}\n\n${research.summary}` };
    case "contact":
      return {
        output: table([["email", profile.email], ["linkedin", profile.links.linkedin], ["github", profile.links.github], ["codolio", profile.links.codolio], ["instagram", profile.links.instagram]], 12),
      };
    case "github":
      try {
        const response = await fetch("/api/github");
        if (!response.ok) throw new Error();
        const stats = (await response.json()) as GitHubStats;
        return {
          output: `${stats.publicRepos} public repos, ${stats.stars} stars, ${stats.followers} followers${stats.source === "snapshot" ? " (saved copy)" : ""}\n\nLatest pushes:\n${stats.latest.map((repo) => `  ${repo.pushedAt.slice(0, 10)}  ${repo.name}`).join("\n")}`,
        };
      } catch {
        return { output: `github: couldn't load right now. See ${profile.links.github}` };
      }
    case "personal":
      return { output: "Switching to the personal side…", action: { type: "personal" } };
    case "clear":
      return { output: "", action: { type: "clear" } };
    case "exit":
      return { output: "", action: { type: "exit" } };
    default:
      return { output: `${command.split(" ")[0]}: command not found. Type help to see what works.` };
  }
}
