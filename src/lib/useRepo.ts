import { useApp } from "@/components/AppProvider";
import type { SyncedRepo } from "@/lib/synced";

/** The synced GitHub facts for a project, or undefined when GitHub couldn't be reached. */
export function useRepo(url: string | undefined): SyncedRepo | undefined {
  const { synced } = useApp();
  return synced.repos.find((repo) => repo.url.toLowerCase() === url?.toLowerCase());
}
