"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useModal } from "@/lib/useModal";

export interface Slide {
  src: StaticImageData | string;
  alt: string;
  caption: string;
  video?: string;
}

export function Lightbox({ slides, index, onIndex, onClose }: { slides: Slide[]; index: number; onIndex: (index: number) => void; onClose: () => void }) {
  const ref = useModal<HTMLDivElement>(onClose);
  const slide = slides[index];
  if (!slide) return null;
  const go = (step: number) => onIndex((index + step + slides.length) % slides.length);
  const control = "flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25";

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={slide.caption}
      onKeyDown={(event) => {
        if (slides.length < 2) return;
        if (event.key === "ArrowRight") go(1);
        if (event.key === "ArrowLeft") go(-1);
      }}
      className="fixed inset-0 z-[80] flex flex-col bg-black/92 text-white"
    >
      <div className="flex justify-end p-3">
        <button type="button" data-autofocus onClick={onClose} aria-label="Close" className={control}>
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="relative min-h-0 flex-1" onClick={(event) => event.target === event.currentTarget && onClose()}>
        {slide.video ? (
          <video key={slide.video} src={slide.video} controls autoPlay muted loop playsInline aria-label={slide.alt} className="mx-auto h-full max-w-full" />
        ) : (
          <Image key={slide.alt} src={slide.src} alt={slide.alt} fill sizes="100vw" className="pointer-events-none object-contain px-2" />
        )}
      </div>
      <div className="flex items-center justify-center gap-4 p-4">
        {slides.length > 1 && (
          <button type="button" onClick={() => go(-1)} aria-label="Previous" className={control}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
        )}
        <p aria-live="polite" className="min-w-0 max-w-md flex-1 text-center text-sm sm:text-base">{slide.caption}</p>
        {slides.length > 1 && (
          <button type="button" onClick={() => go(1)} aria-label="Next" className={control}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
