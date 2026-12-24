"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useApp } from "@/components/AppProvider";
import { SectionTitle } from "@/components/motion";
import { profile } from "@/data/portfolio";

const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || profile.contactKey;
const ENDPOINT = "https://api.web3forms.com/submit";

type Field = "name" | "email" | "message";

function validate(values: Record<Field, string>) {
  const errors: Partial<Record<Field, string>> = {};
  if (!values.name) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter an email address, like name@company.com.";
  if (values.message.length < 10) errors.message = "Write at least 10 characters.";
  return errors;
}

export function Contact() {
  const { copyEmail } = useApp();
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  /** The same message as an email link, offered when sending fails. */
  const [backup, setBackup] = useState("");
  const sending = status === "sending";

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (field: string) => String(data.get(field) ?? "").trim();
    const values = { name: read("name"), email: read("email"), message: read("message") };
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();

    const subject = `Portfolio message from ${values.name}`;
    setBackup(`mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`)}`);
    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: KEY, subject, from_name: values.name, ...values, botcheck: read("botcheck") }),
        signal: AbortSignal.timeout(20000),
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const field = (name: Field, label: string, props: { type?: string; autoComplete?: string }) => {
    const shared = {
      id: name,
      name,
      className: "field mt-1.5",
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
    };
    return (
      <div>
        <label htmlFor={name} className="text-sm font-medium">{label}</label>
        {name === "message" ? <textarea {...shared} rows={5} maxLength={4000} /> : <input {...shared} {...props} maxLength={200} />}
        {errors[name] && <p id={`${name}-error`} className="mt-1.5 text-sm text-rose-400">{errors[name]}</p>}
      </div>
    );
  };

  return (
    <section id="contact" className="section border-t border-line">
      <div className="shell grid gap-12 lg:grid-cols-2">
        <div>
          <SectionTitle>Contact</SectionTitle>
          <p className="mt-3 max-w-md leading-relaxed text-muted">Hiring for backend, AI/ML or data work? Send the role and I&apos;ll get back to you.</p>
          <button type="button" onClick={copyEmail} className="mt-7 flex max-w-full items-center gap-3 text-left font-display text-[clamp(1rem,4.4vw,1.5rem)] font-medium hover:text-accent">
            <span className="min-w-0 break-all">{profile.email}</span>
            <Copy size={18} aria-label="Copy" className="shrink-0 text-muted" />
          </button>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {[
              ["Resume", profile.links.resume, "Google Docs"],
              ["LinkedIn", profile.links.linkedin, "abhishek-ranjan"],
              ["GitHub", profile.links.github, "theabhishekkk"],
              ["Codolio", profile.links.codolio, "LeetCode, GFG, HackerRank"],
              ["Instagram", profile.links.instagram, "the.abhishekranjan"],
            ].map(([label, href, note]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-between gap-4 hover:text-accent">
                  <span className="font-medium">{label}</span>
                  <span className="flex items-center gap-2 text-sm text-muted">
                    {note} <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        {/* The action, method and hidden fields let the form send even if the page's scripts don't load. */}
        <form noValidate action={ENDPOINT} method="POST" onSubmit={submit} className="card space-y-5 p-6 sm:p-7">
          <input type="hidden" name="access_key" value={KEY} />
          <input type="hidden" name="subject" value="Portfolio message" />
          {field("name", "Name", { autoComplete: "name" })}
          {field("email", "Email", { type: "email", autoComplete: "email" })}
          {field("message", "Message", {})}
          <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button type="submit" disabled={sending} className="btn btn-primary w-full disabled:opacity-60">
            {sending ? "Sending…" : "Send message"}
          </button>
          <div role="status" className="text-sm leading-relaxed">
            {status === "sent" && (
              <p className="flex items-start gap-2 text-emerald-400">
                <Check size={17} aria-hidden="true" className="mt-0.5 shrink-0" /> Message sent. I&apos;ll reply to the email address you gave.
              </p>
            )}
            {status === "failed" && (
              <p className="text-rose-400">
                Message not sent. Your text is still here, so you can try again or{" "}
                <a href={backup} className="font-medium underline underline-offset-2">send it from your email app</a>.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
