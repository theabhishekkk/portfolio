"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageSquareText, SendHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/components/AppProvider";
import { ask, presetQuestions } from "@/lib/assistant";

interface Message {
  from: "visitor" | "assistant";
  text: string;
}

export function RecruiterAssistant() {
  const { synced } = useApp();
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages]);

  useEffect(() => {
    if (open) input.current?.focus({ preventScroll: true });
  }, [open]);

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  const send = async (text: string) => {
    const clean = text.trim();
    if (!clean || busy) return;
    setQuestion("");
    setBusy(true);
    setMessages((current) => [...current, { from: "visitor", text: clean }]);
    const answer = await ask(clean, synced.solved);
    setMessages((current) => [...current, { from: "assistant", text: answer }]);
    setBusy(false);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3" onKeyDown={(event) => event.key === "Escape" && open && close()}>
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Ask about Abhishek"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="flex h-[min(30rem,calc(100dvh-7rem))] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-line-strong bg-panel shadow-2xl shadow-black/60"
          >
            <header className="border-b border-line px-4 py-3">
              <h2 className="font-semibold">Ask about Abhishek</h2>
              <p className="text-sm text-muted">Automated answers from this portfolio&apos;s content.</p>
            </header>
            <div ref={log} role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4">
              {messages.map((message, index) => (
                <p
                  key={index}
                  className={`w-fit max-w-[90%] whitespace-pre-line break-words rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    message.from === "visitor" ? "ml-auto bg-accent text-on-accent" : "bg-raised"
                  }`}
                >
                  {message.text}
                </p>
              ))}
              <div className="flex flex-wrap gap-2 pt-1">
                {presetQuestions
                  .filter((preset) => !messages.some((message) => message.text === preset))
                  .map((preset) => (
                    <button key={preset} type="button" onClick={() => send(preset)} className="rounded-lg border border-line-strong px-3 py-2 text-left text-sm hover:border-accent hover:text-accent">
                      {preset}
                    </button>
                  ))}
              </div>
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void send(question);
              }}
              className="flex gap-2 border-t border-line p-3"
            >
              <input ref={input} value={question} onChange={(event) => setQuestion(event.target.value)} aria-label="Your question" placeholder="Type a question" maxLength={300} className="field min-w-0 !py-2" />
              <button type="submit" disabled={busy || !question.trim()} aria-label="Send" className="btn btn-primary !px-3.5 disabled:opacity-40">
                <SendHorizontal size={17} aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
      <button ref={toggle} type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="btn btn-primary shadow-lg shadow-black/50">
        {open ? <X size={18} aria-hidden="true" /> : <MessageSquareText size={18} aria-hidden="true" />}
        {open ? "Close" : "Ask"}
      </button>
    </div>
  );
}
