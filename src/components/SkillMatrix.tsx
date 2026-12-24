"use client";

import { useApp } from "@/components/AppProvider";
import { SectionTitle } from "@/components/motion";
import { skillGroups, skillUsage } from "@/data/portfolio";

const groups = skillGroups.map((group) => ({ ...group, skills: group.skills.map((name) => ({ name, uses: skillUsage(name) })) }));

export function SkillMatrix() {
  const { skill, setSkill } = useApp();
  return (
    <section id="skills" className="section border-t border-line">
      <div className="shell">
        <SectionTitle>Skills</SectionTitle>
        <p className="mt-3 max-w-2xl text-muted">Pick a highlighted skill to see the projects and roles that used it. The number is how many.</p>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {groups.map((group) => (
            <div key={group.name} className="grid gap-3 py-5 md:grid-cols-[14rem_1fr] md:gap-8">
              <dt className="font-display font-medium">{group.name}</dt>
              <dd className="flex flex-wrap gap-2">
                {group.skills.map(({ name, uses }) =>
                  uses ? (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={skill === name}
                      onClick={() => setSkill(skill === name ? null : name)}
                      className={`flex min-h-9 items-center gap-2 rounded-lg border px-3 text-sm transition-colors ${
                        skill === name ? "border-accent bg-accent text-on-accent" : "border-line-strong hover:border-accent hover:text-accent"
                      }`}
                    >
                      {name}
                      <span className="font-mono text-xs opacity-70">{uses}</span>
                    </button>
                  ) : (
                    <span key={name} className="flex min-h-9 items-center px-2 text-sm text-muted">
                      {name}
                    </span>
                  ),
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
