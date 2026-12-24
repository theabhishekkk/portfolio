import Link from "next/link";
import { profile } from "@/data/portfolio";

export function Footer({ personal }: { personal: boolean }) {
  const links = [
    ["GitHub", profile.links.github],
    ["LinkedIn", profile.links.linkedin],
    ["Codolio", profile.links.codolio],
    ["Instagram", profile.links.instagram],
  ] as const;
  return (
    <footer className="border-t border-line">
      <div className={`shell flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between ${personal ? "" : "pb-24 sm:pb-8 sm:pr-24"}`}>
        <p>
          {profile.name}. {profile.relocation}.
        </p>
        <nav aria-label="Social links" className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="hover:text-ink">
              {label}
            </a>
          ))}
          <Link href={personal ? "/" : "/personal"} className="text-accent hover:underline">
            {personal ? "See the professional side" : "See the personal side"}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
