import { profile } from "@/data/portfolio";

export interface GitHubRepo {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  pushedAt: string;
}

export interface GitHubStats {
  source: "live" | "snapshot";
  fetchedAt: string;
  publicRepos: number;
  followers: number;
  stars: number;
  languages: { name: string; repos: number }[];
  latest: GitHubRepo[];
}

/** Used when GitHub is unreachable or rate-limited. */
const SNAPSHOT: GitHubStats = {
  source: "snapshot",
  fetchedAt: "2026-12-24T00:00:00Z",
  publicRepos: 12,
  followers: 5,
  stars: 11,
  languages: [
    { name: "Python", repos: 5 },
    { name: "Jupyter Notebook", repos: 2 },
    { name: "TypeScript", repos: 1 },
  ],
  latest: [
    { name: "CodeJudge", url: "https://github.com/theabhishekkk/CodeJudge", description: null, language: "Python", stars: 1, pushedAt: "2026-12-24T09:28:17Z" },
    { name: "SENTINAL-AI-HACKATHON-PROJECT", url: "https://github.com/theabhishekkk/SENTINAL-AI-HACKATHON-PROJECT", description: null, language: "Python", stars: 0, pushedAt: "2026-12-24T06:25:59Z" },
    { name: "sih-anomaly-detection", url: "https://github.com/theabhishekkk/sih-anomaly-detection", description: null, language: "Python", stars: 2, pushedAt: "2026-10-05T17:48:04Z" },
  ],
};

interface ApiRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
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

    return {
      source: "live",
      fetchedAt: new Date().toISOString(),
      publicRepos: user.public_repos,
      followers: user.followers,
      stars: own.reduce((sum, repo) => sum + repo.stargazers_count, 0),
      languages: [...counts].map(([name, count]) => ({ name, repos: count })).sort((a, b) => b.repos - a.repos).slice(0, 4),
      latest: own
        .filter((repo) => repo.name !== profile.githubUser)
        .slice(0, 3)
        .map((repo) => ({
          name: repo.name,
          url: repo.html_url,
          description: repo.description,
          language: repo.language,
          stars: repo.stargazers_count,
          pushedAt: repo.pushed_at,
        })),
    };
  } catch {
    return SNAPSHOT;
  }
}
