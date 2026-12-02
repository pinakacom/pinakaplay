"use client";

import { useState } from "react";
import { SHOP_PAGE as S } from "@/content/shop-page";
import { SiteLink } from "../SiteLink";
import { Icon } from "../Icon";
import { asset } from "@/lib/sites";

const I = S.insights;

export function ShopInsights() {
  const [active, setActive] = useState(0);
  const segment = I.segments[active];
  const arcs = I.segments.slice(0, 4);
  let acc = 0;
  const stops = arcs.map((s) => {
    const start = acc;
    acc += s.pct ?? 0;
    return `${s.color} ${start}% ${acc}%`;
  }).join(", ");

  return (
    <section id="customer-insights" data-nav-section="customer-insights" className="section scroll-mt-20 bg-paper">
      <div className="container-x">
        <div className="reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[680px]">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E3F1F4] px-3 py-1.5 text-[11px] font-semibold text-night">
              <Icon name="users" className="size-3.5 text-[#E2583E]" /> {I.eyebrow}
            </span>
            <h2 className="h-section mt-4 text-night">{I.titleA} <span className="text-[#E2583E]">{I.titleB}</span></h2>
            <p className="mt-3 max-w-[600px] text-slate">{I.intro}</p>
          </div>
          <SiteLink href={I.cta.path} className="btn-dark h-11 shrink-0 px-5"><Icon name="calendar" className="size-4" /> {I.cta.label}</SiteLink>
        </div>

        <div className="ci-stage reveal">
        <div className="mt-10 grid items-center gap-4 lg:grid-cols-[280px_1fr_280px]">
          {/* sources */}
          <div className="flex flex-col gap-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-mute">1 · What we read</p>
            {I.sources.map((s, i) => (
              <div key={s.title} data-ci-in style={{ animationDelay: `${0.05 * i}s` }} className="flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#E3F1F4] text-night"><Icon name={s.icon} className="size-4" /></span>
                <span><span className="block text-[12.5px] font-semibold text-night">{s.title}</span><span className="block text-[10px] text-mute">{s.sub}</span></span>
              </div>
            ))}
          </div>

          {/* hub */}
          <div data-ci-in style={{ animationDelay: "0.15s" }} className="rounded-2xl border border-line bg-[#F6FAFB] p-4 shadow-[0_24px_60px_-40px_rgba(3,56,85,0.4)] md:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[12px] font-semibold text-night">Customer segments</p>
              <span className="text-[9px] font-medium text-mute">Last 90 days · sample</span>
            </div>
            <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
              <div className="relative size-36 shrink-0">
                <div className="ci-donut-conic absolute inset-0 rounded-full" style={{ background: `conic-gradient(${stops})` }} />
                <div key={segment.name} className="ci-swap absolute inset-3 flex flex-col items-center justify-center rounded-full bg-white text-center">
                  <span className="text-[26px] font-bold leading-none text-night">{segment.pct === null ? "Top 500" : `${segment.pct}%`}</span>
                  <span className="mt-1 text-[10px] text-mute">{segment.name}</span>
                </div>
              </div>
              <div className="flex w-full flex-col gap-1.5">
                {arcs.map((s, i) => (
                  <button key={s.name} type="button" onClick={() => setActive(i)} aria-pressed={active === i} className={`flex items-center gap-2 rounded-md px-1.5 py-1 text-[11px] transition-colors ${active === i ? "bg-white font-semibold text-night" : "text-slate hover:text-night"}`}>
                    <span className="size-2.5 rounded-full" style={{ background: s.color }} />
                    {s.name}
                    <b className="ml-auto font-mono text-[11px]">{s.pct}%</b>
                  </button>
                ))}
              </div>
            </div>
            <div key={segment.name} className="ci-swap mt-3 space-y-1.5">
              <div className="flex items-center gap-2 rounded-lg border border-line bg-white px-2.5 py-2 text-[10.5px]"><Icon name="sparkles" className="size-3.5 shrink-0 text-ocean" /><span><b>Insight:</b> {segment.insight}</span></div>
              <div className="flex items-center gap-2 rounded-lg bg-night px-2.5 py-2 text-[10.5px] text-white"><Icon name="arrow-right" className="size-3.5 shrink-0 text-ice" /><span><b>Action:</b> {segment.action}</span><span className="ml-auto rounded-full bg-[#7FE3B0] px-1.5 py-0.5 text-[8px] font-bold text-[#0B3B26]">LIVE</span></div>
            </div>
          </div>

          {/* targets */}
          <div className="flex flex-col gap-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-mute">3 · Who we target</p>
            {I.segments.map((s, i) => (
              <button key={s.name} type="button" onClick={() => setActive(i)} aria-pressed={active === i} data-ci-in style={{ animationDelay: `${0.1 + i * 0.05}s` }} className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${active === i ? "border-night bg-white shadow-[0_10px_24px_-18px_rgba(3,56,85,0.4)]" : "border-line bg-white hover:border-night/30"}`}>
                <span className="size-3.5 shrink-0 rounded-full" style={{ background: s.color }} />
                <span className="min-w-0"><span className="block text-[12px] font-semibold text-night">{s.name}</span><span className="block truncate text-[10px] text-mute">{s.play}</span></span>
              </button>
            ))}
          </div>
        </div>

        {/* markets */}
        <div className="mt-10">
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.1em] text-mute"><Icon name="globe" className="size-3.5" /> A playbook for every market</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {I.markets.map((m, i) => (
              <div key={m.label} data-ci-in style={{ animationDelay: `${0.1 + i * 0.1}s` }} className="group flex gap-3 rounded-2xl border border-line bg-white p-3 transition-shadow duration-300 hover:shadow-[0_14px_30px_rgba(3,56,85,0.12)]">
                <div className="relative size-24 shrink-0 overflow-hidden rounded-xl">
                  <img src={asset(m.image)} alt={m.alt} loading="lazy" className="size-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-105" />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/40 to-transparent" />
                </div>
                <div className="flex min-w-0 flex-col justify-center gap-1.5">
                  <p className="text-[9px] font-bold uppercase tracking-[0.08em] text-mute">{m.label}</p>
                  <p className="text-[13px] font-semibold leading-[18px] text-night">{m.line}</p>
                  <span className="w-fit rounded-full bg-[#E3F1F4] px-2 py-1 text-[9px] font-semibold text-night transition-colors duration-300 group-hover:bg-[#E4F6EC] group-hover:text-[#17734E]">{m.action}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* finds */}
        <div className="mt-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-mute">2 · What we find</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {I.finds.map((f, i) => (
              <div key={f.title} data-ci-in style={{ animationDelay: `${0.06 * i}s` }} className="rounded-2xl border border-line bg-white p-4">
                <span className="flex size-9 items-center justify-center rounded-lg bg-[#E3F1F4] text-night"><Icon name={f.icon} className="size-4" /></span>
                <p className="mt-3 text-[13px] font-semibold text-night">{f.title}</p>
                <p className="mt-1 text-[11px] text-mute">{f.text}</p>
                <p className="mt-2 font-mono text-[13px] font-bold text-ocean">{f.stat}</p>
              </div>
            ))}
          </div>
        </div>

        <p data-ci-in style={{ animationDelay: "0.2s" }} className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl bg-[#F6FAFB] px-4 py-3 text-[10.5px] font-medium text-slate">
          <span className="flex items-center gap-1.5"><Icon name="lock" className="size-3.5" /> Only opted-in customers</span>
          <span className="flex items-center gap-1.5"><Icon name="shield" className="size-3.5" /> Consent-first messaging</span>
          <span className="flex items-center gap-1.5"><Icon name="database" className="size-3.5" /> Your data, never used to train shared models</span>
          <span className="ml-auto text-[9.5px] text-mute">All figures illustrative</span>
        </p>
        </div>
      </div>
    </section>
  );
}
