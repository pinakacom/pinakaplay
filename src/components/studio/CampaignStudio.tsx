"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { STUDIO_PAGE as S } from "@/content/studio-page";
import { SiteLink } from "../SiteLink";
import { Icon } from "../Icon";

const C = S.campaignStudio;

function SpendCard({ active }: { active: number }) {
  const { rows } = C.spend;
  const R = 46;
  const circumference = 2 * Math.PI * R;
  let offset = 0;
  const current = rows[active] ?? rows[0];

  return (
    <div data-ci-in style={{ animationDelay: "0.1s" }} className="flex flex-col rounded-2xl border border-line bg-white p-4 shadow-[0_24px_50px_-40px_rgba(3,56,85,0.45)]">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[12.5px] font-bold text-night">{C.spend.title}</p>
        <span className="text-[10px] font-semibold text-mute">{C.spend.note}</span>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <div className="relative size-[118px] shrink-0 sm:size-[128px]">
          <svg viewBox="0 0 120 120" className="size-full" role="img" aria-label={`Sample spend split, ${current.name} ${current.value}% active`}>
            <circle cx="60" cy="60" r={R} fill="none" stroke="#EEF1F3" strokeWidth="16" />
            <g className="ci-donut">
              {rows.map((r, i) => {
                const dash = (r.value / 100) * circumference;
                const el = (
                  <circle
                    key={r.name}
                    cx="60"
                    cy="60"
                    r={R}
                    fill="none"
                    stroke={r.color}
                    strokeDasharray={`${dash} ${circumference - dash}`}
                    strokeDashoffset={-offset}
                    style={{ strokeWidth: i === active ? 26 : 18, transition: "stroke-width 250ms ease" }}
                  />
                );
                offset += dash;
                return el;
              })}
            </g>
          </svg>
          <div key={current.name} className="ci-swap absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-sans text-[24px] font-extrabold leading-none tracking-[-0.03em] text-night">{current.value}%</span>
            <span className="mt-0.5 line-clamp-1 max-w-[72px] text-[9.5px] font-semibold leading-3 text-mute">{current.name}</span>
          </div>
        </div>

        <ul className="flex min-w-0 flex-1 flex-col gap-1">
          {rows.map((r, i) => (
            <li key={r.name} className={`flex items-center gap-2 rounded px-1 text-[11.5px] transition-colors ${i === active ? "bg-frame font-semibold text-night" : "text-night"}`}>
              <span className="size-2 shrink-0 rounded-full" style={{ background: r.color }} />
              <span className="truncate">{r.name}</span>
              <span className="ml-auto font-mono font-semibold">{r.value}%</span>
            </li>
          ))}
        </ul>
      </div>

      <div key={`${current.name}-insight`} className="ci-swap mt-3 flex items-start gap-2 rounded-lg bg-frame px-2.5 py-2 text-[10.5px] leading-4 text-night">
        <Icon name="lightbulb" className="mt-0.5 size-3.5 shrink-0 text-ocean" />
        <span><span className="font-semibold">Insight:</span> {current.insight}</span>
      </div>
      <div key={`${current.name}-action`} className="ci-swap mt-1.5 flex items-center gap-2 rounded-lg bg-night px-2.5 py-2 text-[10.5px] leading-4 text-white">
        <Icon name="target" className="size-3.5 shrink-0 text-ice" />
        <span className="flex-1"><span className="font-semibold">Action:</span> {current.action}</span>
        <span className="shrink-0 rounded-full bg-[#0F9D7A] px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.08em] text-white">Live</span>
      </div>
    </div>
  );
}

export function CampaignStudio() {
  const rows = C.spend.rows;
  const [active, setActive] = useState(0);
  const [reset, setReset] = useState(0);
  const [shown, setShown] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setShown(true);
      setVisible(entry.isIntersecting);
    }, { threshold: 0, rootMargin: "0px 0px -20% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % rows.length), 3000);
    return () => window.clearInterval(id);
  }, [visible, reset, rows.length]);

  const pick = (i: number) => {
    setActive(i);
    setReset((r) => r + 1);
  };

  return (
    <section ref={ref} id="campaign-studio" data-nav-section="campaign-studio" className={`ci-stage section scroll-mt-20 border-t border-line bg-paper ${shown ? "is-in" : ""} ${visible ? "" : "io-out"}`}>
      <div className="container-x">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[760px]">
            <p className="eyebrow flex items-center gap-2 text-ocean">
              <Icon name="target" className="size-3.5" />
              {C.eyebrow}
            </p>
            <h2 className="h-section mt-3 text-night">
              {C.titleA} <span className="text-[#F26B4E]">{C.titleB}</span>
            </h2>
            <p className="mt-4 max-w-[640px] text-slate">{C.intro}</p>
          </div>
          <SiteLink href={C.cta.path} className="btn-dark h-11 shrink-0 self-start px-5 lg:self-auto">
            <Icon name="target" className="size-4" /> {C.cta.label}
          </SiteLink>
        </div>

        {/* Plan · spend · channels */}
        <div className="relative mt-10 grid items-start gap-4 lg:grid-cols-[0.95fr_1.1fr_0.95fr]">
          <span aria-hidden="true" className="ci-flow absolute left-[31.8%] top-1/2 hidden h-0.5 w-4 lg:block" />
          <span aria-hidden="true" className="ci-flow absolute right-[31.8%] top-1/2 hidden h-0.5 w-4 lg:block" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-mute">{C.plan.label}</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 lg:flex lg:flex-col">
              {C.plan.items.map((p, i) => (
                <li key={p.title} data-ci-in style={{ animationDelay: `${0.08 * i}s` }} className="flex items-start gap-3 rounded-xl border border-line bg-white p-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-ice text-night"><Icon name={p.icon} className="size-4" /></span>
                  <div>
                    <p className="text-[13px] font-semibold leading-5 text-night">{p.title}</p>
                    <p className="text-[11.5px] leading-4 text-slate">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <SpendCard active={active} />

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-mute">{C.run.label}</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 lg:flex lg:flex-col">
              {C.run.items.map((r, i) => (
                <li key={r.name} data-ci-in style={{ animationDelay: `${0.16 + i * 0.06}s` }} className="last:col-span-2 lg:last:col-auto">
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-pressed={i === active}
                    className={`flex w-full items-start gap-3 rounded-xl border bg-white p-3 text-left transition-all duration-300 hover:border-night/25 ${i === active ? "shadow-[0_12px_26px_-20px_rgba(3,56,85,0.55)]" : "border-line"}`}
                    style={{ borderColor: i === active ? r.color : undefined, transform: i === active ? "translateX(-4px)" : undefined }}
                  >
                    <span className="mt-0.5 size-2.5 shrink-0 rounded-full" style={{ background: r.color }} />
                    <div>
                      <p className="text-[13px] font-semibold leading-5 text-night">{r.name}</p>
                      <p className="text-[11.5px] leading-4 text-slate">{r.text}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Two lenses */}
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {C.lenses.map((l, i) => (
            <div key={l.title} data-ci-in style={{ animationDelay: `${0.05 + i * 0.1}s` }} className={`rounded-2xl p-5 ${l.tone === "peach" ? "bg-[#FFE9E1]" : "bg-[#EAF8FB]"}`}>
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-night"><Icon name={l.icon} className="size-5" /></span>
                <div>
                  <h3 className="text-[17px] leading-6 text-night">{l.title}</h3>
                  <p className="text-[11.5px] text-slate">{l.sub}</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {l.items.map((it) => (
                  <div key={it.title} className="flex items-start gap-2">
                    <Icon name={it.icon} className="mt-0.5 size-4 shrink-0 text-ocean" />
                    <div>
                      <p className="text-[12px] font-semibold text-night">{it.title}</p>
                      <p className="mt-0.5 text-[11.5px] leading-4 text-slate">{it.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Full funnel */}
        <div className="mt-12">
          <p className="eyebrow text-mute">{C.funnel.label}</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {C.funnel.items.map((f, i) => (
              <article key={f.title} data-ci-in style={{ animationDelay: `${[0.05, 0.15, 0.25][i] ?? 0}s` }} className="relative overflow-hidden rounded-2xl border border-line bg-white p-4">
                <span className="absolute inset-x-0 top-0 h-1" style={{ background: f.tone === "night" ? "#033855" : f.tone === "coral" ? "#F26B4E" : "#008173" }} />
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[10px] font-bold" style={{ color: f.tone === "night" ? "#033855" : f.tone === "coral" ? "#F26B4E" : "#008173" }}>{f.number}</span>
                    <h3 className="text-[17px] leading-6 text-night">{f.title}</h3>
                  </div>
                  <span className="text-right text-[10.5px] text-mute">{f.sub}</span>
                </div>
                <dl className="mt-3 flex flex-col gap-2.5">
                  {f.rows.map((r) => (
                    <div key={r.label} className="grid grid-cols-[16px_1fr] gap-2">
                      <Icon name={r.icon} className="mt-0.5 size-3.5 text-mute" />
                      <div>
                        <dt className="text-[9px] font-bold uppercase tracking-[0.08em] text-mute">{r.label}</dt>
                        <dd className="text-[11.5px] leading-4 text-night">{r.text}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
                {i < C.funnel.items.length - 1 && (
                  <span className="absolute -right-2.5 top-1/2 z-10 hidden size-5 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-mute md:flex">
                    <ArrowRight className="size-3" />
                  </span>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Test fast · find buyers */}
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <article data-ci-in style={{ animationDelay: "0.05s" }} className="rounded-2xl border border-line bg-white p-4 md:p-5">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF8FB] text-ocean"><Icon name="gauge" className="size-5" /></span>
              <div>
                <h3 className="text-[18px] leading-6 text-night">{C.test.title}</h3>
                <p className="text-[11.5px] text-slate">{C.test.sub}</p>
              </div>
            </div>

            <div className="relative mt-5 pb-3">
              <div className="grid grid-cols-8 gap-1.5" aria-hidden="true">
                {Array.from({ length: 24 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-8 rounded-md bg-[#EEF3F5] ${[3, 9, 14, 21].includes(i) ? "ab-t" : ""}`}
                    style={{ animationDelay: `${[0, 3, 1.5, 4.5][[3, 9, 14, 21].indexOf(i)] ?? 0}s` }}
                  />
                ))}
              </div>

              {[
                { label: "Summer", icon: "sparkles", left: "4%", top: 2, delay: "0s", color: "#8A5A12" },
                { label: "Men", icon: "users", left: "30%", top: 52, delay: "0.8s", color: "#033855" },
                { label: "Content-led", icon: "book-open", left: "58%", top: 8, delay: "1.6s", color: "#033855" },
                { label: "Free shipping", icon: "truck", left: "6%", top: 92, delay: "2.4s", color: "#033855" },
                { label: "Bundle", icon: "package", left: "44%", top: 96, delay: "3.2s", color: "#17734E" },
                { label: "UGC hook", icon: "camera", left: "52%", top: 56, delay: "4.0s", color: "#C2412A" },
                { label: "Story ad", icon: "clapperboard", left: "20%", top: 34, delay: "4.8s", color: "#033855" },
              ].map((c) => (
                <span
                  key={c.label}
                  className="ab-blink absolute z-10 hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-2 py-1 text-[10px] font-semibold shadow-[0_6px_16px_rgba(3,56,85,0.14)] sm:inline-flex"
                  style={{ left: c.left, top: c.top, color: c.color, animationDelay: c.delay }}
                >
                  <Icon name={c.icon} className="size-3" /> {c.label}
                </span>
              ))}

              <div className="ab-stay absolute -right-1 -top-3 z-20 hidden flex-col items-end gap-1 sm:flex">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white bg-[#FDE8E3] px-2 py-1 text-[10px] font-bold text-[#C2412A] shadow-[0_6px_16px_rgba(3,56,85,0.16)]"><Icon name="sparkles" className="size-3" /> Festive</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white bg-[#E3F1F4] px-2 py-1 text-[10px] font-bold text-night shadow-[0_6px_16px_rgba(3,56,85,0.16)]"><Icon name="users" className="size-3" /> Women</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white bg-[#E4F6EC] px-2 py-1 text-[10px] font-bold text-[#17734E] shadow-[0_6px_16px_rgba(3,56,85,0.16)]"><Icon name="tag" className="size-3" /> Discount-led</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1FA971] px-2 py-1 text-[10px] font-bold text-white shadow-[0_6px_16px_rgba(3,56,85,0.16)]"><Check className="size-3" strokeWidth={3} /> Winner · ROAS 4.2x</span>
              </div>
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[10.5px] font-semibold text-night">
              {C.test.formula.split(" = ")[0].split(" × ").map((f, i) => (
                <span key={f} className="flex items-center gap-1.5">
                  {i > 0 && <span className="text-mute">×</span>}
                  <span className="rounded-full bg-frame px-2.5 py-1">{f}</span>
                </span>
              ))}
              <span className="text-mute">=</span>
              <span className="rounded-full bg-night px-2.5 py-1 text-white">{C.test.formula.split(" = ")[1]}</span>
            </div>

            <ul className="mt-3 flex flex-col gap-1.5">
              {C.test.winners.map((w) => (
                <li key={w.text} className="flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-lg border border-line px-2.5 py-1.5 text-[11px]">
                  <Check className="size-3.5 shrink-0 text-up" strokeWidth={2.5} />
                  <span className="min-w-0 flex-1 text-night">{w.text}</span>
                  <span className="shrink-0 font-semibold text-up">{w.metric}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3">
              {C.test.stats.map((s) => (
                <div key={s.label}>
                  <p className="text-[22px] font-extrabold leading-none tracking-[-0.03em] text-night">{s.value}</p>
                  <p className="mt-1 text-[10.5px] text-mute">{s.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] leading-4 text-slate">{C.test.note}</p>
          </article>

          <article data-ci-in style={{ animationDelay: "0.15s" }} className="rounded-2xl border border-line bg-white p-4 md:p-5">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FFE9E1] text-[#D64B2A]"><Icon name="users" className="size-5" /></span>
              <div>
                <h3 className="text-[18px] leading-6 text-night">{C.audience.title}</h3>
                <p className="text-[11.5px] text-slate">{C.audience.sub}</p>
              </div>
            </div>

            <ul className="mt-4 flex flex-col gap-3">
              {C.audience.rows.map((r, i) => (
                <li key={r.label}>
                  <div className="flex items-baseline justify-between gap-2 text-[11.5px]">
                    <span className="text-night">{r.label}</span>
                    <span className="font-mono font-bold text-night">{r.value}</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-frame">
                    <span className="ci-bar block h-2 rounded-full" style={{ width: r.width, background: i === C.audience.rows.length - 1 ? "#F26B4E" : "#7EC8E3", animationDelay: `${i * 0.15}s` }} />
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.08em] text-mute">{C.audience.signalsLabel}</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {C.audience.signals.map((s) => (
                <li key={s} className="rounded-full bg-frame px-2.5 py-1 text-[10.5px] font-semibold text-night">{s}</li>
              ))}
            </ul>
          </article>
        </div>

        {/* What we test */}
        <div className="mt-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-mute">{C.whatWeTest.label}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
            {C.whatWeTest.items.map((t, i) => (
              <article key={t.title} data-ci-in style={{ animationDelay: `${0.08 * i}s` }} className="rounded-2xl border border-line bg-white p-4">
                <span className="flex size-9 items-center justify-center rounded-lg bg-[#EAF8FB] text-ocean"><Icon name={t.icon} className="size-4" /></span>
                <h3 className="mt-3 text-[15px] leading-5 text-night">{t.title}</h3>
                <p className="mt-1 text-[11.5px] leading-4 text-slate">{t.text}</p>
                <p className="mt-2 text-[12px] font-semibold text-up">{t.metric}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Weekly rhythm */}
        <div className="mt-8 rounded-2xl bg-night px-4 py-4 text-white md:px-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-ice">{C.weekly.label}</span>
            {C.weekly.steps.map((s, i) => (
              <span key={s} className="flex items-center gap-3">
                <span className="text-[12.5px] font-semibold md:text-[13.5px]">{s}</span>
                {i < C.weekly.steps.length - 1 && <ArrowRight className="size-3.5 text-haze" />}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-2 text-[11px] text-slate sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
          {C.guarantees.map((g) => (
            <span key={g} className="flex items-center gap-1.5">
              <Check className="size-3.5 shrink-0 text-up" strokeWidth={2.5} /> {g}
            </span>
          ))}
          <span className="text-mute sm:ml-auto">{C.disclaimer}</span>
        </div>
      </div>
    </section>
  );
}
