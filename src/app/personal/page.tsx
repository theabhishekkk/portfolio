import type { Metadata } from "next";
import Image from "next/image";
import lake from "@/assets/photos/lake.webp";
import { Parallax } from "@/components/motion";
import { PhotoPile } from "@/components/personal/PhotoPile";
import { PhotoRows } from "@/components/PhotoRows";
import { InstagramIcon, Reveal } from "@/components/ui";
import { chapters } from "@/data/personal";
import { profile } from "@/data/portfolio";

const description = "Travel, volunteering, training, cooking and campus life: the side of Abhishek Ranjan that isn't on the resume.";

const pile = [0, 1, 0, 2, 5, 3, 4, 1].flatMap((chapter, index) => chapters[chapter]?.photos[[3, 0, 2, 1, 0, 1, 0, 2][index] ?? 0] ?? []);

export const metadata: Metadata = {
  title: "Personal",
  description,
  alternates: { canonical: "/personal" },
  openGraph: { title: `The personal side of ${profile.name}`, description },
};

export default function PersonalPage() {
  return (
    <>
      <section className="relative">
        <Parallax>
          <Image src={lake} alt="Abhishek with arms open on a rock above a lake" priority placeholder="blur" sizes="100vw" className="h-[62vh] min-h-96 w-full object-cover object-[82%_30%] md:h-[78vh]" />
        </Parallax>
        <div className="shell relative -mt-24 md:absolute md:inset-x-0 md:top-0 md:mt-0 md:flex md:h-full md:items-center">
          <div className="rise max-w-xl rounded-2xl bg-panel p-6 shadow-xl shadow-black/10 sm:p-9">
            <h1 className="text-4xl font-semibold leading-[1.02] sm:text-6xl">Off the clock</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Hills, Holi colours, home cooking, fitness, gaming, a few ropes and a lot of good people. This is the part of my life that doesn&apos;t fit on a resume.
            </p>
            <nav aria-label="Chapters" className="mt-6 flex flex-wrap gap-2">
              {chapters.map((chapter) => (
                <a key={chapter.id} href={`#${chapter.id}`} className="rounded-full border border-line-strong px-3.5 py-2 text-sm font-medium transition-colors hover:border-accent hover:bg-accent hover:text-on-accent">
                  {chapter.title}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <PhotoPile photos={pile} />

      {chapters.map((chapter) => (
        <section key={chapter.id} id={chapter.id} className="pt-20">
          <div className="shell">
            <Reveal className="mb-7 flex flex-col gap-x-6 gap-y-2 md:flex-row md:items-baseline">
              <h2 className="text-4xl font-semibold sm:text-5xl">{chapter.title}</h2>
              <p className="text-lg text-muted">{chapter.intro}</p>
            </Reveal>
            <PhotoRows photos={chapter.photos} />
          </div>
        </section>
      ))}

      <section className="shell py-24">
        <a href={profile.links.instagram} target="_blank" rel="noreferrer" className="btn btn-primary">
          <InstagramIcon /> More on Instagram
        </a>
      </section>
    </>
  );
}
