import { codingSnapshot } from "@/data/portfolio";

export interface CodingStats {
  source: "live" | "snapshot";
  /** When Codolio last read the coding platforms, or when the saved copy was taken. */
  syncedAt: string;
  solved: number;
  activeDays: number;
  longestStreak: number;
  topics: { name: string; solved: number }[];
}

interface Platform {
  totalQuestionStats?: { totalQuestionCounts?: number | null } | null;
  topicAnalysisStats?: { topicWiseDistribution?: Record<string, number> | null } | null;
  dailyActivityStatsResponse?: { submissionCalendar?: Record<string, number> | null } | null;
}

const TOPIC_NAMES: Record<string, string> = { "HashMap and Set": "Hash maps and sets", "Two Pointers": "Two pointers", python: "Python" };
const DAY = 86_400;

async function api<T>(path: string): Promise<T> {
  const response = await fetch(`https://api.codolio.com${path}?userKey=${codingSnapshot.user}`, {
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error(`Codolio responded ${response.status}`);
  return ((await response.json()) as { data: T }).data;
}

function longestRun(days: number[]): number {
  let best = 0;
  let run = 0;
  days.forEach((day, index) => {
    run = index > 0 && day === days[index - 1]! + 1 ? run + 1 : 1;
    best = Math.max(best, run);
  });
  return best;
}

/**
 * Reads the public Codolio profile and adds up its platforms, as the profile page does.
 * Codolio doesn't document this API, so anything unexpected falls back to the saved copy.
 */
export async function getCodingStats(): Promise<CodingStats> {
  try {
    const [profile, state] = await Promise.all([
      api<{ platformProfiles: { platformProfiles: Platform[] } }>("/profile"),
      api<{ platformProfilesStateInfoList: { lastSuccessfulUpdateAt?: number | null }[] }>("/user/profiles/state"),
    ]);
    const topics = new Map<string, number>();
    const days = new Set<number>();
    let solved = 0;
    for (const platform of profile.platformProfiles.platformProfiles) {
      solved += platform.totalQuestionStats?.totalQuestionCounts ?? 0;
      for (const [name, count] of Object.entries(platform.topicAnalysisStats?.topicWiseDistribution ?? {})) topics.set(name, (topics.get(name) ?? 0) + count);
      for (const [time, count] of Object.entries(platform.dailyActivityStatsResponse?.submissionCalendar ?? {})) if (count > 0) days.add(Math.floor(Number(time) / DAY));
    }
    const updated = Math.max(...state.platformProfilesStateInfoList.map((item) => item.lastSuccessfulUpdateAt ?? 0));
    if (![solved, updated, topics.size, days.size].every((value) => Number.isFinite(value) && value > 0)) throw new Error("Unexpected Codolio data");

    return {
      source: "live",
      syncedAt: new Date(updated * 1000).toISOString(),
      solved,
      activeDays: days.size,
      longestStreak: longestRun([...days].sort((a, b) => a - b)),
      topics: [...topics]
        .map(([name, count]) => ({ name: TOPIC_NAMES[name] ?? name, solved: count }))
        .sort((a, b) => b.solved - a.solved)
        .slice(0, 6),
    };
  } catch {
    const { syncedAt, solved, activeDays, longestStreak, topics } = codingSnapshot;
    return { source: "snapshot", syncedAt, solved, activeDays, longestStreak, topics };
  }
}
