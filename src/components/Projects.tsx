"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import Image from "next/image";
import { useApp } from "@/components/AppProvider";
import { SectionTitle } from "@/components/motion";
import { GitHubIcon, trackSpotlight } from "@/components/ui";
import { projects, secondaryProjects } from "@/data/portfolio";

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

export function Projects() {
  const { skill, setSkill, setProject } = useApp();
  const matches = (stack: string[]) => !skill || stack.includes(skill);
  const main = projects.filter((project) => matches(project.stack));
  const more = secondaryProjects.filter((project) => matches(project.stack));

  return (
    <section id="projects" className="section">
      <div className="shell">
        <SectionTitle>Projects</SectionTitle>
        <div aria-live="polite">
          {skill && (
            <p className="mt-4 flex flex-wrap items-center gap-3 text-muted">
              {main.length + more.length
                ? `${main.length + more.length} project${main.length + more.length === 1 ? "" : "s"} using ${skill}`
                : `No projects use ${skill}. See the experience section below.`}
              <button type="button" onClick={() => setSkill(null)} className="flex min-h-9 items-center gap-1.5 rounded-lg border border-line-strong px-3 text-sm text-ink hover:border-accent">
                <X size={14} aria-hidden="true" /> Clear filter
              </button>
            </p>
          )}
        </div>

        <motion.div layout className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {main.map((project, index) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, delay: skill ? 0 : index * 0.05 }}
                onPointerMove={trackSpotlight}
                className={`card spotlight group flex flex-col overflow-hidden ${project.image || skill ? "md:col-span-3" : "md:col-span-2"}`}
              >
                {project.image && (
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-raised">
                    <Image
                      src={project.image.src}
                      alt=""
                      sizes="(min-width: 768px) 50vw, 100vw"
                      placeholder="blur"
                      className="h-full w-full object-cover object-left-top opacity-85 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs text-muted">{project.period}</p>
                  <h3 className="mt-2 text-2xl font-semibold">
                    <button type="button" onClick={() => setProject(project.slug)} className="text-left after:absolute after:inset-0 after:z-[2] group-hover:text-accent">
                      {project.name}
                    </button>
                  </h3>
                  <p className="mt-1 text-sm text-indigo">{project.context ?? project.tagline}</p>
                  <p className="mb-5 mt-3 leading-relaxed text-muted">{project.summary}</p>
                  <div className="mt-auto space-y-5">
                    <Stack items={project.stack} active={skill} limit={6} />
                    <span className="flex items-center gap-1.5 text-sm font-medium">
                      Architecture and results <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {more.length > 0 && (
          <>
            <h3 className="mt-12 text-xl font-semibold">Data and full-stack work</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {more.map((project) => (
                <li key={project.name} className="grid gap-3 py-5 md:grid-cols-[1.1fr_1fr_auto] md:items-center md:gap-8">
                  <div>
                    <h4 className="font-medium">{project.name}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{project.summary}</p>
                  </div>
                  <Stack items={project.stack} active={skill} />
                  <div className="flex gap-5">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`} className="flex min-h-9 items-center gap-2 text-sm text-muted hover:text-accent">
                        <ExternalLink size={16} /> Live
                      </a>
                    )}
                    {project.github ? (
                      <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} on GitHub`} className="flex min-h-9 items-center gap-2 text-sm text-muted hover:text-accent">
                        <GitHubIcon size={16} /> Code
                      </a>
                    ) : (
                      <span className="hidden w-[3.7rem] md:block" />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
