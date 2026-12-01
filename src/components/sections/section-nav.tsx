"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SITES, sectionFor, type SiteKey } from "@/lib/sites";

export const SECTION_CHANGE_EVENT = "pinaka:sectionchange";

const GROUP_SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "services", label: "Businesses" },
  { id: "process", label: "How we work" },
  { id: "proof", label: "Playbooks" },
  { id: "trust", label: "Trust" },
  { id: "questions", label: "Questions" },
];

export function SectionNav({ site }: { site: SiteKey }) {
  const items = useMemo(() => site === "group" ? GROUP_SECTIONS :
    SITES[site].nav.map(({ label, path }) => ({ id: sectionFor(site, path.split(":")[1])!, label })),
  [site]);
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const nav = listRef.current?.closest("nav");
    const markers = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-section]"));
    let frame = 0;

    // A tall section can have a tiny intersection ratio, so observe boundaries rather
    // than its visible area. Empty markers clear the menu for unlisted scroll content.
    const update = () => {
      frame = 0;
      const header = document.querySelector<HTMLElement>("header");
      const edge = (header?.getBoundingClientRect().height ?? 64) + (nav?.getBoundingClientRect().height ?? 50) + 16;
      let current: string | null = null;
      for (const marker of markers) {
        if (marker.getBoundingClientRect().top > edge) break;
        current = marker.dataset.navSection || null;
      }
      setActive(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    window.addEventListener("pageshow", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, [site, items]);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent(SECTION_CHANGE_EVENT, { detail: { site, active } }));
    const list = listRef.current;
    const link = active && list?.querySelector<HTMLAnchorElement>(`a[href="#${active}"]`);
    if (!list || !link) return;
    const item = link.getBoundingClientRect();
    const view = list.getBoundingClientRect();
    if (item.left < view.left) list.scrollLeft += item.left - view.left - 16;
    else if (item.right > view.right) list.scrollLeft += item.right - view.right + 16;
  }, [active, site]);

  return (
    <nav aria-label="On this page" className="sticky top-16 z-30 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto w-full max-w-[1200px] px-8">
        <ul ref={listRef} className="flex items-center gap-6 overflow-x-auto py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((s) => {
            const on = s.id === active;
            return (
              <li key={s.id} className="shrink-0">
                <a href={`#${s.id}`} aria-current={on ? "location" : undefined}
                   className="relative block whitespace-nowrap py-1 font-sans text-[13px] font-semibold transition-colors"
                   style={{ color: on ? "var(--color-night)" : "var(--color-mute)" }}>
                  {s.label}
                  <span aria-hidden="true" className="absolute inset-x-0 -bottom-[9px] h-[2px] transition-opacity"
                        style={{ background: "var(--color-ice)", opacity: on ? 1 : 0 }} />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
