"use client";

import { Fragment, useState } from "react";
import type { ArchitectureStage } from "@/data/portfolio";

/** Top-to-bottom system diagram. Selecting a part explains what it does. */
export function ArchitectureFlow({ stages }: { stages: ArchitectureStage[] }) {
  const [active, setActive] = useState(stages[0]?.nodes[0]?.id);
  const selected = stages.flatMap((stage) => stage.nodes).find((node) => node.id === active);

  return (
    <div className="grid gap-4 sm:grid-cols-[1.25fr_1fr]">
      <div className="rounded-xl border border-line bg-bg p-4">
        {stages.map((stage, index) => (
          <Fragment key={stage.nodes[0]?.id}>
            {index > 0 && <div aria-hidden="true" className="flow-line" />}
            <div className="flex gap-2">
              {stage.nodes.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={active === node.id}
                  onClick={() => setActive(node.id)}
                  className={`min-h-11 min-w-0 flex-1 rounded-lg border px-2 py-2 font-mono text-xs leading-snug transition-colors ${
                    active === node.id ? "border-accent bg-accent-soft text-accent" : "border-line-strong bg-panel hover:border-accent"
                  }`}
                >
                  {node.label}
                </button>
              ))}
            </div>
          </Fragment>
        ))}
      </div>
      {selected && (
        <div aria-live="polite" className="sticky bottom-0 self-start rounded-xl border border-line-strong bg-raised p-4 sm:top-4">
          <p className="font-display font-medium">{selected.label}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{selected.detail}</p>
        </div>
      )}
    </div>
  );
}
