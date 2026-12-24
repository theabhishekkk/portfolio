"use client";

import { AnimatePresence, LayoutGroup, motion, useInView } from "framer-motion";
import { Box } from "lucide-react";
import { useEffect, useReducer, useRef } from "react";
import { useApp } from "@/components/AppProvider";
import { SectionTitle } from "@/components/motion";

/* A small model of CodeJudge's flow. It runs in the browser and executes no code. */

const KINDS = {
  AC: { button: "Correct code", ticks: 5, name: "Accepted", why: "Every test matched.", color: "#34d399" },
  WA: { button: "Wrong output", ticks: 5, name: "Wrong Answer", why: "Output didn't match.", color: "#fbbf24" },
  TLE: { button: "Infinite loop", ticks: 12, name: "Time Limit Exceeded", why: "Stopped at the time limit.", color: "#fb923c" },
  MLE: { button: "Memory hog", ticks: 7, name: "Memory Limit Exceeded", why: "Stopped at the memory limit.", color: "#c4b5fd" },
  RE: { button: "Crash", ticks: 3, name: "Runtime Error", why: "The program crashed.", color: "#fb7185" },
} as const;

type Kind = keyof typeof KINDS;
const kinds = Object.keys(KINDS) as Kind[];
const SLOTS = 3;
const MAX_ACTIVE = 12;

interface Job {
  id: number;
  kind: Kind;
  stage: "api" | "queue" | "run" | "done";
  slot: number;
  ticks: number;
}
interface State {
  next: number;
  jobs: Job[];
}
type Action = { type: "submit"; kinds: Kind[] } | { type: "tick" };

function reducer(state: State, action: Action): State {
  if (action.type === "submit") {
    const room = MAX_ACTIVE - state.jobs.filter((job) => job.stage !== "done").length;
    const added = action.kinds.slice(0, Math.max(0, room)).map((kind, index): Job => ({ id: state.next + index, kind, stage: "api", slot: -1, ticks: 0 }));
    return { next: state.next + added.length, jobs: [...state.jobs, ...added] };
  }

  const busy = new Set(state.jobs.filter((job) => job.stage === "run").map((job) => job.slot));
  let accepted = false;
  const jobs = state.jobs.map((job): Job => {
    if (job.stage === "run") return job.ticks >= KINDS[job.kind].ticks ? { ...job, stage: "done" } : { ...job, ticks: job.ticks + 1 };
    if (job.stage === "queue") {
      const slot = [...Array(SLOTS).keys()].find((index) => !busy.has(index));
      if (slot === undefined) return job;
      busy.add(slot);
      return { ...job, stage: "run", slot, ticks: 0 };
    }
    if (job.stage === "api" && !accepted) {
      accepted = true;
      return job.ticks ? { ...job, stage: "queue" } : { ...job, ticks: 1 };
    }
    return job;
  });
  const done = jobs.filter((job) => job.stage === "done");
  const stale = new Set(done.slice(0, Math.max(0, done.length - 5)).map((job) => job.id));
  return { ...state, jobs: jobs.filter((job) => !stale.has(job.id)) };
}

function Chip({ job }: { job: Job }) {
  return (
    <motion.span
      layoutId={`job-${job.id}`}
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className="inline-flex h-8 min-w-11 items-center justify-center rounded-md border border-accent bg-[#0a2a31] px-2 font-mono text-xs text-accent"
    >
      #{job.id}
    </motion.span>
  );
}

export function JudgeDemo() {
  const { setProject } = useApp();
  const [state, dispatch] = useReducer(reducer, { next: 1, jobs: [] });
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const active = state.jobs.some((job) => job.stage !== "done");

  useEffect(() => {
    if (seen) dispatch({ type: "submit", kinds: ["AC", "TLE"] });
  }, [seen]);

  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => dispatch({ type: "tick" }), 260);
    return () => clearInterval(timer);
  }, [active]);

  const at = (stage: Job["stage"]) => state.jobs.filter((job) => job.stage === stage);
  const column = "rounded-xl border border-line bg-bg p-4";
  const label = "mb-3 text-sm font-medium";

  return (
    <section id="demo" className="section border-t border-line">
      <div className="shell" ref={ref}>
        <SectionTitle>Try to break the judge</SectionTitle>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">
          This is a simulation of how CodeJudge grades code. Send it something nasty: each submission waits in the queue, runs in its own sandbox and gets a verdict.
        </p>

        <div className="mt-7 flex flex-wrap gap-2">
          {kinds.map((kind) => (
            <motion.button key={kind} type="button" whileTap={{ scale: 0.93 }} onClick={() => dispatch({ type: "submit", kinds: [kind] })} className="btn">
              <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: KINDS[kind].color }} />
              {KINDS[kind].button}
            </motion.button>
          ))}
          <motion.button type="button" whileTap={{ scale: 0.93 }} onClick={() => dispatch({ type: "submit", kinds: [...kinds, "AC"] })} className="btn btn-primary">
            Send 6 at once
          </motion.button>
        </div>

        <LayoutGroup>
          <div className="card mt-6 grid gap-3 p-3 sm:p-4 lg:grid-cols-[0.8fr_1fr_1.5fr_1.5fr]">
            <div className={column}>
              <h3 className={label}>FastAPI</h3>
              <div className="flex min-h-9 flex-wrap gap-2 lg:min-h-48 lg:content-start">
                {at("api").map((job) => <Chip key={job.id} job={job} />)}
              </div>
            </div>
            <div className={column}>
              <h3 className={label}>RabbitMQ queue</h3>
              <div className="flex min-h-9 flex-wrap gap-2 lg:min-h-48 lg:content-start">
                {at("queue").map((job) => <Chip key={job.id} job={job} />)}
              </div>
            </div>
            <div className={column}>
              <h3 className={label}>Docker sandboxes</h3>
              <div className="grid gap-2">
                {[...Array(SLOTS).keys()].map((slot) => {
                  const job = state.jobs.find((item) => item.stage === "run" && item.slot === slot);
                  return (
                    <div key={slot} className={`relative flex h-14 items-center justify-between overflow-hidden rounded-lg border px-3 transition-colors ${job ? "border-accent" : "border-dashed border-line-strong"}`}>
                      {job ? <Chip job={job} /> : <span className="text-sm text-muted">Empty</span>}
                      <Box size={18} aria-hidden="true" className={job ? "judge-box text-accent" : "text-muted"} />
                      {job && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[3px] origin-left transition-transform duration-300 ease-linear"
                          style={{ background: KINDS[job.kind].color, transform: `scaleX(${job.ticks / KINDS[job.kind].ticks})` }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className={column}>
              <h3 className={label}>Verdicts</h3>
              <ul aria-live="polite" className="min-h-48 space-y-1">
                <AnimatePresence initial={false} mode="popLayout">
                  {at("done").reverse().map((job) => (
                    <motion.li key={job.id} layout initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex items-baseline gap-3 py-1 text-sm">
                      <span className="w-8 shrink-0 font-mono text-xs text-muted">#{job.id}</span>
                      <span>
                        <span className="font-medium" style={{ color: KINDS[job.kind].color }}>{KINDS[job.kind].name}</span>{" "}
                        <span className="text-muted">{KINDS[job.kind].why}</span>
                      </span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>
          </div>
        </LayoutGroup>
        <button type="button" onClick={() => setProject("codejudge")} className="mt-5 min-h-9 text-sm font-medium text-accent hover:underline">
          See how the real one is built
        </button>
      </div>
    </section>
  );
}
