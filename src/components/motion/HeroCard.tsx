"use client";

import { useEffect, useState } from "react";
import { Check, X, MessageCircle, MousePointer2, Sparkles } from "lucide-react";
import type { HeroCard as HeroCardData } from "@/content/types";
import { SITES, href } from "@/lib/sites";
import { SiteLink } from "../SiteLink";
import { useInView, usePrefersReducedMotion } from "./useInView";

/** Animated product card shown in every hero. Loops while visible; shows the final state for reduced motion. */
export function HeroCard({ card }: { card: HeroCardData }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const reduced = usePrefersReducedMotion();
  const steps = totalSteps(card);
  const [t, setT] = useState(0);

  useEffect(() => {
    if (reduced) { setT(steps); return; }
    if (!inView) return;
    const id = setInterval(() => setT((v) => (v >= steps + 6 ? 0 : v + 1)), 420);
    return () => clearInterval(id);
  }, [inView, reduced, steps]);

  const s = Math.min(t, steps);

  return (
    <div
      ref={ref}
      className="frame relative"
      {...(card.kind === "tiles" ? {} : { role: "img", "aria-label": `Sample product preview: ${card.title}` })}
    >
      <span className="pill absolute right-6 top-6 z-10 bg-white text-mute">Sample</span>
      {card.kind === "chat" || card.kind === "checklist" ? <ChatCard card={card} s={s} /> : null}
      {card.kind === "orders" ? <OrdersCard card={card} s={s} /> : null}
      {card.kind === "creatives" ? <CreativesCard card={card} s={s} /> : null}
      {card.kind === "tiles" ? <TilesCard card={card} s={s} /> : null}
    </div>
  );
}

function totalSteps(card: HeroCardData) {
  switch (card.kind) {
    case "chat": return card.prompt.length / 6 + card.items.length + 5;
    case "checklist": return card.prompt.length / 6 + card.items.length * 2 + 3;
    case "orders": return card.rows.length + 2;
    case "creatives": return card.variants.length + 4;
    case "tiles": return card.items.length + 2;
  }
}

function ChatCard({ card, s }: { card: Extract<HeroCardData, { kind: "chat" | "checklist" }>; s: number }) {
  const typeSteps = Math.ceil(card.prompt.length / 6);
  const typed = card.prompt.slice(0, Math.min(card.prompt.length, Math.floor(s * 6)));
  const after = s - typeSteps;
  const isChat = card.kind === "chat";
  const shown = isChat ? Math.max(0, after - 1) : Math.max(0, Math.floor((after - 1) / 2) + 1);
  const ticked = isChat ? 0 : Math.max(0, Math.floor((after - 1) / 2));
  const cursorAt = isChat && after >= card.items.length + 2;
  const clicked = isChat && after >= card.items.length + 3;

  return (
    <div className="flex min-h-[380px] flex-col gap-3 pt-8">
      <div className="ml-auto max-w-[85%] rounded-xl rounded-br-sm bg-night px-4 py-3 font-sans text-[13px] leading-snug text-white">
        {typed}
        {typed.length < card.prompt.length && <span className="ml-0.5 inline-block h-3.5 w-px animate-blink bg-white align-middle" />}
      </div>
      {after >= 0 && (
        <div className="ui-card p-4 transition-opacity duration-300">
          <div className="mb-2 flex items-center gap-2 text-[12px] text-mute">
            <span className="inline-flex size-5 items-center justify-center rounded bg-night text-white"><Sparkles className="size-3" /></span>
            <span className="font-sans font-semibold text-night">Pinaka AI</span>
          </div>
          <p className="font-sans text-[15px] font-semibold leading-snug text-night">{card.title}</p>
          <ol className="mt-3 flex flex-col gap-2">
            {card.items.map((item, i) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-lg border border-line px-3 py-2 text-[13px] leading-snug text-night transition-all duration-300"
                style={{ opacity: i < shown ? 1 : 0, transform: i < shown ? "none" : "translateY(6px)" }}
              >
                {isChat ? (
                  <span className="mt-px inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-night text-[11px] font-semibold text-white">{i + 1}</span>
                ) : (
                  <span className={`mt-px inline-flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors ${i < ticked ? "border-up bg-up text-white" : "border-line text-transparent"}`}>
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                )}
                <span>{item}</span>
              </li>
            ))}
          </ol>
          {isChat && (
            <div className="relative mt-4 flex flex-wrap gap-2">
              <span className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12px] font-semibold transition-colors ${clicked ? "bg-up text-white" : "bg-night text-white"}`}>
                <Check className="size-3.5" /> {clicked ? "Approved" : "Approve"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 text-[12px] font-semibold text-night"><X className="size-3.5" /> Reject</span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 text-[12px] font-semibold text-night"><MessageCircle className="size-3.5" /> Discuss</span>
              <MousePointer2
                className="pointer-events-none absolute size-5 fill-white text-night transition-all duration-700 ease-out"
                style={{ left: cursorAt ? 44 : 220, top: cursorAt ? 14 : 70, opacity: after >= card.items.length + 1 ? 1 : 0 }}
                aria-hidden="true"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function OrdersCard({ card, s }: { card: Extract<HeroCardData, { kind: "orders" }>; s: number }) {
  return (
    <div className="flex min-h-[380px] flex-col gap-3 pt-8">
      <div className="ui-card p-4">
        <div className="flex items-center justify-between">
          <p className="font-sans text-[15px] font-semibold text-night">{card.title}</p>
          <span className="flex items-center gap-1.5 text-[12px] text-up"><span className="size-2 animate-pulse-soft rounded-full bg-up" /> Live</span>
        </div>
        <ul className="mt-3 flex flex-col gap-2">
          {card.rows.map((r, i) => (
            <li
              key={r.item + i}
              className="grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-lg border border-line px-3 py-2.5 text-[13px] transition-all duration-500"
              style={{ opacity: i < s ? 1 : 0, transform: i < s ? "none" : "translateY(-8px)" }}
            >
              <span className="rounded bg-shell px-1.5 py-0.5 font-sans text-[11px] font-semibold text-night">{r.channel}</span>
              <span className="truncate text-night">{r.item}</span>
              <span className="flex items-center gap-2">
                <span className="font-mono text-[12px] text-night">{r.amount}</span>
                <span className="rounded bg-ice px-1.5 py-0.5 text-[11px] font-semibold text-night">{r.status}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[["Stock synced", "3 locations"], ["Paid", "UPI · Card · COD"], ["Kitchen", "KOT sent"]].map(([a, b], i) => (
          <div key={a} className="ui-card p-3 transition-opacity duration-500" style={{ opacity: s > card.rows.length - 1 + i * 0.5 ? 1 : 0.35 }}>
            <p className="text-[11px] text-mute">{a}</p>
            <p className="font-sans text-[13px] font-semibold text-night">{b}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CreativesCard({ card, s }: { card: Extract<HeroCardData, { kind: "creatives" }>; s: number }) {
  const best = card.variants.reduce((b, v, i) => (v.ctr > card.variants[b].ctr ? i : b), 0);
  const grown = s >= card.variants.length;
  const max = Math.max(...card.variants.map((v) => v.ctr));
  const tints = ["#FBE6F1", "#E8FFFF", "#FDEBE5", "#E3F4EC"];
  return (
    <div className="flex min-h-[380px] flex-col gap-3 pt-8">
      <div className="ui-card p-4">
        <p className="font-sans text-[15px] font-semibold text-night">{card.title}</p>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {card.variants.map((v, i) => (
            <div
              key={v.name}
              className={`rounded-lg border p-2.5 transition-all duration-500 ${grown && i === best ? "border-night" : "border-line"}`}
              style={{ opacity: i < s ? 1 : 0, transform: i < s ? "none" : "scale(.96)" }}
            >
              <div className="flex aspect-[4/3] items-end rounded-md p-2" style={{ background: tints[i % 4] }}>
                <span className="font-sans text-[11px] font-semibold text-night">{v.name}</span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-shell">
                  <div className="h-full rounded-full bg-night transition-all duration-700" style={{ width: grown ? `${(v.ctr / max) * 100}%` : "0%" }} />
                </div>
                <span className="font-mono text-[11px] text-night">{v.ctr.toFixed(1)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="ui-card flex items-center justify-between p-3 transition-opacity duration-500" style={{ opacity: s >= card.variants.length + 2 ? 1 : 0 }}>
        <span className="text-[13px] text-night">Move budget to <b>{card.variants[best].name}</b></span>
        <span className="inline-flex items-center gap-1 rounded-md bg-night px-2.5 py-1.5 text-[12px] font-semibold text-white"><Check className="size-3.5" /> Scale it</span>
      </div>
    </div>
  );
}

function TilesCard({ card, s }: { card: Extract<HeroCardData, { kind: "tiles" }>; s: number }) {
  return (
    <div className="flex min-h-[380px] flex-col gap-3 pt-8">
      <p className="font-sans text-[15px] font-semibold text-night">{card.title}</p>
      <div className="grid gap-2.5">
        {card.items.map((it, i) => {
          const meta = SITES[it.site];
          const on = i < s;
          return (
            <SiteLink
              key={it.name}
              href={href(it.site, it.site === "labs" && it.name.includes("Launchpad") ? "/launchpad" : "/")}
              className="ui-card flex items-center gap-3 p-3 transition-all duration-500 hover:border-night"
              style={{ opacity: on ? 1 : 0.35, transform: on ? "none" : "translateX(-8px)" }}
            >
              <span className="h-9 w-1.5 rounded-full" style={{ background: it.name.includes("Launchpad") ? "var(--color-launchpad)" : meta.accent }} />
              <span className="flex-1">
                <span className="block font-sans text-[14px] font-semibold text-night">{it.name}</span>
                <span className="block text-[12px] text-slate">{it.text}</span>
              </span>
            </SiteLink>
          );
        })}
      </div>
    </div>
  );
}
