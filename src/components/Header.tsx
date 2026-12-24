"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Search } from "lucide-react";
import Link from "next/link";
import { useApp } from "@/components/AppProvider";
import { chapters } from "@/data/personal";

const workLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#credentials", label: "Credentials" },
  { href: "#contact", label: "Contact" },
];

export function Header({ personal }: { personal: boolean }) {
  const { setOverlay } = useApp();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });
  const links = personal ? chapters.map((chapter) => ({ href: `#${chapter.id}`, label: chapter.title })) : workLinks;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-3">
        <Link href={personal ? "/personal" : "/"} aria-label={personal ? "Abhishek Ranjan, personal home" : "Abhishek Ranjan, home"} className="font-display text-lg font-semibold tracking-tight">
          <span className="sm:hidden">AR</span>
          <span className="hidden sm:inline">Abhishek Ranjan</span>
        </Link>

        <nav aria-label="Sections" className="hidden gap-6 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-muted transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <nav aria-label="Professional or personal" className="flex rounded-full border border-line-strong p-0.5 text-[0.8rem] font-medium sm:text-sm">
            {[
              { href: "/", label: "Professional", active: !personal },
              { href: "/personal", label: "Personal", active: personal },
            ].map((side) => (
              <Link
                key={side.href}
                href={side.href}
                aria-current={side.active ? "page" : undefined}
                className={`relative rounded-full px-3 py-1.5 transition-colors ${side.active ? "text-on-accent" : "text-muted hover:text-ink"}`}
              >
                {side.active && (
                  <motion.span layoutId="life-switch" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{side.label}</span>
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setOverlay("palette")}
            aria-label="Search and commands"
            aria-keyshortcuts="Control+K Meta+K"
            className="flex h-9 min-w-9 items-center justify-center gap-2 rounded-lg border border-line-strong px-2 text-muted transition-colors hover:text-ink"
          >
            <Search size={16} aria-hidden="true" />
            <kbd className="hidden font-mono text-xs xl:inline">Ctrl K</kbd>
          </button>
        </div>
      </div>
      <motion.div aria-hidden="true" style={{ scaleX: progress }} className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent" />
    </header>
  );
}
