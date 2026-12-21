import { ArrowRight, ChevronDown, Plus } from "lucide-react";
import Image from "next/image";
import type { HomeContent, Feature, Chip } from "@/content/types";
import type { ImgKey } from "@/content/images";
import { HeroCollage } from "./visuals";
import { Icon, IconTile } from "../Icon";
import { HeroCard } from "../motion/HeroCard";
import { LeadInline } from "../forms/LeadInline";
import { SiteLink } from "../SiteLink";
import { resolve, SITES, type SiteKey } from "@/lib/sites";
import { asset } from "@/lib/sites";
import { detailAccent } from "@/lib/detail-accents";

export function Hero({ data, site, chips }: { data: HomeContent["hero"]; site: SiteKey; chips: Chip[] }) {
  const meta = SITES[site];
  return (
    <section className="bg-sand">
      <div className="container-x grid items-center gap-12 pb-24 pt-16 md:pt-24 lg:grid-cols-[0.88fr_1.12fr] lg:pb-32">
        <div>
          {data.eyebrow && <p className="eyebrow" style={{ color: site === "group" ? "var(--color-ocean)" : meta.accent }}>{data.eyebrow}</p>}
          <h1 className="h-display mt-3 text-night">
            {data.titleA} <span className="text-mute">{data.titleB}</span>
          </h1>
          <p className="mt-5 max-w-[460px] text-slate">{data.intro}</p>
          <LeadInline site={site} buttonLabel={meta.primaryCta.label} />
          <SiteLink href={resolve(data.secondary?.path ?? meta.secondaryCta.path, site)} className="link-arrow mt-6 text-night">
            {data.secondary?.label ?? meta.secondaryCta.label} <ArrowRight className="size-4" />
          </SiteLink>
        </div>
        <HeroCollage chips={chips} site={site}>
          <HeroCard card={data.card} />
        </HeroCollage>
      </div>
    </section>
  );
}

export function Marquee({ data }: { data: HomeContent["marquee"] }) {
  const items = [...data.items, ...data.items];
  return (
    <section className="border-b border-line bg-paper py-10" aria-label={data.label}>
      <p className="text-center font-sans text-sm font-semibold text-night">{data.label}</p>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <ul className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
          {items.map((it, i) => (
            <li key={it + i} aria-hidden={i >= data.items.length} className="whitespace-nowrap font-sans text-[20px] font-semibold tracking-[-0.02em] text-mute">
              {it}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function NotchedCards({ items, tone, site }: { items: Feature[]; tone: "ice" | "night"; site: SiteKey }) {
  const ice = tone === "ice";
  return (
    <div className="notch-chevron grid gap-2 md:grid-cols-4 md:gap-0">
      {items.map((f, i) => {
        const inner = (
          <>
            <span className={`inline-flex size-11 items-center justify-center rounded-lg ${site === "group" ? ice ? "bg-night text-ice" : "bg-ice text-night" : ""}`} style={site === "group" ? undefined : { background: detailAccent(i).bg, color: detailAccent(i).ink }}>
              <Icon name={f.icon} className="size-[22px]" />
            </span>
            <h3 className={`mt-6 text-[18px] leading-6 ${ice ? "text-night" : "text-white"}`}>{f.title}</h3>
            <p className={`mt-2 text-[14px] leading-[22px] ${ice ? "text-night/75" : "text-haze"}`}>{f.text}</p>
          </>
        );
        const cls = `reveal block rounded-xl p-6 md:rounded-none md:px-8 md:py-7 ${ice ? "bg-ice" : "bg-night"} ${i === 0 ? "md:rounded-l-xl" : ""} ${i === items.length - 1 ? "md:rounded-r-xl" : ""}`;
        return f.path ? (
          <SiteLink key={f.title} href={resolve(f.path, site)} className={`${cls} transition-transform hover:-translate-y-1`} style={{ transitionDelay: `${i * 100}ms` }}>{inner}</SiteLink>
        ) : (
          <div key={f.title} className={cls} style={{ transitionDelay: `${i * 100}ms` }}>{inner}</div>
        );
      })}
    </div>
  );
}

export function Pillars({ data, site, eyebrow, cta }: { data: HomeContent["pillars"]; site: SiteKey; eyebrow?: string; cta?: { label: string; path: string } }) {
  return (
    <section className="section bg-night text-white">
      <div className="container-x">
        <div className="reveal max-w-[760px]">
          {eyebrow && <p className="eyebrow text-ice">{eyebrow}</p>}
          <h2 className={`h-section text-white ${eyebrow ? "mt-3" : ""}`}>
            {data.titleA} <span className="text-glow">{data.highlight}</span>{data.titleB ? ` ${data.titleB}` : ""}
          </h2>
          <p className="mt-5 max-w-[600px] text-haze">{data.intro}</p>
          {cta && (
            <div className="mt-7">
              <SiteLink href={resolve(cta.path, site)} className="btn-ice h-11 px-5">{cta.label} <ArrowRight className="size-4" /></SiteLink>
            </div>
          )}
        </div>
        {site === "labs" && (
          <div className="reveal mt-8">
            <span className="hwd-line block h-0.5 w-full origin-left bg-ice/80" />
          </div>
        )}
        <div className="mt-12">
          <NotchedCards items={data.items} tone="ice" site={site} />
        </div>
        <ChevronGraphic />
      </div>
    </section>
  );
}

/** Large faded chevrons from the logo — used once per page. */
export function ChevronGraphic() {
  return (
    <div className="relative mt-14 hidden h-[220px] overflow-hidden rounded-3xl bg-night-deep md:block" aria-hidden="true">
      <Image src={asset("/brand/pinaka-mark-official-dark.png")} alt="" width={420} height={408} className="absolute -right-10 top-1/2 w-[420px] -translate-y-1/2 opacity-90" />
      <Image src={asset("/brand/pinaka-mark-official-dark.png")} alt="" width={420} height={408} className="absolute right-[260px] top-1/2 w-[300px] -translate-y-1/2 opacity-30" />
      <div className="absolute left-10 top-1/2 max-w-[420px] -translate-y-1/2">
        <p className="eyebrow text-ice">Pinaka Play</p>
        <p className="mt-3 font-sans text-[26px] font-semibold leading-8 tracking-[-0.02em] text-white">Build. Sell. Grow. Run. <span className="text-glow">One partner.</span></p>
      </div>
    </div>
  );
}

export function Diagram({ data, site }: { data: HomeContent["diagram"]; site: SiteKey }) {
  return (
    <section className="section bg-paper">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal">
            <h2 className="h-section text-mute">
              {data.titleA} <span className="text-night">{data.titleB}</span>
            </h2>
            <p className="mt-5 max-w-[480px] text-slate">{data.intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <SiteLink href={resolve(data.primary.path, site)} className="btn-dark">{data.primary.label}</SiteLink>
              <SiteLink href={resolve(data.secondary.path, site)} className="link-arrow text-night">{data.secondary.label} <ArrowRight className="size-4" /></SiteLink>
            </div>
          </div>
          <Dial center={data.center} inputs={data.inputs} />
        </div>
        <div className="mt-16">
          <NotchedCards items={data.cards} tone="night" site={site} />
        </div>
      </div>
    </section>
  );
}

function Dial({ center, inputs }: { center: string; inputs: string[] }) {
  const pos = [
    { left: "50%", top: "4%" },
    { left: "84%", top: "64%" },
    { left: "16%", top: "64%" },
  ];
  return (
    <div className="frame relative aspect-square w-full max-w-[520px] justify-self-center" role="img" aria-label={`${inputs.join(", ")} combine into ${center}`}>
      <div className="absolute inset-[8%] animate-spin-slow rounded-full border border-dashed border-mute/40" />
      <div className="absolute inset-[18%] rounded-full border border-line bg-white" />
      <div className="absolute inset-[30%] rounded-full border border-line" />
      <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" aria-hidden="true">
        {[[50, 8], [84, 64], [16, 64]].map(([x, y]) => (
          <line key={x} x1={x} y1={y} x2="50" y2="50" stroke="#99E5F0" strokeWidth="0.5" strokeDasharray="1.5 1.5" />
        ))}
      </svg>
      <div className="absolute left-1/2 top-1/2 flex size-[28%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-night text-center">
        <Image src={asset("/brand/pinaka-mark-official-dark.png")} alt="" width={32} height={31} className="size-8" />
        <span className="mt-1 px-2 font-sans text-[11px] font-semibold leading-tight text-white">{center}</span>
      </div>
      {inputs.map((label, i) => (
        <span
          key={label}
          className="absolute -translate-x-1/2 -translate-y-1/2 animate-pulse-soft rounded-md border border-line bg-white px-2.5 py-1.5 font-sans text-[12px] font-semibold text-night shadow-[0_1px_0_#E3E5F0]"
          style={{ ...pos[i], animationDelay: `${i * 0.66}s` }}
        >
          {label}
        </span>
      ))}
    </div>
  );
}

export function Steps({ titleA, highlight, intro, items }: { titleA: string; highlight: string; intro?: string; items: { title: string; text: string }[] }) {
  return (
    <section className="section bg-night text-white">
      <div className="container-x grid gap-12 lg:grid-cols-2">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="h-section text-white">{titleA} <span className="text-glow">{highlight}</span></h2>
          {intro && <p className="mt-5 max-w-[440px] text-haze">{intro}</p>}
        </div>
        <ol className="flex flex-col">
          {items.map((s, i) => (
            <li key={s.title} className="reveal relative py-8" style={{ transitionDelay: `${i * 80}ms` }}>
              {i > 0 && (
                <span className="absolute inset-x-0 top-0 flex items-center" aria-hidden="true">
                  <span className="h-px flex-1 bg-night-line" />
                  <ChevronDown className="mx-2 size-4 text-haze" />
                  <span className="h-px flex-1 bg-night-line" />
                </span>
              )}
              <span className="pill bg-ice text-night">Step {i + 1}</span>
              <h3 className="mt-3 text-[20px] leading-7 text-white">{s.title}</h3>
              <p className="mt-2 max-w-[480px] text-[15px] text-haze">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Proof({ data, site }: { data: HomeContent["proof"]; site: SiteKey }) {
  return (
    <section className="section bg-paper">
      <div className="container-x">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[620px]">
            <p className="eyebrow text-mute">{data.eyebrow}</p>
            <h2 className="h-section mt-3 text-night">{data.title}</h2>
            <p className="mt-4 text-slate">{data.intro}</p>
          </div>
          <SiteLink href={resolve(data.link.path, site)} className="link-arrow shrink-0 text-night">{data.link.label} <ArrowRight className="size-4" /></SiteLink>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {data.items.map((p, i) => (
            <SiteLink key={p.title} href={resolve(p.path, site)} className="reveal group flex flex-col rounded-2xl bg-sand p-6 transition-colors hover:bg-shell" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="pill self-start bg-white text-mute">{p.tag}</span>
              <h3 className="mt-6 text-[20px] leading-7 text-night">{p.title}</h3>
              <p className="mt-2 flex-1 text-[15px] text-slate">{p.text}</p>
              <span className="link-arrow mt-6 text-night">Read the plan <ArrowRight className="size-4" /></span>
            </SiteLink>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ items, title = "Questions, answered." }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="section bg-paper">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 className="h-section text-night">{title}</h2>
        <div className="divide-y divide-line border-y border-line">
          {items.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-sans text-[17px] font-semibold text-night [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="size-5 shrink-0 text-mute transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="mt-3 max-w-[640px] text-[15px] text-slate">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const TILE_BG = ["#C7FFFF", "#FFDEDF", "#E4F5C6"];

export function Trust({ items, title = "Safe, private, and", highlight = "built to be trusted." }: { items: Feature[]; title?: string; highlight?: string }) {
  return (
    <section className="section bg-sand">
      <div className="container-x">
        <h2 className="h-section reveal text-night">{title} <span className="text-mute">{highlight}</span></h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {items.map((t, i) => (
            <div key={t.title} className="reveal rounded-2xl bg-shell p-6" style={{ transitionDelay: `${i * 80}ms` }}>
              <IconTile name={t.icon} bg={TILE_BG[i % 3]} />
              <h3 className="mt-6 text-[18px] leading-6 text-night">{t.title}</h3>
              <p className="mt-2 text-[14px] text-slate">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ title, sub, site }: { title: string; sub: string; site: SiteKey }) {
  const meta = SITES[site];
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#03293E_0%,#033855_45%,#2E6E8E_100%)] text-white">
      <svg className="absolute bottom-0 left-1/2 h-5 w-24 -translate-x-1/2 text-night-deep" viewBox="0 0 96 20" aria-hidden="true">
        <path d="M0 20h96L52 2a6 6 0 0 0-8 0Z" fill="currentColor" />
      </svg>
      <Image src={asset("/brand/pinaka-mark-official-dark.png")} alt="" width={360} height={350} className="pointer-events-none absolute -right-16 bottom-[-60px] w-[360px] opacity-25" aria-hidden="true" />
      <div className="container-x relative py-20 text-center md:py-28">
        <h2 className="h-section mx-auto max-w-[720px] text-white">{title}</h2>
        <p className="mx-auto mt-4 max-w-[520px] text-ice">{sub}</p>
        <div className="mx-auto mt-8 max-w-[520px]">
          <LeadInline site={site} buttonLabel={meta.primaryCta.label} dark />
        </div>
        <SiteLink href={resolve(meta.secondaryCta.path, site)} className="btn mt-5 border border-white/35 bg-transparent text-white hover:border-white hover:bg-white/10">{meta.secondaryCta.label}</SiteLink>
      </div>
    </section>
  );
}
