import { ArrowUpRight, FlaskConical, Star, Trophy } from "lucide-react";
import { CertificateButton } from "@/components/Certificates";
import { ActivityMap, TopicBars } from "@/components/Activity";
import { CountUp } from "@/components/motion";
import { GitHubIcon, Reveal, SpotlightCard } from "@/components/ui";
import { achievements, codingPlatforms, profile, research } from "@/data/portfolio";
import type { CodingStats } from "@/lib/coding";
import type { Contributions, GitHubStats } from "@/lib/github";

const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

export function BentoTelemetry({ github, contributions, coding }: { github: GitHubStats; contributions: Contributions | null; coding: CodingStats }) {
  const win = achievements[0]!;
  const total = github.languages.reduce((sum, language) => sum + language.repos, 0) || 1;

  return (
    <section aria-label="At a glance" className="section">
      <Reveal className="shell grid grid-cols-1 gap-4 md:grid-cols-6">
        <SpotlightCard className="p-6 md:col-span-4">
          <p className="flex items-center gap-2.5 text-sm font-medium text-accent">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="h-2 w-2 rounded-full bg-accent" />
            </span>
            Open to work
          </p>
          <h2 className="mt-3 max-w-xl text-2xl font-semibold leading-snug sm:text-3xl">SDE, AI/ML Backend and Data Analyst roles</h2>
          <p className="mt-3 text-muted">{profile.preferredLocations.join(", ")}</p>
        </SpotlightCard>

        <SpotlightCard className="md:col-span-2">
          <a href={profile.links.codolio} target="_blank" rel="noreferrer" className="flex h-full flex-col justify-between gap-4 rounded-[inherit] p-6">
            <span className="flex items-start justify-between">
              <span className="font-mono text-5xl font-medium tracking-tight"><CountUp value={coding.solved} />+</span>
              <ArrowUpRight size={18} aria-hidden="true" className="text-muted" />
            </span>
            <span>
              <span className="block font-medium">DSA & SQL problems solved</span>
              <span className="mt-1 block text-sm text-muted">{codingPlatforms.join(", ")}</span>
            </span>
          </a>
        </SpotlightCard>

        <SpotlightCard className="flex flex-col p-6 md:col-span-2">
          <Trophy size={24} aria-hidden="true" className="text-accent" />
          <h3 className="mt-4 text-xl font-semibold leading-snug">{win.title}</h3>
          <p className="mb-5 mt-2 text-sm leading-relaxed text-muted">
            {win.issuer}. {win.detail}
          </p>
          <div className="mt-auto">
            <CertificateButton certificate={win} className="text-sm font-medium text-accent hover:underline">
              View certificate
            </CertificateButton>
          </div>
        </SpotlightCard>

        <SpotlightCard className="p-6 md:col-span-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <GitHubIcon /> GitHub
            </h3>
            <p className="font-mono text-xs text-muted">
              {github.source === "live" ? "Live, refreshed hourly" : `Saved copy from ${day.format(new Date(github.fetchedAt))}`}
            </p>
          </div>
          <dl className="mt-4 flex gap-8">
            {(
              [
                ["Public repos", github.publicRepos],
                ["Stars", github.stars],
                ["Followers", github.followers],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="font-mono text-2xl"><CountUp value={value} /></dd>
              </div>
            ))}
          </dl>
          <div aria-hidden="true" className="mt-5 flex h-1.5 gap-0.5 overflow-hidden rounded-full">
            {github.languages.map((language, index) => (
              <span key={language.name} style={{ width: `${(language.repos / total) * 100}%`, opacity: 1 - index * 0.24 }} className="bg-accent" />
            ))}
          </div>
          <p className="mt-2 text-sm text-muted">
            {github.languages.map((language) => `${language.name} ${language.repos}`).join(", ")} (repos by main language)
          </p>
          <ul className="mt-4 divide-y divide-line border-t border-line">
            {github.latest.map((repo) => (
              <li key={repo.name}>
                <a href={repo.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 py-2.5 text-sm hover:text-accent">
                  <span className="min-w-0 truncate font-medium">{repo.name}</span>
                  <span className="flex shrink-0 items-center gap-3 font-mono text-xs text-muted">
                    <span className="flex items-center gap-1">
                      <Star size={12} aria-label="Stars" /> {repo.stars}
                    </span>
                    {day.format(new Date(repo.pushedAt))}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </SpotlightCard>

        {contributions && (
          <SpotlightCard className="flex min-w-0 flex-col p-6 md:col-span-4">
            <h3 className="text-lg font-semibold">
              <CountUp value={contributions.total} /> GitHub contributions in the past year
            </h3>
            <ActivityMap levels={contributions.levels} />
            <p className="mt-5 font-mono text-xs text-muted">Live from GitHub, refreshed hourly</p>
          </SpotlightCard>
        )}

        <SpotlightCard className={`p-6 ${contributions ? "md:col-span-2" : "md:col-span-6"}`}>
          <h3 className="text-lg font-semibold">Practice by topic</h3>
          <TopicBars stats={coding} />
          <p className="mt-3 font-mono text-xs text-muted">
            {coding.source === "live" ? "Synced hourly from" : "Saved copy from"}{" "}
            <a href={profile.links.codolio} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-accent">
              Codolio
            </a>
            . <span className="whitespace-nowrap">Last update <time dateTime={coding.syncedAt}>{day.format(new Date(coding.syncedAt))}</time></span>
          </p>
        </SpotlightCard>

        <SpotlightCard className="grid gap-5 p-6 md:col-span-6 md:grid-cols-[auto_1fr_auto] md:items-center">
          <FlaskConical size={26} aria-hidden="true" className="text-indigo" />
          <div>
            <p className="text-sm text-muted">Current research, {research.context}</p>
            <h3 className="mt-1 text-xl font-semibold leading-snug">{research.title}</h3>
            <p className="mt-1.5 text-muted">{research.summary}</p>
          </div>
          <p className="font-mono text-sm text-indigo">{research.period}</p>
        </SpotlightCard>
      </Reveal>
    </section>
  );
}
