"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { STUDIO_PAGE as S } from "@/content/studio-page";
import { SiteLink } from "../SiteLink";

type Currency = "inr" | "usd";

export function StudioPricing() {
  const [currency, setCurrency] = useState<Currency>("inr");

  return (
    <section id="pricing" data-nav-section="pricing" className="section scroll-mt-20 bg-paper">
      <span id="packs" className="block scroll-mt-20" aria-hidden="true" />
      <div className="container-x">
        <div className="reveal mx-auto max-w-[720px] text-center">
          <p className="eyebrow text-mute">Pricing</p>
          <h2 className="h-section mt-3 text-night">Growth Pack: creative and performance, monthly.</h2>
        </div>

        <div className="mt-5 flex justify-center">
          <div role="group" aria-label="Currency" className="inline-flex rounded-lg border border-line bg-white p-1">
            {([
              ["inr", "₹ INR"],
              ["usd", "$ USD"],
            ] as const).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={currency === value}
                onClick={() => setCurrency(value)}
                className={`rounded-md px-4 py-2 font-sans text-[12px] font-semibold transition-colors ${currency === value ? "bg-night text-white" : "text-mute hover:text-night"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 grid gap-4 lg:grid-cols-3">
          {S.pricing.map((p, i) => {
            const price = currency === "inr" ? p.price : p.priceUsd || p.price;
            return (
              <article
                key={p.name}
                className={`reveal flex flex-col rounded-2xl p-6 ${p.featured ? "bg-night text-white" : "border border-line bg-white"}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex min-h-6 items-center">
                  {p.badge ? (
                    <span className="inline-flex items-center rounded-full bg-[#F2A03D] px-3 py-1 text-[11px] font-bold text-white">{p.badge}</span>
                  ) : p.kicker ? (
                    <span className="text-[11px] font-semibold text-[#C2410C]">{p.kicker}</span>
                  ) : null}
                </div>
                <h3 className={`mt-3 text-[22px] ${p.featured ? "text-white" : "text-night"}`}>{p.name}</h3>
                <p className={`mt-4 font-sans text-[30px] font-semibold tracking-[-0.02em] ${p.featured ? "text-white" : "text-night"}`}>{price}</p>
                <p className={`mt-1 text-[13px] ${p.featured ? "text-haze" : "text-slate"}`}>{p.note}</p>
                <ul className="mt-5 flex flex-1 flex-col gap-2.5">
                  {p.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2.5 text-[13px] ${p.featured ? "text-white" : "text-night"}`}>
                      <Check className={`mt-0.5 size-3.5 shrink-0 ${p.featured ? "text-ice" : "text-up"}`} strokeWidth={2.5} /> {f}
                    </li>
                  ))}
                </ul>
                <SiteLink href={p.cta.path} className={`${p.featured ? "btn-ice" : "btn-dark"} mt-7 h-11`}>{p.cta.label}</SiteLink>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-center text-[11.5px] text-mute">
          Prices per month, {currency === "inr" ? "plus GST" : "excluding applicable taxes"}. Ad spend is paid directly to the platforms, with no mark-up. Extra shoot days are an add-on.
        </p>
      </div>
    </section>
  );
}
