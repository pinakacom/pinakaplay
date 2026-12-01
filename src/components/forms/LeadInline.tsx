"use client";

import { useId } from "react";
import { ArrowRight } from "lucide-react";
import { resolve, SITES, type SiteKey } from "@/lib/sites";

/** Email field with the button inside (Triple Whale style). Sends the visitor to the site's main form with the email filled in. */
export function LeadInline({ site, buttonLabel, mobileButtonLabel = "Start", dark = false }: { site: SiteKey; buttonLabel: string; mobileButtonLabel?: string; dark?: boolean }) {
  const id = useId();
  const target = resolve(SITES[site].primaryCta.path, site);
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
