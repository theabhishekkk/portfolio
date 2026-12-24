"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import type { Synced } from "@/lib/synced";

export type Overlay = "palette" | "terminal" | null;

interface AppState {
  synced: Synced;
  skill: string | null;
  setSkill: (skill: string | null) => void;
  project: string | null;
  setProject: (slug: string | null) => void;
  overlay: Overlay;
  setOverlay: (overlay: Overlay) => void;
  /** True when the visitor has stopped the looping animations. */
  paused: boolean;
  setPaused: (paused: boolean) => void;
  toast: string | null;
  notify: (message: string) => void;
  copyEmail: () => Promise<void>;
}

const AppContext = createContext<AppState | null>(null);

export function useApp(): AppState {
  const value = useContext(AppContext);
  if (!value) throw new Error("useApp must be used inside AppProvider");
  return value;
}

export function AppProvider({ synced, children }: { synced: Synced; children: React.ReactNode }) {
  const [skill, setSkill] = useState<string | null>(null);
  const [project, setProject] = useState<string | null>(null);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [paused, setPaused] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const notify = useCallback((message: string) => {
    clearTimeout(timer.current);
    setToast(message);
    timer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      notify("Email copied");
    } catch {
      notify(profile.email);
    }
  }, [notify]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOverlay((current) => (current === "palette" ? null : "palette"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(
    () => ({ synced, skill, setSkill, project, setProject, overlay, setOverlay, paused, setPaused, toast, notify, copyEmail }),
    [synced, skill, project, overlay, paused, toast, notify, copyEmail],
  );

  return (
    <AppContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </AppContext.Provider>
  );
}
