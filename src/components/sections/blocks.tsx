import { ArrowRight, Check } from "lucide-react";
import type { Block, Chip, PageContent } from "@/content/types";
import { FloatChip } from "./visuals";
import { HeroGraphic } from "./hero-graphic";
import { Icon, IconTile } from "../Icon";
import { LeadForm } from "../forms/LeadForm";
import { Faq, NotchedCards, Steps } from "./home";
import { SiteLink } from "../SiteLink";
import { resolve, href, SITES, type SiteKey } from "@/lib/sites";
import { detailAccent } from "@/lib/detail-accents";
import { BooksExperts } from "../books/BooksExperts";

export function PageHero({ data, site, chips }: { data: PageContent["hero"]; site: SiteKey; chips: Chip[] }) {
  const meta = SITES[site];
  const accent = site === "group" ? "var(--color-ocean)" : meta.accent;
  return (
    <section className="bg-sand">
      <div className="container-x grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="eyebrow" style={{ color: accent }}>{data.eyebrow}</p>
          <h1 className="h-display mt-3 max-w-[640px] text-night">
            {data.titleA} <span className="text-mute">{data.titleB}</span>
          </h1>
          <p className="mt-5 max-w-[560px] text-[17px] text-slate">{data.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <SiteLink href={resolve(data.primary?.path ?? meta.primaryCta.path, site)} className="btn-primary h-11 px-5">{data.primary?.label ?? meta.primaryCta.label}</SiteLink>
            {data.secondary && <SiteLink href={resolve(data.secondary.path, site)} className="link-arrow text-night">{data.secondary.label} <ArrowRight className="size-4" /></SiteLink>}
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] overflow-hidden rounded-[28px]">
            <HeroGraphic site={site} className="size-full" />
          </div>
          {chips[0] && <FloatChip chip={chips[0]} accent={accent} className="absolute -bottom-5 left-4 sm:left-[-20px]" />}
          {chips[1] && <FloatChip chip={chips[1]} delay={1.5} className="absolute right-4 top-5 hidden sm:flex sm:right-[-16px]" />}
          <span className="absolute -right-3 -bottom-3 -z-0 hidden size-20 rounded-3xl lg:block" style={{ background: accent, opacity: 0.18 }} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

function Head({ eyebrow, title, intro, center = false, dark = false }: { eyebrow?: string; title: string; intro?: string; center?: boolean; dark?: boolean }) {
  return (
    <div className={`reveal ${center ? "mx-auto max-w-[680px] text-center" : "max-w-[680px]"}`}>
      {eyebrow && <p className={`eyebrow ${dark ? "text-ice" : "text-mute"}`}>{eyebrow}</p>}
      <h2 className={`h-section ${eyebrow ? "mt-3" : ""} ${dark ? "text-white" : "text-night"}`}>{title}</h2>
      {intro && <p className={`mt-4 ${dark ? "text-haze" : "text-slate"}`}>{intro}</p>}
    </div>
  );
}

export function Blocks({ blocks, site, offset = 0 }: { blocks: Block[]; site: SiteKey; offset?: number }) {
  // Alternate Paper and Sand for light blocks so sections stay distinct.
  let light = offset;
  return (
    <>
      {blocks.map((b, i) => {
        const darkBlock = b.type === "pillars" || b.type === "steps";
        const bg = darkBlock ? "" : (light++ % 2 === 0 ? "bg-paper" : "bg-sand");
        return <BlockView key={i} block={b} site={site} bg={bg} />;
      })}
    </>
  );
}

function BlockView({ block: b, site, bg }: { block: Block; site: SiteKey; bg: string }) {
  const meta = SITES[site];
  const tint = site === "group" ? "#C7FFFF" : meta.accentTint;
  switch (b.type) {
    case "features": {
      const cols = b.cols ?? 3;
      const grid = cols === 2 ? "md:grid-cols-2" : cols === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3";
      return (
        <section className={`section ${bg}`}>
          <div className="container-x">
            <Head eyebrow={b.eyebrow} title={b.title} intro={b.intro} />
            <div className={`mt-10 grid gap-4 ${grid}`}>
              {b.items.map((f, i) => {
                const inner = (
                  <>
                    <IconTile name={f.icon} bg={site === "group" ? tint : detailAccent(i).bg} color={site === "group" ? "var(--color-night)" : detailAccent(i).ink} />
                    <h3 className="mt-6 text-[18px] leading-6 text-night">{f.title}</h3>
                    <p className="mt-2 flex-1 text-[15px] text-slate">{f.text}</p>
                    {f.path && <span className="link-arrow mt-5 text-night">Learn more <ArrowRight className="size-4" /></span>}
                  </>
                );
                const cls = `reveal flex flex-col rounded-2xl border border-line bg-white p-6 ${f.path ? "transition-colors hover:border-night" : ""}`;
                return f.path ? (
                  <SiteLink key={f.title} href={resolve(f.path, site)} className={cls} style={{ transitionDelay: `${(i % 4) * 80}ms` }}>{inner}</SiteLink>
                ) : (
                  <div key={f.title} className={cls} style={{ transitionDelay: `${(i % 4) * 80}ms` }}>{inner}</div>
                );
              })}
            </div>
          </div>
        </section>
      );
    }
    case "industries": {
      return (
        <section className={`section ${bg}`}>
          <div className="container-x">
            <Head title={b.title} intro={b.intro} />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {b.items.map((it, i) => {
                const accent = detailAccent(i);
                return (
                  <article
                    key={it.title}
                    className="reveal rounded-2xl border border-line bg-white p-6"
                    style={{ transitionDelay: `${(i % 3) * 80}ms` }}
                  >
                    <span
                      className="inline-flex size-14 items-center justify-center rounded-2xl"
                      style={{ background: accent.bg, color: accent.ink }}
                    >
                      <Icon name={it.icon ?? "building"} className="size-7" />
                    </span>
                    <h3 className="mt-5 text-[20px] leading-7 text-night">{it.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-6 text-slate">{it.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      );
    }
    case "engagements": {
      return (
        <section className={`section ${bg}`}>
          <div className="container-x">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <Head title={b.title} intro={b.intro} />
              {b.note && (
                <div className="reveal rounded-2xl border border-line bg-white px-5 py-4 md:max-w-[280px]">
                  <p className="eyebrow text-mute">Start here</p>
                  <p className="mt-2 text-[14px] leading-6 text-slate">{b.note}</p>
                </div>
              )}
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {b.items.map((m, i) => {
                const accent = detailAccent(i);
                const featured = Boolean(m.featured);
                return (
                  <article
                    key={m.name}
                    className={`reveal flex flex-col rounded-2xl border p-6 ${featured ? "border-night bg-night" : "border-line bg-white"}`}
                    style={{ transitionDelay: `${i * 80}ms` }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className={`font-mono text-[11px] tracking-[0.08em] ${featured ? "text-haze" : "text-mute"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="inline-flex size-11 items-center justify-center rounded-xl"
                        style={featured ? { background: "rgba(255,255,255,0.12)", color: "var(--color-ice)" } : { background: accent.bg, color: accent.ink }}
                      >
                        <Icon name={m.icon} className="size-5" />
                      </span>
                    </div>
                    <h3 className={`mt-8 text-[20px] leading-7 ${featured ? "text-white" : "text-night"}`}>{m.name}</h3>
                    {m.text && <p className={`mt-3 text-[14px] leading-6 ${featured ? "text-white/70" : "text-slate"}`}>{m.text}</p>}
                    <div className={`mt-5 border-t pt-5 ${featured ? "border-white/15" : "border-line"}`}>
                      <p className={`eyebrow ${featured ? "text-haze" : "text-mute"}`}>How it&apos;s priced</p>
                      <p className={`mt-2 text-[15px] font-semibold leading-6 ${featured ? "text-white" : "text-night"}`}>{m.price}</p>
                    </div>
                    <div className="mt-auto pt-6">
                      <p className={`eyebrow ${featured ? "text-haze" : "text-mute"}`}>Best for</p>
                      <p className={`mt-2 text-[14px] leading-6 ${featured ? "text-white/80" : "text-slate"}`}>{m.bestFor}</p>
                    </div>
                    {m.tag && (
                      <span className={`pill mt-5 w-fit ${featured ? "bg-ice text-night" : "bg-shell text-night"}`}>{m.tag}</span>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      );
    }
    case "pillars":
      return (
        <section className="section bg-night">
          <div className="container-x">
            <Head title={b.title} intro={b.intro} dark />
            <div className="mt-12"><NotchedCards items={b.items} tone="ice" site={site} /></div>
          </div>
        </section>
      );
    case "steps":
      return <Steps titleA={b.titleA} highlight={b.highlight} intro={b.intro} items={b.items} />;
    case "chevrons":
      return (
        <section className={`section ${bg}`}>
          <div className="container-x">
            <Head title={b.title} intro={b.intro} />
            <ol className="notch-chevron mt-10 grid gap-2 md:grid-cols-4 md:gap-0">
              {b.items.map((s, i) => {
                const bgs = ["#E8FFFF", "#C7FFFF", "#007ABD", "#033855"];
                const light = i < 2;
                return (
                  <li key={s.title} className="reveal rounded-xl p-6 md:rounded-none md:px-9 md:py-7" style={{ background: bgs[Math.min(i, 3)], transitionDelay: `${i * 100}ms` }}>
                    <span className={`pill ${light ? "bg-white text-night" : "bg-ice text-night"}`}>Stage {i + 1}</span>
                    <h3 className={`mt-4 text-[18px] leading-6 ${light ? "text-night" : "text-white"}`}>{s.title}</h3>
                    <p className={`mt-2 text-[14px] leading-[22px] ${light ? "text-night/80" : "text-white/85"}`}>{s.text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      );
    case "checklist":
      return (
        <section className={`section ${bg}`}>
          <div className="container-x grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <Head title={b.title} intro={b.intro} />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {b.items.map((it, i) => (
                  <li key={it} className="reveal flex items-start gap-3 text-[15px] text-night">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full" style={site === "group" ? { background: "var(--color-night)", color: "#fff" } : { background: detailAccent(i).bg, color: detailAccent(i).ink }}><Check className="size-3" strokeWidth={3} /></span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
            {b.aside && (
              <aside className="reveal self-start rounded-2xl bg-night p-7 text-white">
                <h3 className="text-[20px] leading-7 text-white">{b.aside.title}</h3>
                <p className="mt-3 text-[15px] text-haze">{b.aside.text}</p>
              </aside>
            )}
          </div>
        </section>
      );
    case "table":
      return (
        <section className={`section ${bg}`}>
          <div className="container-x">
            <Head title={b.title} intro={b.intro} />
            <div className="reveal mt-10 overflow-x-auto rounded-2xl border border-line bg-white">
              <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="bg-frame">
                    {b.columns.map((c) => <th key={c} scope="col" className="px-5 py-3.5 font-sans text-[13px] font-semibold text-night">{c}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {b.rows.map((r, i) => (
                    <tr key={i} className="border-t border-line align-top">
                      {r.map((cell, j) => j === 0
                        ? <th key={j} scope="row" className="px-5 py-4 font-sans font-semibold text-night">{cell}</th>
                        : <td key={j} className="px-5 py-4 text-slate">{cell === "✓" ? <Check className="size-4 text-up" aria-label="Included" /> : cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {b.note && <p className="mt-4 text-[13px] text-mute">{b.note}</p>}
          </div>
        </section>
      );
    case "pricing": {
      const hasBadges = b.plans.some((p) => p.badge);
      return (
        <section className={`section ${bg}`}>
          <div className="container-x">
            <Head title={b.title} intro={b.intro} center />
            <div className={`mt-10 grid gap-4 ${b.cols === 2 ? "md:grid-cols-2" : b.plans.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
              {b.plans.map((p, i) => (
                <div key={p.name} className={`reveal flex flex-col rounded-2xl p-7 ${p.featured ? "bg-night text-white" : "border border-line bg-white"}`} style={{ transitionDelay: `${i * 80}ms` }}>
                  {hasBadges && (
                    <div className="mb-3 flex h-6 items-center">
                      {p.badge && <span className="pill bg-ice text-night">{p.badge}</span>}
                    </div>
                  )}
                  <h3 className={`text-[18px] leading-6 ${p.featured ? "text-white" : "text-night"}`}>{p.name}</h3>
                  <p className={`mt-4 font-sans text-[28px] font-semibold tracking-[-0.02em] ${p.featured ? "text-white" : "text-night"}`}>
                    {p.price}
                    {p.period && <span className={`ml-1 text-[14px] font-medium ${p.featured ? "text-haze" : "text-mute"}`}>{p.period}</span>}
                  </p>
                  {p.priceUsd && (
                    <p className={`mt-1 text-[14px] font-semibold ${p.featured ? "text-ice" : "text-slate"}`}>
                      {p.priceUsd}
                      {p.period && <span className={`ml-1 text-[12px] font-medium ${p.featured ? "text-haze" : "text-mute"}`}>{p.period}</span>}
                    </p>
                  )}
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
              ))}
            </div>
            {b.custom && (
              <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl border border-line bg-white p-6 md:flex-row md:items-center">
                <div className="max-w-[620px]">
                  <h3 className="text-[18px] text-night">{b.custom.title}</h3>
                  <p className="mt-1 text-[14px] text-slate">{b.custom.text}</p>
                </div>
                <SiteLink href={resolve(b.custom.cta.path, site)} className="btn-dark h-11 shrink-0 px-5">{b.custom.cta.label}</SiteLink>
              </div>
            )}
            {b.note && <p className="mt-5 text-center text-[13px] text-mute">{b.note}</p>}
            {b.addons && (
              <div className="mt-14">
                <h3 className="text-[22px] text-night">Add-ons</h3>
                <div className="mt-5 grid gap-3 md:grid-cols-3">
                  {b.addons.map((a) => (
                    <div key={a.name} className="rounded-xl bg-shell p-5">
                      <span className="pill bg-white text-night">{a.tag}</span>
                      <p className="mt-3 font-sans text-[16px] font-semibold text-night">{a.name}</p>
                      <p className="mt-1 text-[14px] text-slate">{a.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      );
    }
    case "faq":
      return <Faq items={b.items} title={b.title} />;
    case "experts":
      return <BooksExperts />;
    case "form":
      return (
        <section className={`section ${bg}`}>
          <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <Head title={b.title} intro={b.intro} />
              <ul className="mt-8 flex flex-col gap-3">
                {b.aside.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-[15px] text-night">
                    <Check className="mt-0.5 size-4 shrink-0 text-up" /> {a}
                  </li>
                ))}
              </ul>
            </div>
            <LeadForm fields={b.fields} submit={b.submit} subject={b.subject} site={site} />
          </div>
        </section>
      );
    case "stages":
      return (
        <section className={`section ${bg}`}>
          <div className="container-x">
            <Head title={b.title} intro={b.intro} />
            <div className="notch-chevron mt-10 grid gap-2 md:grid-cols-3 md:gap-0">
              {b.items.map((s, i) => (
                <article
                  key={s.name}
                  className="reveal flex flex-col rounded-xl p-7 md:rounded-none md:px-10"
                  style={{ background: ["#E8FFFF", "#C7FFFF", "#033855"][i], color: i === 2 ? "#fff" : "#033855", transitionDelay: `${i * 100}ms` }}
                >
                  <span className={`pill self-start ${i === 2 ? "bg-ice text-night" : "bg-white text-night"}`}>{s.message}</span>
                  <h3 className={`mt-4 text-[24px] ${i === 2 ? "text-white" : "text-night"}`}>{s.name}</h3>
                  <dl className="mt-4 grid grid-cols-2 gap-3 text-[13px]">
                    <div><dt className={i === 2 ? "text-haze" : "text-slate"}>Team size</dt><dd className="font-semibold">{s.size}</dd></div>
                    <div><dt className={i === 2 ? "text-haze" : "text-slate"}>Timeline</dt><dd className="font-semibold">{s.time}</dd></div>
                  </dl>
                  <p className={`mt-4 text-[14px] ${i === 2 ? "text-ice" : "text-slate"}`}>{s.who}</p>
                  <ul className="mt-5 flex flex-col gap-2 text-[14px]">
                    {s.includes.map((x) => <li key={x} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0" /> {x}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      );
    case "samples":
      return (
        <section className={`section ${bg}`}>
          <div className="container-x">
            <Head title={b.title} intro={b.intro} />
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {b.items.map((s, i) => (
                <article key={s.title} className="reveal flex flex-col rounded-2xl bg-frame p-4" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                  <div className="ui-card relative p-4">
                    <span className="pill absolute right-3 top-3 bg-frame text-mute">Sample</span>
                    <p className="font-sans text-[13px] font-semibold text-night">{s.title}</p>
                    <div className="mt-3 flex flex-col gap-1.5">
                      {(s.lines ?? ["", "", "", ""]).map((l, j) => (
                        <div key={j} className="flex items-center justify-between gap-3 border-b border-line pb-1.5 text-[12px] last:border-0">
                          {l ? (<><span className="text-slate">{l.split("|")[0]}</span><span className="font-mono text-night">{l.split("|")[1]}</span></>)
                             : <span className="h-2 rounded bg-shell" style={{ width: `${90 - j * 15}%` }} />}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="px-2 pb-2 pt-5">
                    <span className="pill bg-white text-night">{s.tag}</span>
                    <p className="mt-3 text-[14px] text-slate">{s.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      );
    case "timeline": {
      const span = 13;
      const tick = (w: number) => `${(w / span) * 100}%`;
      const toneCls = { ice: "bg-[#E8FFFF] text-night", mint: "bg-[#A8E6CF] text-night", night: "bg-night text-white" } as const;
      return (
        <section className="pb-24">
          <div className="container-x">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              {b.title ? <Head title={b.title} intro={b.intro} /> : <span className="hidden md:block" />}
              {b.cta && (
                <SiteLink href={resolve(b.cta.path, site)} className="btn-dark h-11 shrink-0 self-start px-5 md:self-auto">
                  {b.cta.label} <ArrowRight className="size-4" />
                </SiteLink>
              )}
            </div>

            <div className="reveal mt-6 hidden rounded-2xl bg-frame p-6 md:block">
              <div className="grid grid-cols-[190px_1fr] gap-4 border-b border-line pb-3">
                <span className="eyebrow text-mute">Sample plan</span>
                <div className="relative h-4">
                  {[0, 3, 6, 9, 13].map((w) => (
                    <span
                      key={w}
                      className="absolute top-0 whitespace-nowrap font-mono text-[11px] text-mute"
                      style={{ left: tick(w), transform: w === 0 ? undefined : w === span ? "translateX(-100%)" : "translateX(-50%)" }}
                    >
                      Wk {w}
                    </span>
                  ))}
                </div>
              </div>
              <ul className="flex flex-col">
                {b.items.map((row, rowIndex) => (
                  <li key={row.name} className="grid grid-cols-[190px_1fr] items-center gap-4 border-b border-line py-4 last:border-0">
                    <div>
                      <p className="text-[14px] font-semibold leading-5 text-night">{row.name}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-mute">{row.meta}</p>
                    </div>
                    <div className="relative h-9 rounded-md bg-shell">
                      {row.stages.map((s, stageIndex) => (
                        <span
                          key={s.label}
                          className={`tl-seg absolute top-1 flex h-7 items-center truncate rounded px-2 text-[11px] font-semibold ${toneCls[s.tone ?? "ice"]}`}
                          style={{ left: `calc(${tick(s.start)} + 2px)`, width: `calc(${tick(s.end - s.start)} - 4px)`, animationDelay: `${0.2 + rowIndex * 0.18 + stageIndex * 0.12}s` }}
                          title={`${s.label} · Wk ${s.start}–${s.end}`}
                        >
                          {s.label}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="mt-6 flex flex-col gap-3 md:hidden">
              {b.items.map((row) => (
                <li key={row.name} className="reveal rounded-2xl bg-frame p-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-[14px] font-semibold leading-5 text-night">{row.name}</p>
                    <span className="shrink-0 font-mono text-[11px] text-mute">{row.meta}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {row.stages.map((s) => (
                      <span key={s.label} className={`rounded px-2 py-1 text-[11px] font-semibold ${toneCls[s.tone ?? "ice"]}`}>
                        {s.label} · {s.start}–{s.end}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    }
    case "directory":
      return (
        <section className={`section ${bg}`}>
          <div className="container-x">
            <Head title={b.title} intro={b.intro} />
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {b.groups.map((g) => (
                <div key={g.category} className="reveal rounded-2xl border border-line bg-white p-6">
                  <h3 className="text-[18px] text-night">{g.category}</h3>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {g.items.map((it) => (
                      <li key={it.name} className="flex items-center justify-between gap-3 text-[14px]">
                        <span className="text-night">{it.name}{it.note && <span className="text-mute"> · {it.note}</span>}</span>
                        <span className={`pill ${it.status === "live" ? "bg-[#E3F4EC] text-up" : "bg-shell text-mute"}`}>{it.status === "live" ? "Live" : "Coming soon"}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case "callout":
      return (
        <section className={`section ${bg}`}>
          <div className="container-x">
            <div className="reveal flex flex-col items-start justify-between gap-6 rounded-3xl bg-night p-8 md:flex-row md:items-center md:p-12">
              <div className="max-w-[640px]">
                <h2 className="text-[26px] leading-8 text-white md:text-[30px] md:leading-9">{b.title}</h2>
                <p className="mt-3 text-haze">{b.text}</p>
              </div>
              <SiteLink href={resolve(b.cta.path, site)} className="btn-ice h-11 shrink-0 px-5">{b.cta.label} <ArrowRight className="size-4" /></SiteLink>
            </div>
          </div>
        </section>
      );
    case "prose":
      return (
        <section className={`section ${bg}`}>
          <div className="container-x max-w-[760px]">
            <h2 className="h-section text-night">{b.title}</h2>
            <div className="mt-6 flex flex-col gap-4 text-[16px] text-slate">
              {b.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
        </section>
      );
    case "related":
      return (
        <section className={`section ${bg}`}>
          <div className="container-x">
            <Head eyebrow="Also from Pinaka" title={b.title} />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {b.items.map((r) => (
                <SiteLink key={r.title} href={href(r.site, r.path)} className="reveal group flex flex-col rounded-2xl border border-line bg-white p-6 transition-colors hover:border-night">
                  <span className="h-1.5 w-10 rounded-full" style={{ background: SITES[r.site].accent }} />
                  <p className="eyebrow mt-5 text-mute">{SITES[r.site].name}</p>
                  <h3 className="mt-2 text-[19px] leading-7 text-night">{r.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] text-slate">{r.text}</p>
                  <span className="link-arrow mt-5 text-night">Explore <ArrowRight className="size-4" /></span>
                </SiteLink>
              ))}
            </div>
          </div>
        </section>
      );
  }
}

