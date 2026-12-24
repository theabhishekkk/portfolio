"use client";

import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useApp } from "@/components/AppProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RecruiterAssistant } from "@/components/RecruiterAssistant";

const CommandTerminal = dynamic(() => import("@/components/CommandTerminal").then((module) => module.CommandTerminal), { ssr: false });
const ProjectDrawer = dynamic(() => import("@/components/ProjectDrawer").then((module) => module.ProjectDrawer), { ssr: false });

export function Shell({ children }: { children: React.ReactNode }) {
  const personal = usePathname().startsWith("/personal");
  const { toast, paused } = useApp();

  return (
    <div data-life={personal ? "personal" : "professional"} data-paused={paused || undefined}>
      <a href="#main" className="btn btn-primary fixed left-3 top-3 z-[100] -translate-y-20 focus:translate-y-0">
        Skip to content
      </a>
      <Header personal={personal} />
      <main id="main">{children}</main>
      <Footer personal={personal} />
      {!personal && <RecruiterAssistant />}
      {/* Sweeps away when moving between the two sides. */}
      <AnimatePresence initial={false}>
        <motion.div
          key={personal ? "personal" : "professional"}
          aria-hidden="true"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ opacity: 0, transition: { duration: 0 } }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="pointer-events-none fixed inset-0 z-[95] origin-top bg-accent"
        />
      </AnimatePresence>
      <ProjectDrawer />
      <CommandTerminal />
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex justify-center px-4">
        <AnimatePresence>
          {toast && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="max-w-full break-words rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-bg shadow-lg"
            >
              {toast}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
