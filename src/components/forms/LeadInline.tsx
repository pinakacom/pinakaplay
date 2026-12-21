"use client";

import { useId } from "react";
import { ArrowRight } from "lucide-react";
import { resolve, SITES, CONTACT_EMAIL, PARENT, type SiteKey } from "@/lib/sites";
import { SiteLink } from "../SiteLink";

/** Primary conversion. External destinations (Calendly, WhatsApp) render as a direct link; internal ones as an email capture form. */
export function LeadInline({ site, buttonLabel, mobileButtonLabel = "Start", dark = false }: { site: SiteKey; buttonLabel: string; mobileButtonLabel?: string; dark?: boolean }) {
  const id = useId();
  const target = resolve(SITES[site].primaryCta.path, site);

  if (/^https?:/i.test(target)) {
    return (
      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
        <SiteLink href={target} className={`${dark ? "btn-ice" : "btn-dark"} h-11 px-5`}>
          {buttonLabel} <ArrowRight className="size-4" aria-hidden="true" />
        </SiteLink>
        <a href={`mailto:${CONTACT_EMAIL}`} className={`link-arrow text-[13px] ${dark ? "text-ice" : "text-night"}`}>
          Email us <ArrowRight className="size-3.5" aria-hidden="true" />
        </a>
        {site === "books" && (
          <a href={PARENT.whatsapp} className={`link-arrow text-[13px] ${dark ? "text-ice" : "text-night"}`}>
            WhatsApp <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    );
  }

  return (
    <form
      action={target}
      method="get"
      className={`mt-7 flex w-full max-w-[460px] items-center gap-1 rounded-lg border p-1 ${dark ? "border-white/20 bg-white" : "border-line bg-white"}`}
    >
      <label htmlFor={id} className="sr-only">Work email</label>
      <input
        id={id}
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="What's your work email?"
        className="h-10 min-w-0 flex-1 bg-transparent px-3 text-[15px] text-night placeholder:text-mute focus:outline-none"
      />
      <button type="submit" className="btn-dark h-10 px-3 sm:px-4">
        <span className="hidden sm:inline">{buttonLabel}</span>
        <span className="sm:hidden">{mobileButtonLabel}</span>
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}
