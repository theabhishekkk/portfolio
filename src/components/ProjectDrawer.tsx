"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import Image from "next/image";
import { useApp } from "@/components/AppProvider";
import { ArchitectureFlow } from "@/components/ArchitectureFlow";
import { ProjectScene } from "@/components/ProjectScene";
import { GitHubIcon } from "@/components/ui";
import { projects, type Project } from "@/data/portfolio";
import { useRepo } from "@/lib/useRepo";
import { useModal } from "@/lib/useModal";

export function ProjectDrawer() {
  const { project: slug, setProject } = useApp();
  const project = projects.find((item) => item.slug === slug);
  return <AnimatePresence>{project && <Panel key={project.slug} project={project} onClose={() => setProject(null)} />}</AnimatePresence>;
}

function Panel({ project, onClose }: { project: Project; onClose: () => void }) {
  const live = useRepo(project.github)?.live ?? project.live;
  const ref = useModal<HTMLDivElement>(onClose);
  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="project-title" className="fixed inset-0 z-[60] flex justify-end">
      <motion.div aria-hidden="true" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 34 }}
        className="relative flex h-full w-full max-w-2xl flex-col border-l border-line-strong bg-panel"
      >
        <header className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-7">
          <div>
            <h2 id="project-title" className="text-2xl font-semibold">{project.name}</h2>
            <p className="mt-0.5 text-sm text-muted">
              {project.tagline}, {project.period}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line-strong hover:bg-raised">
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 space-y-9 overflow-y-auto overscroll-contain px-5 py-7 sm:px-7">
          <ProjectScene slug={project.slug} />
          <section>
            <h3 className="text-lg font-semibold">The problem</h3>
            <p className="mt-2 leading-relaxed text-muted">{project.problem}</p>
            {project.context && <p className="mt-3 text-sm text-indigo">{project.context}</p>}
          </section>

          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-flow-col sm:auto-cols-fr">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col-reverse justify-end bg-panel p-4">
                <dt className="mt-1 text-sm leading-snug text-muted">{metric.label}</dt>
                <dd className="font-mono text-xl text-accent">{metric.value}</dd>
              </div>
            ))}
          </dl>

          <section>
            <h3 className="mb-1 text-lg font-semibold">Architecture</h3>
            <p className="mb-4 text-sm text-muted">Select a part to see what it does.</p>
            <ArchitectureFlow stages={project.architecture} />
          </section>

          <section>
            <h3 className="text-lg font-semibold">What was built</h3>
            <ul className="mt-3 list-disc space-y-2.5 pl-5 leading-relaxed text-muted marker:text-accent">
              {project.built.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>

          {project.image && <Image src={project.image.src} alt={project.image.alt} sizes="(min-width: 672px) 620px, 100vw" className="w-full rounded-xl border border-line" />}

          <section>
            <h3 className="mb-3 text-lg font-semibold">Tech stack</h3>
            <ul className="flex flex-wrap gap-1.5">
              {project.stack.map((item) => (
                <li key={item} className="tag">{item}</li>
              ))}
            </ul>
          </section>
        </div>

        {(project.github || live) && (
          <footer className="flex flex-wrap items-center gap-3 border-t border-line px-5 py-4 sm:px-7">
            {live && (
              <a href={live} target="_blank" rel="noreferrer" className="btn btn-primary">
                <ExternalLink size={16} aria-hidden="true" /> Live demo
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="btn">
                <GitHubIcon size={16} /> Source code
              </a>
            )}
            {project.liveNote && <p className="text-sm text-muted">{project.liveNote}</p>}
          </footer>
        )}
      </motion.div>
    </div>
  );
}
