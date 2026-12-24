"use client";

import { useState, type ReactNode } from "react";
import { Lightbox } from "@/components/Lightbox";
import { SectionTitle } from "@/components/motion";
import { achievements, certificates, type Certificate } from "@/data/portfolio";

const FIRST = 9;

export function CertificateButton({ certificate, className, children }: { certificate: Certificate; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  if (!certificate.image) return null;
  const caption = `${certificate.title}, ${certificate.issuer}`;
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={`View certificate: ${certificate.title}`} className={className}>
        {children}
      </button>
      {open && (
        <Lightbox slides={[{ src: `/certificates/${certificate.image}.webp`, alt: `Certificate: ${caption}`, caption }]} index={0} onIndex={() => {}} onClose={() => setOpen(false)} />
      )}
    </>
  );
}

export function Certificates() {
  const [all, setAll] = useState(false);
  const link = "min-h-9 shrink-0 text-sm font-medium text-accent hover:underline";
  return (
    <section id="credentials" className="section border-t border-line">
      <div className="shell">
        <SectionTitle>Achievements</SectionTitle>
        <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
          {achievements.map((item) => (
            <li key={item.title} className="flex items-start justify-between gap-5 border-t border-line py-5">
              <div>
                <h3 className="text-lg font-semibold leading-snug">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">
                  {item.issuer}
                  {item.year && `, ${item.year}`}
                </p>
                <p className="mt-2 leading-relaxed text-muted">{item.detail}</p>
              </div>
              <CertificateButton certificate={item} className={link}>View</CertificateButton>
            </li>
          ))}
        </ul>

        <SectionTitle className="mt-16">Certifications</SectionTitle>
        <ul id="certificate-list" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.slice(0, all ? undefined : FIRST).map((item) => (
            <li key={item.title} className="card flex items-start justify-between gap-4 p-4">
              <div>
                <h3 className="font-sans text-[0.95rem] font-medium leading-snug tracking-normal">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">
                  {item.issuer}
                  {item.year && `, ${item.year}`}
                </p>
              </div>
              <CertificateButton certificate={item} className={link}>View</CertificateButton>
            </li>
          ))}
        </ul>
        <button type="button" aria-expanded={all} aria-controls="certificate-list" onClick={() => setAll(!all)} className="btn mt-6">
          {all ? "Show fewer" : `Show all ${certificates.length}`}
        </button>
      </div>
    </section>
  );
}
