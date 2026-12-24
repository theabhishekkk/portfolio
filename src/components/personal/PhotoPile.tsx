"use client";

import { motion } from "framer-motion";
import { Shuffle } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Photo } from "@/data/personal";

/* Fixed layouts, so the server and the browser agree on where each photo starts. */
const LAYOUTS = [
  [[2, 6, -8], [26, 24, 5], [48, 2, -4], [70, 18, 9], [12, 44, 4], [40, 46, -10], [64, 48, 3]],
  [[60, 4, 7], [4, 38, -5], [30, 8, 10], [44, 44, -7], [72, 40, 5], [14, 2, -11], [22, 48, 6]],
  [[34, 40, -6], [66, 6, 8], [6, 12, 6], [22, 46, -9], [46, 4, 4], [70, 44, -4], [50, 30, 11]],
] as const;

/** Decorative: every photo here also appears in the galleries below, with alt text. */
export function PhotoPile({ photos }: { photos: Photo[] }) {
  const area = useRef<HTMLDivElement>(null);
  const [round, setRound] = useState(0);
  const [order, setOrder] = useState(() => photos.map((_, index) => index));
  const layout = LAYOUTS[round % LAYOUTS.length]!;
  const raise = (index: number) => setOrder((current) => [...current.filter((item) => item !== index), index]);

  return (
    <section className="shell pt-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-4xl font-semibold sm:text-5xl">Throw these around</h2>
        <button type="button" onClick={() => setRound(round + 1)} className="btn">
          <Shuffle size={17} aria-hidden="true" /> Shuffle
        </button>
      </div>
      <div ref={area} aria-hidden="true" className="relative mt-6 h-[26rem] overflow-hidden rounded-2xl border border-line bg-raised sm:h-[34rem]">
        {photos.map((photo, index) => {
          const [left, top, rotate] = layout[index % layout.length]!;
          return (
            <motion.div
              key={`${round}-${photo.caption}`}
              drag
              dragConstraints={area}
              dragElastic={0.15}
              onPointerDown={() => raise(index)}
              initial={{ opacity: 0, y: -160, rotate: rotate * 4 }}
              whileInView={{ opacity: 1, y: 0, rotate }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileDrag={{ scale: 1.1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 170, damping: 17, delay: index * 0.07 }}
              style={{ left: `${left}%`, top: `${top}%`, zIndex: order.indexOf(index) + 1 }}
              className="absolute w-[34%] max-w-60 cursor-grab touch-pan-y bg-white p-2 pb-7 shadow-lg shadow-black/20 active:cursor-grabbing sm:w-[24%]"
            >
              <Image src={photo.src} alt="" draggable={false} sizes="240px" placeholder="blur" className="pointer-events-none aspect-square w-full object-cover" />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
