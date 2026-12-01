"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, MessageCircle, X, Sparkles } from "lucide-react";
import type { HomeContent } from "@/content/types";
import { IconTile } from "../Icon";
import { SiteLink } from "../SiteLink";
import { resolve, type SiteKey } from "@/lib/sites";
import { detailAccent } from "@/lib/detail-accents";
import { useInView, usePrefersReducedMotion } from "./useInView";

const DURATION = 6000;

export function ProductTabs({ data, site }: { data: HomeContent["tabs"]; site: SiteKey }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const reduced = usePrefersReducedMotion();
  const auto = inView && !paused && !reduced;

  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => {
      setActive((a) => (a + 1) % data.items.length);
      setCycle((c) => c + 1);
    }, DURATION);
    return () => clearTimeout(id);
  }, [auto, active, cycle, data.items.length]);

  const item = data.items[active];

  return (
    <section className="section bg-sand">
      <div className="container-x" ref={ref}>
        <div className="reveal mx-auto max-w-[680px] text-center">
          <p className="eyebrow text-mute">{data.eyebrow}</p>
          <h2 className="h-section mt-3 text-night">{data.title}</h2>
          <p className="mt-4 text-slate">{data.intro}</p>
        </div>
        <div
          className="mt-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div role="tablist" aria-label={data.title} className={`grid grid-cols-2 gap-2 ${data.items.length === 5 ? "md:grid-cols-5" : data.items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
            {data.items.map((t, i) => (
              <button
                key={t.label}
                role="tab"
                id={`tab-${i}`}
                aria-selected={i === active}
                aria-controls={`panel-${i}`}
                onClick={() => { setActive(i); setCycle((c) => c + 1); }}
                className={`relative overflow-hidden rounded-lg px-4 py-3 font-sans text-sm font-semibold transition-colors ${i === active ? "bg-night text-white" : "bg-shell text-mute hover:text-night"}`}
              >
                {t.label}
                {i === active && auto && (
                  <span key={cycle} className="absolute bottom-0 left-0 h-0.5 bg-ice" style={{ animation: `tabprogress ${DURATION}ms linear forwards` }} />
                )}
              </button>
            ))}
          </div>
          <div
            id={`panel-${active}`}
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            key={active}
            className="mt-3 grid items-center gap-8 rounded-2xl bg-shell p-6 md:grid-cols-2 md:p-12"
            style={{ animation: "fadein 250ms ease-out" }}
          >
            <div>
              <IconTile name={item.icon} bg={site === "group" ? "var(--color-ice)" : detailAccent(active).bg} color={site === "group" ? "var(--color-night)" : detailAccent(active).ink} />
              <h3 className="mt-6 text-[28px] leading-[34px] text-night md:text-[32px] md:leading-[38px]">{item.title}</h3>
              <p className="mt-4 max-w-[440px] text-slate">{item.text}</p>
              <SiteLink href={resolve(item.link.path, site)} className="btn-dark mt-6">{item.link.label} <ArrowRight className="size-4" /></SiteLink>
            </div>
            <Rec rec={item.rec} accent={site === "group" ? undefined : detailAccent(active).ink} />
          </div>
        </div>
      </div>
      <style>{`@keyframes tabprogress{from{width:0}to{width:100%}}@keyframes fadein{from{opacity:0}to{opacity:1}}`}</style>
    </section>
  );
}

function Rec({ rec, accent }: { rec: HomeContent["tabs"]["items"][number]["rec"]; accent?: string }) {
  return (
    <div className="ui-card p-5" role="img" aria-label={`Sample recommendation: ${rec.title}`}>
      <div className="flex items-start justify-between gap-3">
        <p className="flex items-center gap-2 font-sans text-[14px] font-semibold text-night">
          <Sparkles className="size-4" style={{ color: accent }} /> {rec.title}
        </p>
        <span className="shrink-0 rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[11px] font-semibold text-[#92400E]">{rec.badge}</span>
      </div>
      <p className="mt-4 text-[12px] text-mute">{rec.current.label}</p>
      <div className="mt-1 flex h-11 items-center justify-end rounded-md bg-[repeating-linear-gradient(135deg,#F3F3F3_0_6px,#ECECEC_6px_12px)] px-4 font-mono text-[15px] text-mute line-through">{rec.current.value}</div>
      <p className="mt-3 text-[12px] text-mute">{rec.proposed.label}</p>
      <div className="mt-1 flex h-11 items-center justify-end rounded-md bg-night px-4 font-mono text-[17px] font-semibold text-white">{rec.proposed.value}</div>
      <p className="mt-3 rounded-md border border-line px-3 py-2 text-[12.5px] leading-snug text-slate">{rec.reason}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-md bg-up px-2.5 py-1.5 text-[12px] font-semibold text-white"><Check className="size-3.5" /> Approve</span>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 text-[12px] font-semibold text-night"><X className="size-3.5" /> Reject</span>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 text-[12px] font-semibold text-night"><MessageCircle className="size-3.5" /> Discuss</span>
      </div>
      <p className="mt-3 text-right text-[10px] uppercase tracking-wider text-mute">Sample</p>
    </div>
  );
}
