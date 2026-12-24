import { profile } from "@/data/portfolio";

export interface GitHubRepo {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  pushedAt: string;
  /** The live site set on the repo, if it has a safe https address. */
  homepage?: string;
}

export interface GitHubStats {
  source: "live" | "snapshot";
  fetchedAt: string;
  publicRepos: number;
  followers: number;
  stars: number;
  languages: { name: string; repos: number }[];
  latest: GitHubRepo[];
  /** Every public repo of ours, newest push first. Empty for the saved copy. */
  repos: GitHubRepo[];
}

/** Used when GitHub is unreachable or rate-limited. */
const SNAPSHOT: GitHubStats = {
  source: "snapshot",
  fetchedAt: "2026-12-24T00:00:00Z",
  publicRepos: 13,
  followers: 5,
  stars: 13,
  languages: [
    { name: "Python", repos: 6 },
    { name: "Jupyter Notebook", repos: 2 },
    { name: "TypeScript", repos: 2 },
  ],
  latest: [
    { name: "CodeJudge", url: "https://github.com/theabhishekkk/CodeJudge", description: null, language: "Python", stars: 1, pushedAt: "2026-12-24T09:28:17Z" },
    { name: "SENTINAL-AI-HACKATHON-PROJECT", url: "https://github.com/theabhishekkk/SENTINAL-AI-HACKATHON-PROJECT", description: null, language: "Python", stars: 1, pushedAt: "2026-12-24T06:25:59Z" },
    { name: "sih-anomaly-detection", url: "https://github.com/theabhishekkk/sih-anomaly-detection", description: null, language: "Python", stars: 2, pushedAt: "2026-12-24T14:43:14Z" },
  ],
  repos: [],
};

interface ApiRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  homepage: string | null;
  fork: boolean;
}

async function api<T>(path: string): Promise<T> {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const response = await fetch(`https://api.github.com${path}`, {
    headers,
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error(`GitHub responded ${response.status}`);
  return (await response.json()) as T;
}

export async function getGitHubStats(): Promise<GitHubStats> {
  try {
    const [user, repos] = await Promise.all([
      api<{ public_repos: number; followers: number }>(`/users/${profile.githubUser}`),
      api<ApiRepo[]>(`/users/${profile.githubUser}/repos?per_page=100&sort=pushed`),
    ]);
    const own = repos.filter((repo) => !repo.fork);
    const counts = new Map<string, number>();
    for (const { language } of own) if (language) counts.set(language, (counts.get(language) ?? 0) + 1);

    const visible = own
      .filter((repo) => ![profile.githubUser, "portfolio"].includes(repo.name))
      .map((repo) => ({
        name: repo.name,
        url: repo.html_url,
        description: repo.description,
        language: repo.language,
        stars: repo.stargazers_count,
        pushedAt: repo.pushed_at,
        homepage: repo.homepage?.startsWith("https://") ? repo.homepage : undefined,
      }));

    return {
      source: "live",
      fetchedAt: new Date().toISOString(),
      publicRepos: user.public_repos,
      followers: user.followers,
      stars: own.reduce((sum, repo) => sum + repo.stargazers_count, 0),
      languages: [...counts].map(([name, count]) => ({ name, repos: count })).sort((a, b) => b.repos - a.repos).slice(0, 4),
      latest: visible.slice(0, 3),
      repos: visible,
    };
  } catch {
    return SNAPSHOT;
  }
}

export interface Contributions {
  total: number;
  /** Activity level from 0 to 4 for each day, oldest first, starting on a Sunday. */
  levels: number[];
}

/** Reads the public contribution calendar. Returns null if GitHub is down or changes the page. */
export async function getContributions(): Promise<Contributions | null> {
  try {
    const response = await fetch(`https://github.com/users/${profile.githubUser}/contributions`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) return null;
    const html = await response.text();
    const total = /([\d,]+)\s+contributions?\s+in the last year/.exec(html)?.[1];
    const days = [...html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"/g)].map((match) => ({ date: match[1] ?? "", level: Number(match[2]) }));
    if (!total || days.length < 300) return null;
    days.sort((a, b) => a.date.localeCompare(b.date));
    return { total: Number(total.replace(/,/g, "")), levels: days.map((day) => day.level) };
  } catch {
    return null;
  }
}
