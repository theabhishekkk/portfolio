"use client";

import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import type { ArchitectureStage } from "@/data/portfolio";

/** Top-to-bottom system diagram. Select a part to read about it, or play the whole flow. */
export function ArchitectureFlow({ stages }: { stages: ArchitectureStage[] }) {
  const nodes = stages.flatMap((stage) => stage.nodes);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const selected = nodes[index];
  const last = nodes.length - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => (index >= last ? setPlaying(false) : setIndex(index + 1)), 2200);
    return () => clearTimeout(timer);
  }, [playing, index, last]);

  const toggle = () => {
    if (!playing && index >= last) setIndex(0);
    setPlaying(!playing);
  };

  return (
    <>
      <button type="button" onClick={toggle} className="btn mb-4">
        {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
        {playing ? "Pause" : "Play the flow"}
      </button>
      <div className="grid gap-4 sm:grid-cols-[1.25fr_1fr]">
        <div className="rounded-xl border border-line bg-bg p-4">
          {stages.map((stage, position) => (
            <Fragment key={stage.nodes[0]?.id}>
              {position > 0 && <div aria-hidden="true" className="flow-line" />}
              <motion.div className="flex gap-2" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + position * 0.09 }}>
                {stage.nodes.map((node) => {
                  const active = node.id === selected?.id;
                  const passed = playing && nodes.findIndex((item) => item.id === node.id) < index;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setPlaying(false);
                        setIndex(nodes.findIndex((item) => item.id === node.id));
                      }}
                      className={`relative min-h-11 min-w-0 flex-1 rounded-lg border px-2 py-2 font-mono text-xs leading-snug transition-colors ${
                        active ? "border-accent text-accent" : passed ? "border-accent/50 bg-panel" : "border-line-strong bg-panel hover:border-accent"
                      }`}
                    >
                      {active && <motion.span layoutId="flow-active" className="absolute inset-0 rounded-lg bg-accent-soft" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                      <span className="relative">{node.label}</span>
                    </button>
                  );
                })}
              </motion.div>
            </Fragment>
          ))}
        </div>
        {selected && (
          <div aria-live="polite" className="sticky bottom-0 self-start rounded-xl border border-line-strong bg-raised p-4 sm:top-4">
            <motion.div key={selected.id} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}>
              <p className="font-display font-medium">{selected.label}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{selected.detail}</p>
            </motion.div>
          </div>
        )}
      </div>
    </>
  );
}
