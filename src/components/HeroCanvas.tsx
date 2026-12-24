"use client";

import { useEffect, useRef } from "react";
import { useApp } from "@/components/AppProvider";

interface Point {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  phase: number;
}

const GAP = 58;
const REACH = 170;

/** A mesh of points that bends away from the cursor. It stops drawing when off screen. */
export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { paused } = useApp();

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const still = paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999 };
    let points: Point[] = [];
    let columns = 0;
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let ripple: { x: number; y: number; start: number } | null = null;
    // Signals that hop from point to point across the mesh.
    const signals = Array.from({ length: 9 }, () => ({ from: 0, to: 0, progress: 1 }));

    const neighbour = (index: number) => {
      const column = index % columns;
      const options = [column + 1 < columns ? index + 1 : -1, column > 0 ? index - 1 : -1, index + columns, index - columns].filter((item) => item >= 0 && item < points.length);
      return options[Math.floor(Math.random() * options.length)] ?? index;
    };

    const build = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      columns = Math.ceil(width / GAP) + 1;
      const rows = Math.ceil(height / GAP) + 1;
      points = Array.from({ length: columns * rows }, (_, index) => {
        const column = index % columns;
        const row = Math.floor(index / columns);
        const homeX = column * GAP + (row % 2 ? GAP / 2 : 0);
        const homeY = row * GAP;
        return { x: homeX, y: homeY, homeX, homeY, phase: column * 0.5 + row * 0.8 };
      });
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      for (const point of points) {
        const dx = point.homeX - pointer.x;
        const dy = point.homeY - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        const push = Math.max(0, 1 - distance / REACH) * 26;
        const age = ripple ? (time - ripple.start) / 1000 : 9;
        const wave = ripple && age < 1.6 ? Math.max(0, 1 - Math.abs(Math.hypot(point.homeX - ripple.x, point.homeY - ripple.y) - age * 700) / 90) * 22 * (1 - age / 1.6) : 0;
        const drift = still ? 0 : Math.sin(time / 1600 + point.phase) * 4;
        point.x += (point.homeX + (dx / distance) * push - point.x) * 0.12;
        point.y += (point.homeY + (dy / distance) * push + drift - wave - point.y) * 0.12;
      }
      context.lineWidth = 1;
      points.forEach((point, index) => {
        const glow = Math.max(0, 1 - Math.hypot(point.x - pointer.x, point.y - pointer.y) / (REACH * 1.5));
        const right = (index + 1) % columns ? points[index + 1] : undefined;
        for (const next of [right, points[index + columns]]) {
          if (!next) continue;
          context.strokeStyle = `rgba(148, 163, 248, ${0.055 + glow * 0.28})`;
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(next.x, next.y);
          context.stroke();
        }
        context.fillStyle = `rgba(34, 211, 238, ${0.16 + glow * 0.75})`;
        context.fillRect(point.x - 1, point.y - 1, 2, 2);
      });
      if (still) return;
      for (const signal of signals) {
        signal.progress += 0.022;
        if (signal.progress >= 1) {
          const lost = signal.to >= points.length || signal.to === signal.from || Math.random() < 0.06;
          signal.from = lost ? Math.floor(Math.random() * points.length) : signal.to;
          signal.to = neighbour(signal.from);
          signal.progress = 0;
        }
        const from = points[signal.from];
        const to = points[signal.to];
        if (!from || !to) continue;
        const x = from.x + (to.x - from.x) * signal.progress;
        const y = from.y + (to.y - from.y) * signal.progress;
        context.strokeStyle = "rgba(34, 211, 238, 0.5)";
        context.beginPath();
        context.moveTo(from.x, from.y);
        context.lineTo(x, y);
        context.stroke();
        context.fillStyle = "#a5f3fc";
        context.fillRect(x - 1.5, y - 1.5, 3, 3);
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (still) draw(0);
      else if (visible) frame = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };
    const onDown = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      ripple = { x: event.clientX - box.left, y: event.clientY - box.top, start: performance.now() };
    };
    const resize = new ResizeObserver(() => {
      build();
      start();
    });
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) start();
      else cancelAnimationFrame(frame);
    });

    resize.observe(canvas);
    onScreen.observe(canvas);
    if (!still) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
    }
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      onScreen.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [paused]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full [mask-image:linear-gradient(#000_55%,transparent)]" />;
}
