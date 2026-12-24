import { ArrowDown, FileText, MapPin } from "lucide-react";
import Image from "next/image";
import portrait from "@/assets/photos/portrait.webp";
import { HeroTicker, MotionToggle } from "@/components/HeroTicker";
import { HeroCanvas } from "@/components/HeroCanvas";
import { Tilt } from "@/components/motion";
import { GitHubIcon, LinkedInIcon, MagneticLink } from "@/components/ui";
import { profile } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <HeroCanvas />
      <div className="shell relative grid items-center gap-10 py-14 md:grid-cols-[1.35fr_1fr] md:py-20 lg:gap-16">
        <div className="rise">
          <h1 className="text-[clamp(2.75rem,8vw,5.5rem)] font-semibold leading-[0.95]">
            <span className="sr-only">{profile.name}</span>
            {profile.name.split(" ").map((word, line) => (
              <span key={word} aria-hidden="true" className="flex">
                {[...word].map((letter, index) => (
                  <span key={index} className="hero-letter" style={{ animationDelay: `${(line * 5 + index) * 45}ms` }}>
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="mt-5 font-display text-xl text-accent sm:text-2xl">{profile.headline}</p>
          <HeroTicker />
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{profile.subheadline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticLink href="#projects" className="btn btn-primary">
              See projects <ArrowDown size={17} aria-hidden="true" />
            </MagneticLink>
            <MagneticLink href={profile.links.resume} target="_blank" rel="noreferrer" className="btn bg-bg">
              <FileText size={17} aria-hidden="true" /> Resume
            </MagneticLink>
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="btn bg-bg !px-3.5">
              <GitHubIcon />
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="btn bg-bg !px-3.5">
              <LinkedInIcon />
            </a>
          </div>
          <MotionToggle className="mt-5" />
        </div>

        <Tilt className="rise mx-auto w-full max-w-sm [animation-delay:120ms] md:max-w-none">
        <figure className="overflow-hidden rounded-2xl border border-line-strong bg-panel shadow-2xl shadow-accent/10">
          <div className="bg-[#bccbd8]">
            <Image src={portrait} alt="Portrait of Abhishek Ranjan" priority sizes="(min-width: 768px) 40vw, 384px" className="aspect-[1.05] w-full object-cover object-top mix-blend-multiply" />
          </div>
          <figcaption className="flex items-center gap-2 px-4 py-3 text-sm text-muted">
            <MapPin size={15} aria-hidden="true" className="text-accent" /> {profile.relocation}
          </figcaption>
        </figure>
        </Tilt>
      </div>
    </section>
  );
}
