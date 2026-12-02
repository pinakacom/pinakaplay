import { ArrowRight, Check } from "lucide-react";
import { STUDIO_PAGE as S } from "@/content/studio-page";
import { SiteLink } from "../SiteLink";
import { Icon } from "../Icon";

const C = S.campaignStudio;

function SpendCard() {
  const { rows } = C.spend;
  const R = 46;
  const circumference = 2 * Math.PI * R;
  let offset = 0;

  return (
    <div className="flex flex-col rounded-2xl border border-line bg-white p-4 shadow-[0_24px_50px_-40px_rgba(3,56,85,0.45)]">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[12.5px] font-bold text-night">{C.spend.title}</p>
        <span className="text-[10px] font-semibold text-mute">{C.spend.note}</span>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <div className="relative size-[118px] shrink-0 sm:size-[128px]">
          <svg viewBox="0 0 120 120" className="size-full" role="img" aria-label="Sample spend split: Meta 45%, Google 30%, YouTube 15%, marketplaces 10%">
            <circle cx="60" cy="60" r={R} fill="none" stroke="#EEF1F3" strokeWidth="16" />
            {rows.map((r) => {
              const dash = (r.value / 100) * circumference;
              const el = (
                <circle
                  key={r.name}
                  cx="60"
                  cy="60"
                  r={R}
                  fill="none"
                  stroke={r.color}
                  strokeWidth="16"
                  strokeDasharray={`${dash} ${circumference - dash}`}
                  strokeDashoffset={-offset}
                  transform="rotate(-90 60 60)"
                />
              );
              offset += dash;
              return el;
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-sans text-[24px] font-extrabold leading-none tracking-[-0.03em] text-night">45%</span>
            <span className="mt-0.5 text-[10px] font-semibold text-mute">Meta</span>
          </div>
        </div>

        <ul className="flex min-w-0 flex-1 flex-col gap-1">
          {rows.map((r) => (
            <li key={r.name} className="flex items-center gap-2 text-[11.5px]">
              <span className="size-2 shrink-0 rounded-full" style={{ background: r.color }} />
              <span className="truncate text-night">{r.name}</span>
              <span className="ml-auto font-mono font-semibold text-night">{r.value}%</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg bg-frame px-2.5 py-2 text-[10.5px] leading-4 text-night">
        <Icon name="lightbulb" className="mt-0.5 size-3.5 shrink-0 text-ocean" />
        <span><span className="font-semibold">Insight:</span> {C.spend.insight}</span>
      </div>
      <div className="mt-1.5 flex items-center gap-2 rounded-lg bg-night px-2.5 py-2 text-[10.5px] leading-4 text-white">
        <Icon name="target" className="size-3.5 shrink-0 text-ice" />
        <span className="flex-1"><span className="font-semibold">Action:</span> {C.spend.action}</span>
        <span className="shrink-0 rounded-full bg-[#0F9D7A] px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.08em] text-white">Live</span>
      </div>
    </div>
  );
}

export function CampaignStudio() {
  return (
    <section id="campaign-studio" data-nav-section="campaign-studio" className="section scroll-mt-20 border-t border-line bg-paper">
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
        <div className="mt-10 grid items-start gap-4 lg:grid-cols-[0.95fr_1.1fr_0.95fr]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-mute">{C.plan.label}</p>
            <ul className="mt-3 flex flex-col gap-2">
              {C.plan.items.map((p) => (
                <li key={p.title} className="flex items-start gap-3 rounded-xl border border-line bg-white p-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-ice text-night"><Icon name={p.icon} className="size-4" /></span>
                  <div>
                    <p className="text-[13px] font-semibold leading-5 text-night">{p.title}</p>
                    <p className="text-[11.5px] leading-4 text-slate">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <SpendCard />

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-mute">{C.run.label}</p>
            <ul className="mt-3 flex flex-col gap-2">
              {C.run.items.map((r) => (
                <li key={r.name} className="flex items-start gap-3 rounded-xl border border-line bg-white p-3">
                  <span className="mt-0.5 size-2.5 shrink-0 rounded-full" style={{ background: r.color }} />
                  <div>
                    <p className="text-[13px] font-semibold leading-5 text-night">{r.name}</p>
                    <p className="text-[11.5px] leading-4 text-slate">{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Two lenses */}
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {C.lenses.map((l) => (
            <div key={l.title} className={`rounded-2xl p-5 ${l.tone === "peach" ? "bg-[#FFE9E1]" : "bg-[#EAF8FB]"}`}>
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-night"><Icon name={l.icon} className="size-5" /></span>
                <div>
                  <h3 className="text-[17px] leading-6 text-night">{l.title}</h3>
                  <p className="text-[11.5px] text-slate">{l.sub}</p>
                </div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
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
              <article key={f.title} className="relative overflow-hidden rounded-2xl border border-line bg-white p-4">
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
          <article className="rounded-2xl border border-line bg-white p-4 md:p-5">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF8FB] text-ocean"><Icon name="gauge" className="size-5" /></span>
              <div>
                <h3 className="text-[18px] leading-6 text-night">{C.test.title}</h3>
                <p className="text-[11.5px] text-slate">{C.test.sub}</p>
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <div className="grid flex-1 grid-cols-4 gap-1.5" aria-hidden="true">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span key={i} className={`flex h-9 items-center justify-center rounded ${i === 5 ? "bg-[#008173]" : "bg-frame"}`}>
                    {i === 5 && <Check className="size-4 text-white" strokeWidth={3} />}
                  </span>
                ))}
              </div>
              <div className="hidden w-[92px] shrink-0 flex-col justify-center gap-1.5 text-[10px] font-semibold text-mute sm:flex">
                <span className="text-[#F26B4E]">Festive</span>
                <span>Women</span>
                <span>Discount-led</span>
                <span className="text-up">Winner · ROAS 4.2x</span>
              </div>
            </div>

            <p className="mt-3 rounded-lg bg-frame px-2.5 py-2 text-center text-[11px] font-semibold text-night">{C.test.formula}</p>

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

          <article className="rounded-2xl border border-line bg-white p-4 md:p-5">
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
                    <span className="block h-2 rounded-full" style={{ width: r.width, background: i === C.audience.rows.length - 1 ? "#F26B4E" : "#7EC8E3" }} />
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
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {C.whatWeTest.items.map((t) => (
              <article key={t.title} className="rounded-2xl border border-line bg-white p-4">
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
