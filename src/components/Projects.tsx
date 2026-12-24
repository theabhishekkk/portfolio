"use client";

import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { useApp } from "@/components/AppProvider";
import { MotionToggle } from "@/components/HeroTicker";
import { SectionTitle, Tilt } from "@/components/motion";
import { ProjectScene } from "@/components/ProjectScene";
import { GitHubIcon, Reveal, trackSpotlight } from "@/components/ui";
import { useRepo } from "@/lib/useRepo";
import { projects, secondaryProjects, type Project, type SecondaryProject } from "@/data/portfolio";

function Stack({ items, active, limit = items.length }: { items: string[]; active: string | null; limit?: number }) {
  // Keep the filtered skill visible even when it falls past the limit.
  const shown = active && items.includes(active) ? [active, ...items.filter((item) => item !== active)] : items;
  return (
    <ul aria-label="Tech stack" className="flex flex-wrap gap-1.5">
      {shown.slice(0, limit).map((item) => (
        <li key={item} className={`tag ${item === active ? "tag-hit" : ""}`}>
          {item}
        </li>
      ))}
      {shown.length > limit && <li className="tag">+{shown.length - limit}</li>}
    </ul>
  );
}

/** On tall desktop screens the cards stack: each one pins, then shrinks a little as the next slides over it. */
function FlagshipCard({ project, index, total, progress }: { project: Project; index: number; total: number; progress: MotionValue<number> }) {
  const { skill, setProject } = useApp();
  const repo = useRepo(project.github);
  const live = repo?.live ?? project.live;
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.025]);
  return (
    <div className="stack-card" style={{ ["--stack" as string]: `${index * 12}px` }}>
      <motion.article
        style={{ scale }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        viewport={{ once: true, margin: "0px 0px -60px" }}
        transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
        onPointerMove={trackSpotlight}
        className="card spotlight group grid origin-top gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_1.15fr] lg:gap-10 lg:p-9"
      >
        <div className="flex flex-col">
          <p className="font-mono text-xs text-muted">{project.period}{repo && `, updated ${repo.updated}`}</p>
          <h3 className="mt-2 text-3xl font-semibold sm:text-4xl">
            <button type="button" onClick={() => setProject(project.slug)} className="text-left transition-colors after:absolute after:inset-0 after:z-[2] group-hover:text-accent">
              {project.name}
            </button>
          </h3>
          <p className="mt-2 text-sm text-indigo">{project.context ?? project.tagline}</p>
          <p className="mb-6 mt-4 text-lg leading-relaxed text-muted">{project.summary}</p>
          <div className="mt-auto space-y-6">
            <Stack items={project.stack} active={skill} limit={7} />
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
              <span className="flex min-h-9 items-center gap-1.5 text-accent">
                Architecture and results <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1.5" />
              </span>
              {live && (
                <a href={live} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`} className="relative z-[3] flex min-h-9 items-center gap-1.5 hover:text-accent">
                  <ExternalLink size={15} aria-hidden="true" /> Live
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} on GitHub`} className="relative z-[3] flex min-h-9 items-center gap-1.5 hover:text-accent">
                  <GitHubIcon size={15} /> Code
                </a>
              )}
            </div>
          </div>
        </div>
        <ProjectScene slug={project.slug} />
      </motion.article>
    </div>
  );
}

function DemoCard({ project }: { project: SecondaryProject }) {
  const { skill } = useApp();
  const repo = useRepo(project.github);
  const live = repo?.live ?? project.live;
  return (
    <Tilt className="h-full">
      <article onPointerMove={trackSpotlight} className="card spotlight group flex h-full flex-col overflow-hidden">
        {project.image && (
          <div className="aspect-[16/10] overflow-hidden border-b border-line bg-raised">
            <Image src={project.image} alt="" sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" placeholder="blur" className="demo-pan h-full w-full object-cover" />
          </div>
        )}
        {project.scene && (
          <div className="p-3 pb-0">
            <ProjectScene slug={project.scene} />
          </div>
        )}
        <div className="flex flex-1 flex-col p-5">
          <h4 className="font-display text-lg font-semibold leading-snug">{project.name}</h4>
          <p className="mb-4 mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
          <div className="mt-auto space-y-3">
            <Stack items={project.stack} active={skill} />
            {(live || project.github) && (
              <div className="flex flex-wrap gap-x-5 text-sm font-medium">
                {live && (
                  <a href={live} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`} className="flex min-h-9 items-center gap-1.5 text-accent hover:underline">
                    <ExternalLink size={15} aria-hidden="true" /> Open live
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} on GitHub`} className="flex min-h-9 items-center gap-1.5 text-muted hover:text-accent">
                    <GitHubIcon size={15} /> Code
                  </a>
                )}
                {repo && <span className="ml-auto flex items-center font-mono text-xs font-normal text-muted">{repo.updated}</span>}
              </div>
            )}
          </div>
        </div>
      </article>
    </Tilt>
  );
}

export function Projects() {
  const { skill, setSkill, synced } = useApp();
  const deck = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: deck, offset: ["start start", "end end"] });
  const matches = (stack: string[]) => !skill || stack.includes(skill);
  const main = projects.filter((project) => matches(project.stack));
  const more = secondaryProjects.filter((project) => matches(project.stack));
  const count = main.length + more.length;

  return (
    <section id="projects" className="section">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <SectionTitle>Projects</SectionTitle>
          <MotionToggle />
        </div>
        <div aria-live="polite">
          {skill && (
            <p className="mt-4 flex flex-wrap items-center gap-3 text-muted">
              {count ? `${count} project${count === 1 ? "" : "s"} using ${skill}` : `No projects use ${skill}. See the experience section below.`}
              <button type="button" onClick={() => setSkill(null)} className="flex min-h-9 items-center gap-1.5 rounded-lg border border-line-strong px-3 text-sm text-ink hover:border-accent">
                <X size={14} aria-hidden="true" /> Clear filter
              </button>
            </p>
          )}
        </div>

        <div ref={deck} className="relative mt-8 space-y-6">
          <AnimatePresence mode="popLayout">
            {main.map((project, index) => (
              <FlagshipCard key={project.slug} project={project} index={index} total={main.length} progress={scrollYProgress} />
            ))}
          </AnimatePresence>
        </div>

        {more.length > 0 && (
          <>
            <h3 className="mt-16 text-2xl font-semibold">More projects and live demos</h3>
            <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((project, index) => (
                <li key={project.name}>
                  <Reveal delay={(index % 3) * 0.08} className="h-full">
                    <DemoCard project={project} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </>
        )}

        {!skill && synced.extra.length > 0 && (
          <>
            <h3 className="mt-16 text-2xl font-semibold">More on GitHub</h3>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {synced.extra.map((repo) => (
                <li key={repo.url} className="grid gap-x-6 gap-y-1 py-5 md:grid-cols-[14rem_1fr_auto]">
                  <a href={repo.url} target="_blank" rel="noreferrer" className="break-words font-medium hover:text-accent">
                    {repo.name}
                  </a>
                  <p className="text-sm leading-relaxed text-muted">{repo.description}</p>
                  <p className="flex items-center gap-4 self-start font-mono text-xs text-muted">
                    {repo.live && (
                      <a href={repo.live} target="_blank" rel="noreferrer" aria-label={`${repo.name} live demo`} className="font-sans text-sm font-medium text-accent hover:underline">
                        Open live
                      </a>
                    )}
                    {repo.updated}
                  </p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
