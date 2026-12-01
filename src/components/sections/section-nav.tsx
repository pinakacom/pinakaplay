"use client";

import { useEffect, useState } from "react";
import { SITES, type SiteKey } from "@/lib/sites";

/**
 * In-page section menu for the business home pages.
 *
 * Sticky under the header, echoes the long scroll, and highlights the band you are reading.
 * The header keeps linking to the inner pages — this only moves you within the page.
 */

export type Section = { id: string; label: string; href?: string };

export const SECTIONS: Record<SiteKey, Section[]> = {
  group: [
    { id: "overview", label: "Overview" },
    { id: "services", label: "Businesses" },
    { id: "process", label: "How we work" },
    { id: "proof", label: "Playbooks" },
    { id: "trust", label: "Trust" },
    { id: "questions", label: "Questions" },
  ],
  labs: [
    { id: "overview", label: "Overview" },
    { id: "services", label: "Services" },
    { id: "process", label: "Process" },
    { id: "proof", label: "Playbooks" },
    { id: "trust", label: "Trust" },
    { id: "questions", label: "Questions" },
    { id: "how-we-work", label: "How we work", href: "/how-we-work" },
  ],
  shop: [
    { id: "overview", label: "Overview" },
    { id: "services", label: "Features" },
    { id: "process", label: "How it works" },
    { id: "proof", label: "Demos" },
    { id: "trust", label: "Trust" },
    { id: "questions", label: "Questions" },
    { id: "integrations", label: "Integrations", href: "/integrations" },
  ],
  studio: [
    { id: "overview", label: "Overview" },
    { id: "services", label: "Services" },
    { id: "process", label: "Weekly loop" },
    { id: "proof", label: "Samples" },
    { id: "trust", label: "Trust" },
    { id: "questions", label: "Questions" },
    { id: "audit", label: "Free audit", href: "/audit" },
  ],
  books: [
    { id: "overview", label: "Overview" },
    { id: "services", label: "Services" },
    { id: "process", label: "Calendar" },
    { id: "proof", label: "Samples" },
    { id: "trust", label: "Trust" },
    { id: "questions", label: "Questions" },
    { id: "health-check", label: "Free health check", href: "/health-check" },
  ],
};

export function SectionNav({ site }: { site: SiteKey }) {
  // Only four entries in the menu; Trust and Questions stay in the scroll without one.
  const all = SITES[site].nav.map((n) => ({ id: n.path.split(":").pop()!.replace(/^\//, ""), label: n.label, href: undefined as string | undefined }));
  const items = all;
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    const els = all.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [all]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-16 z-30 border-b border-line bg-white/90 backdrop-blur"
    >
      <div className="mx-auto w-full max-w-[1200px] px-8">
        <ul className="flex items-center gap-6 overflow-x-auto py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((s) => {
            const on = s.id === active;
            return (
              <li key={s.id} className="shrink-0">
                <a
                  href={s.href ?? `#${s.id}`}
                  aria-current={on ? "true" : undefined}
                  className="relative block whitespace-nowrap py-1 font-sans text-[13px] font-semibold transition-colors"
                  style={{ color: on ? "var(--color-night)" : "var(--color-mute)" }}
                >
                  {s.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[9px] h-[2px] transition-opacity"
                    style={{ background: "#67E8F9", opacity: on ? 1 : 0 }}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
