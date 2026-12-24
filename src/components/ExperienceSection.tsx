"use client";

import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { useApp } from "@/components/AppProvider";
import { SectionTitle } from "@/components/motion";
import { education, experience } from "@/data/portfolio";

export function ExperienceSection() {
  const { skill } = useApp();
  const timeline = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: timeline, offset: ["start 75%", "end 55%"] });
  return (
    <section id="experience" className="section border-t border-line">
      <div className="shell grid gap-14 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <SectionTitle>Experience</SectionTitle>
          <ol ref={timeline} className="relative mt-8 border-l border-line-strong">
            <motion.li aria-hidden="true" role="presentation" style={{ scaleY: scrollYProgress }} className="absolute -left-px top-0 h-full w-px origin-top bg-accent" />
            {experience.map((item) => {
              const hit = skill !== null && item.stack.includes(skill);
              return (
                <li key={item.role} className={`relative pb-9 pl-6 transition-opacity last:pb-0 sm:pl-8 ${skill && !hit ? "opacity-45" : ""}`}>
                  <span aria-hidden="true" className={`absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full border ${hit ? "border-accent bg-accent" : "border-line-strong bg-bg"}`} />
                  <h3 className="text-xl font-semibold">{item.role}</h3>
                  <p className="mt-1 text-muted">{item.organisation}</p>
                  <p className="mt-1 font-mono text-xs text-muted">{item.period}</p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-4 leading-relaxed text-muted marker:text-accent">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {hit && <span className="tag tag-hit mt-3 inline-block">{skill}</span>}
                </li>
              );
            })}
          </ol>
        </div>
        <div>
          <SectionTitle>Education</SectionTitle>
          <ul className="mt-8 space-y-7">
            {education.map((item) => (
              <li key={item.degree}>
                <h3 className="text-xl font-semibold leading-snug">{item.degree}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{item.school}</p>
                <p className="mt-2 font-mono text-sm">
                  {item.score} <span className="text-muted">({item.period})</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
