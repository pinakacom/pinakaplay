"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { SiteLink } from "../SiteLink";
import { resolve } from "@/lib/sites";

type Plan = {
  name: string;
  monthly: string;
  yearly: string;
  note: string;
  features: string[];
  cta: { label: string; path: string };
  featured?: boolean;
  badge?: string;
  yearlyNote?: string;
};

export function ShopPricing({
  plans,
  addons,
  notes,
  custom,
}: {
  plans: readonly Plan[];
  addons: readonly { name: string; price: string }[];
  notes: readonly string[];
  custom?: { title: string; text: string; cta: { label: string; path: string } };
}) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <div>
      <div className="mt-7 flex justify-center">
        <div role="group" aria-label="Billing period" className="inline-flex rounded-lg border border-line bg-white p-1">
          {(["monthly", "yearly"] as const).map((period) => (
            <button
              key={period}
              type="button"
              aria-pressed={billing === period}
              onClick={() => setBilling(period)}
              className={`rounded-md px-4 py-2 font-sans text-[13px] font-semibold transition-colors ${billing === period ? "bg-night text-white" : "text-mute hover:text-night"}`}
            >
              {period === "monthly" ? "Monthly" : "Yearly · 2 months free"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => {
          const price = billing === "monthly" ? plan.monthly : plan.yearly;
          return (
            <article key={plan.name} className={`flex flex-col rounded-2xl p-6 ${plan.featured ? "bg-night text-white" : "border border-line bg-white"}`}>
              <div className="flex min-h-6 items-center justify-between gap-2">
                <h3 className={`text-[22px] ${plan.featured ? "text-white" : "text-night"}`}>{plan.name}</h3>
                {plan.badge && <span className="pill bg-ice text-night">{plan.badge}</span>}
              </div>
              <p className={`mt-4 font-sans text-[30px] font-semibold tracking-[-0.02em] ${plan.featured ? "text-white" : "text-night"}`}>
                {price}
                <span className={`ml-1 text-[13px] font-medium ${plan.featured ? "text-haze" : "text-mute"}`}>/month</span>
              </p>
              <p className={`mt-1 text-[12.5px] ${plan.featured ? "text-haze" : "text-mute"}`}>
                {billing === "yearly" ? plan.yearlyNote ?? "Billed yearly · 2 months free" : "Billed monthly · cancel any month"}
              </p>
              <p className={`mt-3 text-[14px] ${plan.featured ? "text-white" : "text-slate"}`}>{plan.note}</p>
              <ul className="mt-6 flex flex-1 flex-col gap-2.5">
                {plan.features.map((f) => (
                  <li key={f} className={`flex items-start gap-2.5 text-[13.5px] ${plan.featured ? "text-white" : "text-night"}`}>
                    <Check className={`mt-0.5 size-4 shrink-0 ${plan.featured ? "text-ice" : "text-up"}`} strokeWidth={2.5} />
                    {f}
                  </li>
                ))}
              </ul>
              <SiteLink href={resolve(plan.cta.path, "shop")} className={`${plan.featured ? "btn-ice" : "btn-dark"} mt-7 h-11`}>{plan.cta.label}</SiteLink>
            </article>
          );
        })}
      </div>

      {custom && (
        <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl border border-line bg-white p-6 md:flex-row md:items-center">
          <div className="max-w-[620px]">
            <h3 className="text-[18px] text-night">{custom.title}</h3>
            <p className="mt-1 text-[14px] text-slate">{custom.text}</p>
          </div>
          <SiteLink href={resolve(custom.cta.path, "shop")} className="btn-dark h-11 shrink-0 px-5">{custom.cta.label}</SiteLink>
        </div>
      )}

      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
        <div className="border-b border-line bg-frame px-5 py-3">
          <h3 className="text-[16px] text-night">Add-ons</h3>
        </div>
        <dl className="divide-y divide-line">
          {addons.map((a) => (
            <div key={a.name} className="flex flex-col justify-between gap-1 px-5 py-3 text-[14px] sm:flex-row sm:items-center">
              <dt className="text-night">{a.name}</dt>
              <dd className="font-semibold text-night">{a.price}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-5 space-y-1.5 text-center text-[12.5px] text-mute">
        {notes.map((n) => <p key={n}>{n}</p>)}
      </div>
    </div>
  );
}
