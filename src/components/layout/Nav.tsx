"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { SiteLink } from "../SiteLink";
import { resolve, SITES, type SiteKey } from "@/lib/sites";
import { SECTION_CHANGE_EVENT } from "../sections/section-nav";

export function Nav({ site }: { site: SiteKey }) {
  const meta = SITES[site];
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const onSectionChange = (event: Event) => {
      const detail = (event as CustomEvent<{ site: SiteKey; active: string | null }>).detail;
      if (detail.site === site) setActive(detail.active);
    };
    window.addEventListener(SECTION_CHANGE_EVENT, onSectionChange);
    return () => window.removeEventListener(SECTION_CHANGE_EVENT, onSectionChange);
  }, [site]);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Logo site={site} />
        {site === "group" ? (
          <>
            <nav aria-label="Main" className="hidden items-center gap-5 xl:flex">
              {meta.nav.map((n) => (
                <SiteLink key={n.label} href={resolve(n.path, site)}
                  aria-current={resolve(n.path, site) === `#${active}` ? "location" : undefined}
                  className={`whitespace-nowrap font-sans text-sm font-medium hover:text-night ${resolve(n.path, site) === `#${active}` ? "text-night underline underline-offset-8" : "text-night/80"}`}>
                  {n.label}
                </SiteLink>
              ))}
            </nav>
            <div className="hidden items-center gap-2 xl:flex">
              <SiteLink href={resolve(meta.primaryCta.path, site)} className="btn-dark">{meta.primaryCta.label}</SiteLink>
            </div>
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
          </>
        ) : (
          <SiteLink href={resolve(meta.primaryCta.path, site)} className="btn-dark ml-auto">
            <span className="hidden sm:inline">{meta.primaryCta.label}</span>
            <span className="sm:hidden">Contact</span>
          </SiteLink>
        )}
      </div>
      {site === "group" && open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-white xl:hidden">
          <div className="container-x flex flex-col py-3">
            {meta.nav.map((n) => (
              <SiteLink key={n.label} href={resolve(n.path, site)} onClick={() => setOpen(false)}
                aria-current={resolve(n.path, site) === `#${active}` ? "location" : undefined}
                className={`py-3 font-sans text-base font-medium ${resolve(n.path, site) === `#${active}` ? "text-night underline" : "text-night/80"}`}>
                {n.label}
              </SiteLink>
            ))}
            <div className="mt-3 flex flex-col gap-2 pb-2">
              <SiteLink href={resolve(meta.primaryCta.path, site)} onClick={() => setOpen(false)} className="btn-dark py-3">{meta.primaryCta.label}</SiteLink>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
