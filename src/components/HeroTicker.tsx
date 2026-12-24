"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { useApp } from "@/components/AppProvider";
import { profile } from "@/data/portfolio";

export function HeroTicker() {
  const { paused } = useApp();
  const still = useReducedMotion();
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (paused || still) return;
    const timer = setInterval(() => setIndex((current) => (current + 1) % profile.building.length), 2600);
    return () => clearInterval(timer);
  }, [paused, still]);

  return (
    <p className="mt-4 text-lg">
      <span className="sr-only">I build {profile.building.join(", ")}.</span>
      <span aria-hidden="true" className="flex flex-wrap items-baseline gap-x-2">
        I build
        <span className="relative inline-flex h-[1.6em] items-center overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={index}
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              exit={{ y: "-110%" }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              className="whitespace-nowrap font-medium text-accent"
            >
              {profile.building[index]}
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
    </p>
  );
}

export function MotionToggle({ className = "" }: { className?: string }) {
  const { paused, setPaused } = useApp();
  const Icon = paused ? Play : Pause;
  return (
    <button type="button" onClick={() => setPaused(!paused)} className={`flex min-h-9 items-center gap-2 text-sm text-muted hover:text-ink motion-reduce:hidden ${className}`}>
      <Icon size={14} aria-hidden="true" /> {paused ? "Play animations" : "Pause animations"}
    </button>
  );
}
