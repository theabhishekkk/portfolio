import { projects, secondaryProjects } from "@/data/portfolio";
import { getCodingStats } from "@/lib/coding";
import { getGitHubStats } from "@/lib/github";

export interface SyncedRepo {
  name: string;
  url: string;
  description: string | null;
  live?: string;
  /** Formatted on the server, so the browser can't disagree about the date. */
  updated: string;
}

/** Synced facts that client components need on every page. */
export interface Synced {
  solved: number;
  repos: SyncedRepo[];
  /** Repos with a description that no project card covers yet. */
  extra: SyncedRepo[];
}

const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

const sameRepo = (a: string | undefined, b: string) => a?.toLowerCase() === b.toLowerCase();

export async function getSynced(): Promise<Synced> {
  const [coding, github] = await Promise.all([getCodingStats(), getGitHubStats()]);
  const repos = github.repos.map(({ name, url, description, homepage, pushedAt }) => ({ name, url, description, live: homepage, updated: day.format(new Date(pushedAt)) }));
  const covered = [...projects, ...secondaryProjects].map((project) => project.github);
  return {
    solved: coding.solved,
    repos,
    extra: repos.filter((repo) => repo.description && !covered.some((url) => sameRepo(url, repo.url))),
  };
}
