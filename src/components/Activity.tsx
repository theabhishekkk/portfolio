"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { CodingStats } from "@/lib/coding";

const SHADES = ["var(--raised)", "#0e4f5c", "#13808f", "#1bb0c6", "#67e8f9"];

/** A year of GitHub activity. Weeks light up from left to right. */
export function ActivityMap({ levels }: { levels: number[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  return (
    <div ref={ref} className="mt-5 flex min-w-0 flex-1 flex-col justify-center">
      {/* Aligned to the right, so small screens keep the most recent weeks. */}
      <div className="flex justify-end overflow-hidden">
        <div role="img" aria-label="Calendar of daily GitHub activity, most recent week last" className="grid shrink-0 grid-flow-col grid-rows-7 gap-[3px] lg:w-full lg:auto-cols-fr">
          {levels.map((level, index) => (
            <span
              key={index}
              className={`h-[10px] w-[10px] rounded-[2px] lg:aspect-square lg:h-auto lg:w-full ${seen ? "activity-cell" : ""}`}
              style={{ background: SHADES[level], animationDelay: `${Math.floor(index / 7) * 22 + (index % 7) * 14}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function TopicBars({ stats }: { stats: CodingStats }) {
  const most = stats.topics[0]?.solved ?? 1;
  return (
    <>
      <ul className="mt-4 space-y-2.5">
        {stats.topics.map((topic, index) => (
          <li key={topic.name} className="text-sm">
            <span className="flex justify-between">
              {topic.name} <span className="font-mono text-xs text-muted">{topic.solved}</span>
            </span>
            <span aria-hidden="true" className="mt-1 block h-1.5 overflow-hidden rounded-full bg-raised">
              <motion.span
                className="block h-full origin-left rounded-full bg-accent"
                style={{ width: `${(topic.solved / most) * 100}%` }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              />
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">
        {stats.activeDays} active days, longest streak {stats.longestStreak} days
      </p>
    </>
  );
}
