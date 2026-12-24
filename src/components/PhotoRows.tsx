"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/Lightbox";
import type { Photo } from "@/data/personal";

export function PhotoRows({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className="photo-rows">
        {photos.map((photo, index) => {
          const ratio = photo.src.width / photo.src.height;
          return (
            <motion.li
              key={photo.caption}
              style={{ ["--ratio" as string]: ratio.toFixed(3) }}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -40px" }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.09, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <button type="button" onClick={() => setOpen(index)} className="group block w-full text-left">
                <span className="relative block overflow-hidden rounded-lg bg-raised">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    placeholder="blur"
                    sizes={`(min-width: 768px) ${Math.round(ratio * 430)}px, ${Math.round(ratio * 300)}px`}
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {photo.video && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/60 text-white">
                        <Play size={22} aria-label="Play video" fill="currentColor" />
                      </span>
                    </span>
                  )}
                </span>
                <span className="mt-2 block text-sm leading-snug text-muted group-hover:text-ink">{photo.caption}</span>
              </button>
            </motion.li>
          );
        })}
      </ul>
      {open !== null && <Lightbox slides={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
