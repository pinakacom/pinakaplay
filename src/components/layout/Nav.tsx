"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { SiteLink } from "../SiteLink";
import { resolve, SITES, type SiteKey } from "@/lib/sites";

export function Nav({ site }: { site: SiteKey }) {
  const meta = SITES[site];
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Logo site={site} />
        <nav aria-label="Main" className="hidden items-center gap-5 xl:flex">
          {meta.nav.map((n) => (
            <SiteLink key={n.label} href={resolve(n.path, site)} className="whitespace-nowrap font-sans text-sm font-medium text-night/80 hover:text-night">
              {n.label}
            </SiteLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 xl:flex">
          <SiteLink href={resolve(meta.secondaryCta.path, site)} className="btn-ice">{meta.secondaryCta.label}</SiteLink>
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
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-white xl:hidden">
          <div className="container-x flex flex-col py-3">
            {meta.nav.map((n) => (
              <SiteLink key={n.label} href={resolve(n.path, site)} className="py-3 font-sans text-base font-medium text-night">
                {n.label}
              </SiteLink>
            ))}
            <div className="mt-3 flex flex-col gap-2 pb-2">
              <SiteLink href={resolve(meta.primaryCta.path, site)} className="btn-dark py-3">{meta.primaryCta.label}</SiteLink>
              <SiteLink href={resolve(meta.secondaryCta.path, site)} className="btn-ice py-3">{meta.secondaryCta.label}</SiteLink>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
