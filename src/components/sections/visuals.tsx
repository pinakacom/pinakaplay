import type { ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";
import type { Chip, SiteExtras, Spotlight as SpotlightData } from "@/content/types";
import { IMG, px, type ImgKey } from "@/content/images";
import { HeroGraphic } from "./hero-graphic";
import { Icon } from "../Icon";
import { SiteLink } from "../SiteLink";
import { href, resolve, SITES, type SiteKey } from "@/lib/sites";
import { detailAccent } from "@/lib/detail-accents";

/** Open-source photo (Pexels CDN) with responsive sizes. */
export function Photo({ k, className = "", sizes = "(min-width: 1024px) 50vw, 100vw", eager = false }: { k: ImgKey; className?: string; sizes?: string; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={px(k, 1200)}
      srcSet={`${px(k, 600)} 600w, ${px(k, 1200)} 1200w, ${px(k, 1800)} 1800w`}
      sizes={sizes}
      alt={IMG[k].alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`block size-full object-cover ${className}`}
    />
  );
}

/** Small floating UI object laid over photos. */
export function FloatChip({ chip, className = "", delay = 0, accent }: { chip: Chip; className?: string; delay?: number; accent?: string }) {
  return (
    <div
      className={`pointer-events-none flex animate-float items-center gap-3 rounded-xl border border-line bg-white/95 px-3.5 py-2.5 shadow-[0_8px_24px_-12px_rgba(3,56,85,0.35)] backdrop-blur ${className}`}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <span className="inline-flex size-8 items-center justify-center rounded-lg text-white" style={{ background: accent ?? "var(--color-night)" }}>
        <Icon name={chip.icon} className="size-4" />
      </span>
      <span className="leading-tight">
        <span className="block font-sans text-[13px] font-semibold text-night">{chip.label}</span>
        <span className="block text-[11.5px] text-slate">{chip.sub}</span>
      </span>
    </div>
  );
}

/** Hero visual: lifestyle photo with the animated product object and floating chips over it. */
export function HeroCollage({ chips, site, children }: { chips: Chip[]; site: SiteKey; children?: ReactNode }) {
  const accent = site === "group" ? "var(--color-ocean)" : SITES[site].accent;
  return (
    <div className="relative">
      <div className="relative ml-auto aspect-[4/5] w-full overflow-hidden rounded-[28px] sm:aspect-[5/4] lg:aspect-[4/5] lg:w-[82%]">
        <HeroGraphic site={site} className="size-full" />
      </div>
      {chips[0] && <FloatChip chip={chips[0]} accent={accent} className="absolute right-3 top-5 sm:right-[-12px]" />}
      {chips[1] && <FloatChip chip={chips[1]} delay={1.2} className="absolute left-3 top-[38%] hidden sm:flex lg:left-[4%]" />}
      {children && <div className="relative -mt-24 w-full sm:-mt-40 lg:absolute lg:bottom-[-48px] lg:left-[-40px] lg:mt-0 lg:w-[66%]">{children}</div>}
      {chips[2] && <FloatChip chip={chips[2]} delay={2.4} accent="var(--color-up)" className="absolute bottom-6 right-4 hidden lg:flex" />}
    </div>
  );
}

/** Group home: the five ways in, as photo cards. */
export function BusinessBento({ data }: { data: NonNullable<SiteExtras["showcase"]> }) {
  return (
    <section className="section bg-paper">
      <div className="container-x">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[640px]">
            <p className="eyebrow text-ocean">{data.eyebrow}</p>
            <h2 className="h-section mt-3 text-night">{data.title}</h2>
            <p className="mt-4 text-slate">{data.intro}</p>
          </div>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-6">
          {data.items.map((it, i) => {
            const meta = SITES[it.site];
            const accent = it.title.includes("Launchpad") ? "var(--color-launchpad)" : meta.accent;
            const wide = i < 2;
            return (
              <SiteLink
                key={it.title}
                href={href(it.site, it.path)}
                className={`reveal group relative flex min-h-[420px] flex-col overflow-hidden rounded-3xl bg-night text-white ${wide ? "md:col-span-3" : "md:col-span-2"}`}
                style={{ transitionDelay: `${(i % 3) * 90}ms` }}
              >
                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                  <Photo k={it.img} sizes="(min-width: 768px) 50vw, 100vw" />
                </div>
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,56,85,0.05)_20%,rgba(3,56,85,0.92)_78%)]" />
                <div className="relative mt-auto p-7">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl text-white" style={{ background: accent }}>
                    <Icon name={it.icon} className="size-5" />
                  </span>
                  <p className="eyebrow mt-5 text-ice">{it.site === "labs" && it.title.includes("Launchpad") ? "Pinaka Labs" : meta.name}</p>
                  <h3 className="mt-2 text-[24px] leading-[30px] text-white">{it.title}</h3>
                  <p className="mt-2 max-w-[420px] text-[15px] text-white/80">{it.text}</p>
                  <span className="link-arrow mt-5 text-white">Explore <ArrowRight className="size-4" /></span>
                </div>
              </SiteLink>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Animated pipeline: nodes joined by tracks with moving dots. */
export function FlowDiagram({ data, site }: { data: SiteExtras["flow"]; site: SiteKey }) {
  const accent = site === "group" ? "var(--color-ocean)" : SITES[site].accent;
  return (
    <section className="section bg-sand">
      <div className="container-x">
        <div className="reveal mx-auto max-w-[700px] text-center">
          <p className="eyebrow text-mute">{data.eyebrow}</p>
          <h2 className="h-section mt-3 text-night">{data.title}</h2>
          <p className="mt-4 text-slate">{data.intro}</p>
        </div>
        <div className="relative mt-14 grid gap-4 md:grid-cols-4 md:gap-0" role="list">
          {data.nodes.map((n, i) => (
            <div key={n.label} role="listitem" className="reveal relative flex md:flex-col md:items-center" style={{ transitionDelay: `${i * 120}ms` }}>
              {i < data.nodes.length - 1 && (
                <span className="flow-track absolute left-[27px] top-14 h-[calc(100%-24px)] w-px md:left-[calc(50%+56px)] md:top-[44px] md:h-px md:w-[calc(100%-112px)]" aria-hidden="true">
                  <span className="flow-dot" style={{ background: accent, animationDelay: `${i * 0.6}s` }} />
                </span>
              )}
              <div className="relative z-10 flex size-[56px] shrink-0 items-center justify-center rounded-2xl border border-line shadow-[0_6px_20px_-12px_rgba(3,56,85,0.4)] md:size-[88px] md:rounded-3xl" style={site === "group" ? { background: "#fff", color: "var(--color-night)" } : { background: detailAccent(i).bg, color: detailAccent(i).ink }}>
                <Icon name={n.icon} className="size-6 md:size-8" />
                <span className="absolute -right-1.5 -top-1.5 inline-flex size-6 items-center justify-center rounded-full font-sans text-[11px] font-semibold text-white" style={{ background: site === "group" ? accent : detailAccent(i).ink }}>{i + 1}</span>
              </div>
              <div className="ml-5 pb-6 md:ml-0 md:mt-5 md:px-4 md:text-center">
                <h3 className="text-[18px] leading-6 text-night">{n.label}</h3>
                <p className="mt-1.5 text-[14px] text-slate">{n.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Industries as icon cards over a quiet, non-human photo texture. */
export function IndustriesGrid({ data, site }: { data: SiteExtras["industries"]; site: SiteKey }) {
  return (
    <section className="section bg-paper relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] opacity-[0.08] [mask-image:radial-gradient(115%_100%_at_100%_50%,#000_25%,transparent_72%)] lg:block">
        <Photo k="warehouseBoxes" sizes="50vw" />
      </div>
      <div className="container-x relative">
        <div className="reveal max-w-[680px]">
          <p className="eyebrow text-mute">{data.eyebrow}</p>
          <h2 className="h-section mt-3 text-night">{data.title}</h2>
          <p className="mt-4 text-slate">{data.intro}</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((it, i) => {
            const accent = detailAccent(i);
            const body = (
              <>
                <span className="inline-flex size-14 items-center justify-center rounded-2xl" style={{ background: accent.bg, color: accent.ink }}>
                  <Icon name={it.icon ?? "sparkles"} className="size-7" />
                </span>
                <h3 className="mt-5 flex items-center gap-2 text-[20px] leading-7 text-night">
                  {it.title} {it.path && <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />}
                </h3>
                <p className="mt-1.5 text-[14px] text-slate">{it.text}</p>
              </>
            );
            const cls = "reveal group block rounded-2xl border border-line bg-white p-6 transition-colors hover:border-night";
            return it.path ? (
              <SiteLink key={it.title} href={resolve(it.path, site)} className={cls} style={{ transitionDelay: `${(i % 3) * 90}ms` }}>{body}</SiteLink>
            ) : (
              <div key={it.title} className={cls} style={{ transitionDelay: `${(i % 3) * 90}ms` }}>{body}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Image + text split with a floating object, Shopify-style supporting graphic. */
export function Spotlight({ data, site, flip = false, tone = "sand" }: { data: SpotlightData; site: SiteKey; flip?: boolean; tone?: "sand" | "paper" | "night" }) {
  const dark = tone === "night";
  const accent = site === "group" ? "var(--color-ocean)" : SITES[site].accent;
  return (
    <section className={`section ${dark ? "bg-night" : tone === "paper" ? "bg-paper" : "bg-sand"}`}>
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className={`reveal relative ${flip ? "lg:order-2" : ""}`}>
          <div className="aspect-[4/3] overflow-hidden rounded-[28px]">
            <Photo k={data.img} sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <FloatChip chip={data.chip} accent={accent} className={`absolute -bottom-5 ${flip ? "left-5" : "right-5"}`} />
          <span className="absolute -left-3 -top-3 hidden size-16 rounded-2xl md:block" style={{ background: accent, opacity: 0.9 }} aria-hidden="true" />
        </div>
        <div className="reveal">
          <p className={`eyebrow ${dark ? "text-ice" : ""}`} style={dark ? undefined : { color: accent }}>{data.eyebrow}</p>
          <h2 className={`h-section mt-3 ${dark ? "text-white" : "text-night"}`}>{data.title}</h2>
          <p className={`mt-4 ${dark ? "text-haze" : "text-slate"}`}>{data.text}</p>
          <ul className="mt-6 flex flex-col gap-3">
            {data.points.map((p) => (
              <li key={p} className={`flex items-start gap-3 text-[15px] ${dark ? "text-white" : "text-night"}`}>
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full text-white" style={{ background: accent }}><Check className="size-3" strokeWidth={3} /></span>
                {p}
              </li>
            ))}
          </ul>
          <SiteLink href={resolve(data.cta.path, site)} className={`${dark ? "btn-ice" : "btn-dark"} mt-8 h-11 px-5`}>{data.cta.label} <ArrowRight className="size-4" /></SiteLink>
        </div>
      </div>
    </section>
  );
}

/** Cross-sell with photos — closes every inner page. */
export function AlsoFromPinaka({ site }: { site: SiteKey }) {
  const all: { site: SiteKey; img: ImgKey; title: string; text: string; path: string }[] = [
    { site: "labs", img: "devTeam", title: "Pinaka Labs", text: "AI infrastructure, ERP, product — and Launchpad.", path: "/" },
    { site: "shop", img: "shopkeeper", title: "Pinaka Shop", text: "Sell online, in-store and at the counter.", path: "/" },
    { site: "studio", img: "ringLight", title: "Pinaka Studio", text: "AI content and performance marketing.", path: "/" },
    { site: "books", img: "calculator", title: "Pinaka Books", text: "Bookkeeping to virtual CFO.", path: "/" },
  ];
  const items = all.filter((a) => a.site !== site).slice(0, 3);
  return (
    <section className="section bg-paper">
      <div className="container-x">
        <div className="reveal max-w-[640px]">
          <p className="eyebrow text-mute">Also from Pinaka Play</p>
          <h2 className="h-section mt-3 text-night">One partner for the rest of your business.</h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {items.map((it, i) => (
            <SiteLink key={it.site} href={href(it.site, it.path)} className="reveal group overflow-hidden rounded-3xl border border-line bg-white" style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="aspect-[16/9] overflow-hidden"><Photo k={it.img} className="transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 768px) 33vw, 100vw" /></div>
              <div className="p-6">
                <span className="block h-1.5 w-10 rounded-full" style={{ background: SITES[it.site].accent }} />
                <h3 className="mt-4 text-[19px] text-night">{it.title}</h3>
                <p className="mt-1.5 text-[15px] text-slate">{it.text}</p>
                <span className="link-arrow mt-4 text-night">Explore <ArrowRight className="size-4" /></span>
              </div>
            </SiteLink>
          ))}
        </div>
      </div>
    </section>
  );
}
