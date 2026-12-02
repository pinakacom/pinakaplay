"use client";

import { Fragment, useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { SHOP_PAGE as S } from "@/content/shop-page";
import { SiteLink } from "../SiteLink";
import { Icon } from "../Icon";
import { resolve } from "@/lib/sites";

type Currency = "inr" | "usd";

export function ShopPricing() {
  const P = S.pricing;
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [currency, setCurrency] = useState<Currency>("inr");

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && tz !== "Asia/Kolkata") setCurrency("usd");
    } catch {
      /* keep INR */
    }
  }, []);

  const symbol = currency === "inr" ? "₹" : "$";

  return (
    <div>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
        <div role="group" aria-label="Billing period" className="inline-flex rounded-lg border border-line bg-white p-1">
          {(["monthly", "yearly"] as const).map((period) => (
            <button
              key={period}
              type="button"
              aria-pressed={billing === period}
              onClick={() => setBilling(period)}
              className={`rounded-md px-3.5 py-2 font-sans text-[12px] font-semibold transition-colors ${billing === period ? "bg-night text-white" : "text-mute hover:text-night"}`}
            >
              {period === "monthly" ? "Monthly" : "Yearly · 2 months free"}
            </button>
          ))}
        </div>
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
              className={`rounded-md px-3.5 py-2 font-sans text-[12px] font-semibold transition-colors ${currency === value ? "bg-night text-white" : "text-mute hover:text-night"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 grid gap-4 lg:grid-cols-3">
        {P.plans.map((plan) => {
          const price = plan[billing][currency];
          return (
            <article key={plan.name} className={`flex flex-col rounded-2xl p-6 ${plan.featured ? "bg-night text-white" : "border border-line bg-white"}`}>
              <div className="flex min-h-7 items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className={`flex size-9 items-center justify-center rounded-lg ${plan.featured ? "bg-white/10 text-ice" : "bg-ice text-night"}`}>
                    <Icon name={plan.icon} className="size-4" />
                  </span>
                  <h3 className={`text-[22px] ${plan.featured ? "text-white" : "text-night"}`}>{plan.name}</h3>
                </div>
                {plan.badge && <span className="pill bg-ice text-night">{plan.badge}</span>}
              </div>
              <p className={`mt-4 font-sans text-[30px] font-semibold tracking-[-0.02em] ${plan.featured ? "text-white" : "text-night"}`}>
                {price}
                {price.startsWith(symbol) && <span className={`ml-1 text-[13px] font-medium ${plan.featured ? "text-haze" : "text-mute"}`}>/month</span>}
              </p>
              {plan.footnote && <p className={`mt-1 text-[11px] font-semibold ${plan.featured ? "text-ice" : "text-ocean"}`}>{plan.footnote}</p>}
              <p className={`mt-3 text-[13px] ${plan.featured ? "text-haze" : "text-slate"}`}>{plan.note}</p>
              <p className={`mt-3 min-h-[15px] text-[11px] italic ${plan.featured ? "text-ice/80" : "text-mute"}`}>{plan.everythingIn}</p>
              <ul className="mt-2 flex flex-1 flex-col gap-2.5">
                {plan.features.map((f) => (
                  <li key={f.label} className={`flex items-start gap-2.5 text-[13px] ${plan.featured ? "text-white" : "text-night"}`}>
                    <span className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md ${plan.featured ? "bg-white/10 text-ice" : "bg-ice text-ocean"}`}>
                      <Icon name={f.icon} className="size-3" />
                    </span>
                    {f.label}
                  </li>
                ))}
              </ul>
              <SiteLink href={resolve(plan.cta.path, "shop")} className={`${plan.featured ? "btn-ice" : "btn-dark"} mt-7 h-11`}>{plan.cta.label}</SiteLink>
            </article>
          );
        })}
      </div>

      <div className="mt-4 rounded-2xl border border-line bg-white p-5">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-full bg-[#E3F4EC] text-up"><Icon name="check" className="size-4" strokeWidth={3} /></span>
          <h3 className="text-[15px] font-semibold text-night">Included in every plan</h3>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {P.included.map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-[12px] font-medium text-night">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-frame text-ocean"><Icon name={item.icon} className="size-3.5" /></span>
              {item.label}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-white">
        <div className="border-b border-line bg-frame px-5 py-3">
          <h3 className="text-[15px] font-semibold text-night">Add-ons</h3>
        </div>
        <div className="grid grid-cols-[1fr_82px_76px] gap-3 border-b border-line px-4 py-2 text-[9px] font-bold uppercase tracking-[0.06em] text-mute sm:grid-cols-[1fr_110px_110px] sm:px-5">
          <span>Add-on</span><span className="text-right">INR</span><span className="text-right">USD</span>
        </div>
        {P.addons.map((a) => (
          <div key={a.name} className="grid grid-cols-[1fr_82px_76px] items-center gap-3 border-b border-line px-4 py-3 text-[12px] last:border-0 sm:grid-cols-[1fr_110px_110px] sm:px-5">
            <span className="flex items-center gap-2 text-night">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-ice text-ocean"><Icon name={a.icon} className="size-3.5" /></span>
              {a.name}
            </span>
            <span className={`text-right ${currency === "inr" ? "font-semibold text-night" : "text-mute"}`}>{a.inr}</span>
            <span className={`text-right ${currency === "usd" ? "font-semibold text-night" : "text-mute"}`}>{a.usd}</span>
          </div>
        ))}
      </div>

      <details className="group mt-4 overflow-hidden rounded-2xl border border-line bg-white">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-[14px] font-semibold text-night [&::-webkit-details-marker]:hidden">
          Compare all features
          <ChevronDown className="size-5 transition-transform group-open:rotate-180" />
        </summary>
        <div className="overflow-x-auto border-t border-line">
          <table className="w-full min-w-[680px] border-collapse text-left text-[12px]">
            <thead>
              <tr className="bg-frame">
                <th className="px-4 py-3 font-sans text-[11px] text-mute">Feature</th>
                <th className="px-4 py-3 font-sans font-semibold text-night">Launch</th>
                <th className="px-4 py-3 font-sans font-semibold text-night">Grow · Most popular</th>
                <th className="px-4 py-3 font-sans font-semibold text-night">Scale</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-line">
                <th className="px-4 py-2.5 font-sans font-semibold text-night">Monthly</th>
                {P.plans.map((p) => <td key={p.name} className="px-4 py-2.5 text-slate">{p.monthly[currency]}</td>)}
              </tr>
              <tr className="border-t border-line">
                <th className="px-4 py-2.5 font-sans font-semibold text-night">Yearly</th>
                {P.plans.map((p) => <td key={p.name} className="px-4 py-2.5 text-slate">{p.yearly[currency]}</td>)}
              </tr>
              {P.compareGroups.map((group) => (
                <Fragment key={group.label}>
                  <tr className="border-t border-line bg-frame/60">
                    <th colSpan={4} className="px-4 py-2 font-sans text-[10px] font-bold uppercase tracking-[0.08em] text-mute">{group.label}</th>
                  </tr>
                  {group.rows.map((r) => (
                    <tr key={`${group.label}-${r.label}`} className="border-t border-line">
                      <th className="px-4 py-2.5 font-sans font-medium text-night">{r.label}</th>
                      <td className="px-4 py-2.5 text-slate">{r.launch}</td>
                      <td className="px-4 py-2.5 text-slate">{r.grow}</td>
                      <td className="px-4 py-2.5 text-slate">{r.scale}</td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      <p className="mx-auto mt-5 max-w-[900px] text-center text-[11.5px] leading-[18px] text-mute">{P.note}</p>
    </div>
  );
}
