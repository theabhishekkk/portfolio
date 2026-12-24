import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import lake from "@/assets/photos/lake.webp";
import { BentoTelemetry } from "@/components/BentoTelemetry";
import { Certificates } from "@/components/Certificates";
import { Contact } from "@/components/Contact";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Hero } from "@/components/Hero";
import { JudgeDemo } from "@/components/JudgeDemo";
import { ScrollBand, SectionTitle } from "@/components/motion";
import { PhotoRows } from "@/components/PhotoRows";
import { Projects } from "@/components/Projects";
import { SkillMatrix } from "@/components/SkillMatrix";
import { workPhotos } from "@/data/personal";
import { profile } from "@/data/portfolio";
import { getCodingStats } from "@/lib/coding";
import { getContributions, getGitHubStats } from "@/lib/github";
import { siteUrl } from "@/lib/site";

export const revalidate = 3600;
export const metadata: Metadata = { alternates: { canonical: "/" } };

const BAND = [
  ["FastAPI", "RabbitMQ", "Docker", "PostgreSQL", "Celery", "Redis"],
  ["PyTorch", "OpenCV", "LLMs", "Python", "SQL", "Power BI"],
];

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.headline,
  url: siteUrl,
  sameAs: [profile.links.github, profile.links.linkedin, profile.links.codolio, profile.links.instagram],
};

export default async function ProfessionalPage() {
  const [github, contributions, coding] = await Promise.all([getGitHubStats(), getContributions(), getCodingStats()]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Hero />
      <ScrollBand rows={BAND} />
      <BentoTelemetry github={github} contributions={contributions} coding={coding} />
      <JudgeDemo />
      <SkillMatrix />
      <Projects />
      <ExperienceSection />
      <Certificates />
      <section className="section border-t border-line">
        <div className="shell">
          <SectionTitle className="mb-8">On campus and at events</SectionTitle>
          <PhotoRows photos={workPhotos} />
        </div>
      </section>
      <Contact />
      <Link href="/personal" className="group relative block overflow-hidden border-t border-line">
        <Image src={lake} alt="" sizes="100vw" className="absolute inset-0 h-full w-full object-cover object-[50%_40%] opacity-45 transition duration-700 group-hover:scale-[1.02] group-hover:opacity-70" />
        <span className="shell relative flex min-h-64 flex-col justify-center gap-2 py-16">
          <span className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">There&apos;s life outside the terminal</span>
          <span className="flex items-center gap-2 text-lg">
            See the personal side <ArrowRight size={19} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </span>
        </span>
      </Link>
    </>
  );
}
