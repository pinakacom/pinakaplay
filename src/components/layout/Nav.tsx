"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { SiteLink } from "../SiteLink";
import { Icon } from "../Icon";
import { resolve, SITES, PARENT, type SiteKey } from "@/lib/sites";
import { SECTION_CHANGE_EVENT } from "../sections/section-nav";

export function Nav({ site }: { site: SiteKey }) {
  const meta = SITES[site];
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // The group page keeps its in-page SectionNav. Business pages carry their
  // section links in the header, so the header tracks the same scroll markers.
  useEffect(() => {
    if (site !== "group") return;
    const onSectionChange = (event: Event) => {
      const detail = (event as CustomEvent<{ site: SiteKey; active: string | null }>).detail;
      if (detail.site === site) setActive(detail.active);
    };
    window.addEventListener(SECTION_CHANGE_EVENT, onSectionChange);
    return () => window.removeEventListener(SECTION_CHANGE_EVENT, onSectionChange);
  }, [site]);

  useEffect(() => {
    if (site === "group") return;
    const markers = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-section]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const header = document.querySelector<HTMLElement>("header");
      const edge = (header?.getBoundingClientRect().height ?? 64) + 16;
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
  }, [site]);

  const isActive = (path: string) => resolve(path, site) === `#${active}`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Logo site={site} />
        <nav aria-label="Main" className="hidden items-center gap-4 xl:flex">
          {meta.nav.map((n) =>
            n.kind === "badge" ? (
              <SiteLink key={n.label} href={resolve(n.path, site)}
                aria-current={isActive(n.path) ? "location" : undefined}
                className="ml-1 inline-flex shrink-0 items-center rounded-xl transition-opacity hover:opacity-90">
                <img src="/brand/content-engine-badge.png" alt="Content Engine — powered by Runware" width={155} height={40} className="h-10 w-auto" />
              </SiteLink>
            ) : (
              <SiteLink key={n.label} href={resolve(n.path, site)}
                aria-current={isActive(n.path) ? "location" : undefined}
                className={`whitespace-nowrap font-sans text-sm font-medium hover:text-night ${isActive(n.path) ? "text-night underline underline-offset-8" : "text-night/80"}`}>
                {n.label}
              </SiteLink>
            )
          )}
        </nav>
        <div className="flex items-center gap-2">
          {(site === "shop" || site === "studio") && (
            <SiteLink href={PARENT.whatsapp} className="hidden font-sans text-sm font-medium text-night/80 hover:text-night xl:inline-flex">
              WhatsApp
            </SiteLink>
          )}
          {site === "group" ? (
            <div className="hidden xl:block">
              <SiteLink href={resolve(meta.primaryCta.path, site)} className="btn-dark">{meta.primaryCta.label}</SiteLink>
            </div>
          ) : (
            <SiteLink href={resolve(meta.primaryCta.path, site)} className="btn-dark">
              {site === "studio" && <Icon name="calendar" className="size-4" />}
              <span className="hidden sm:inline">{meta.primaryCta.label}</span>
              <span className="sm:hidden">Book a call</span>
            </SiteLink>
          )}
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md text-night xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-white xl:hidden">
          <div className="container-x flex flex-col py-3">
            {meta.nav.map((n) =>
              n.kind === "badge" ? (
                <SiteLink key={n.label} href={resolve(n.path, site)} onClick={() => setOpen(false)}
                  aria-current={isActive(n.path) ? "location" : undefined}
                  className="py-2">
                  <img src="/brand/content-engine-badge.png" alt="Content Engine — powered by Runware" width={170} height={44} className="h-11 w-auto" />
                </SiteLink>
              ) : (
                <SiteLink key={n.label} href={resolve(n.path, site)} onClick={() => setOpen(false)}
                  aria-current={isActive(n.path) ? "location" : undefined}
                  className={`py-3 font-sans text-base font-medium ${isActive(n.path) ? "text-night underline" : "text-night/80"}`}>
                  {n.label}
                </SiteLink>
              )
            )}
            {(site === "shop" || site === "studio") && (
              <SiteLink href={PARENT.whatsapp} onClick={() => setOpen(false)} className="py-3 font-sans text-base font-medium text-night/80">
                WhatsApp
              </SiteLink>
            )}
            <div className="mt-3 flex flex-col gap-2 pb-2">
              <SiteLink href={resolve(meta.primaryCta.path, site)} onClick={() => setOpen(false)} className="btn-dark py-3">{meta.primaryCta.label}</SiteLink>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
