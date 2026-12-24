"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

/** Heading whose words slide up into place. */
export function SectionTitle({ children, className = "" }: { children: string; className?: string }) {
  return (
    <motion.h2
      className={`section-title ${className}`}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -50px" }}
      transition={{ staggerChildren: 0.07 }}
    >
      {children.split(" ").map((word, index) => (
        <span key={index}>
          {index > 0 && " "}
          <span className="-mb-[0.2em] inline-block overflow-hidden pb-[0.2em]">
            <motion.span
              className="inline-block"
              variants={{ hidden: { y: "115%", rotate: 5 }, shown: { y: 0, rotate: 0 } }}
              transition={{ duration: 0.65, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {word}
            </motion.span>
          </span>
        </span>
      ))}
    </motion.h2>
  );
}

/** Counts up when scrolled into view. The final number is in the HTML from the start. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const still = useReducedMotion();
  useEffect(() => {
    const node = ref.current;
    if (!node || !seen || still) return;
    const controls = animate(0, value, {
      duration: 1.3,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (current) => {
        node.textContent = String(Math.round(current));
      },
    });
    return () => {
      controls.stop();
      node.textContent = String(value);
    };
  }, [seen, still, value]);
  return <span ref={ref}>{value}</span>;
}

/** Tips towards the cursor in 3D. */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const still = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 16 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 16 });
  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={(event) => {
        if (still || event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 14);
        rotateX.set((0.5 - (event.clientY - box.top) / box.height) * 14);
      }}
      onPointerLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Oversized text that slides sideways as the page scrolls. It never moves on its own. */
export function ScrollBand({ rows }: { rows: string[][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const left = useTransform(smooth, [0, 1], ["0%", "-35%"]);
  const right = useTransform(smooth, [0, 1], ["-35%", "0%"]);
  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden border-b border-line py-8">
      {rows.map((row, index) => (
        <motion.p key={row[0]} style={{ x: index % 2 ? right : left }} className="flex w-max gap-8 whitespace-nowrap font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          {[...row, ...row].map((word, position) => (
            <span key={position} className={(position + index) % 3 ? "band-outline" : "text-ink"}>
              {word}
            </span>
          ))}
        </motion.p>
      ))}
    </div>
  );
}

/** Drifts its content more slowly than the page. */
export function Parallax({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div style={still ? undefined : { y, scale }}>{children}</motion.div>
    </div>
  );
}
