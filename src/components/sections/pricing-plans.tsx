"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { SiteLink } from "../SiteLink";
import { resolve, type SiteKey } from "@/lib/sites";
import type { Block } from "@/content/types";

type Plan = Extract<Block, { type: "pricing" }>["plans"][number];
type Currency = "inr" | "usd";

/** Shared plan cards with an INR/USD switch whenever a plan has a USD price. */
export function PricingPlans({ plans, site, cols }: { plans: Plan[]; site: SiteKey; cols?: 2 | 4 }) {
  const [currency, setCurrency] = useState<Currency>("inr");
  const hasUsd = plans.some((p) => p.priceUsd);
  const hasBadges = plans.some((p) => p.badge);

  return (
    <>
      {hasUsd && (
        <div className="mt-6 flex justify-center">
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
      )}

      <div className={`${hasUsd ? "mt-6" : "mt-10"} grid gap-4 ${cols === 2 ? "md:grid-cols-2" : plans.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
        {plans.map((p, i) => {
          const price = currency === "inr" ? p.price : p.priceUsd || p.price;
          return (
            <div key={p.name} className={`reveal flex flex-col rounded-2xl p-7 ${p.featured ? "bg-night text-white" : "border border-line bg-white"}`} style={{ transitionDelay: `${i * 80}ms` }}>
              {hasBadges && (
                <div className="mb-3 flex h-6 items-center">
                  {p.badge && <span className="pill bg-ice text-night">{p.badge}</span>}
                </div>
              )}
              <h3 className={`text-[18px] leading-6 ${p.featured ? "text-white" : "text-night"}`}>{p.name}</h3>
              <p className={`mt-4 font-sans text-[28px] font-semibold tracking-[-0.02em] ${p.featured ? "text-white" : "text-night"}`}>
                {price}
                {p.period && <span className={`ml-1 text-[14px] font-medium ${p.featured ? "text-haze" : "text-mute"}`}>{p.period}</span>}
              </p>
              <p className={`mt-2 text-[13px] ${p.featured ? "text-haze" : "text-slate"}`}>{p.note}</p>
              <ul className="mt-6 flex flex-1 flex-col gap-2.5">
                {p.features.map((f) => (
                  <li key={f} className={`flex items-start gap-2.5 text-[14px] ${p.featured ? "text-white" : "text-night"}`}>
                    <Check className={`mt-0.5 size-4 shrink-0 ${p.featured ? "text-ice" : "text-up"}`} /> {f}
                  </li>
                ))}
              </ul>
              <SiteLink href={resolve(p.cta.path, site)} className={`${p.featured ? "btn-ice" : "btn-dark"} mt-7 h-11`}>{p.cta.label}</SiteLink>
            </div>
          );
        })}
      </div>
    </>
  );
}
