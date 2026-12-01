"use client";

import { useState } from "react";
import { Play, Sparkles } from "lucide-react";

const TABS = ["Reel", "Static", "Carousel", "Ad"];

export function StudioHeroPreview() {
  const [active, setActive] = useState(0);
  const tab = TABS[active];

  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute -inset-3 rounded-[34px] bg-[linear-gradient(135deg,#0E7490_0%,#22A7C5_55%,#CFF7FC_100%)] opacity-20" />
      <div className="relative rounded-[28px] border border-line bg-white p-4 shadow-[0_30px_70px_-30px_rgba(3,56,85,0.4)] sm:p-6">
        <div role="tablist" aria-label="Creative preview" className="grid grid-cols-4 gap-1 rounded-lg bg-frame p-1">
          {TABS.map((t, i) => (
            <button
              key={t}
              type="button"
              role="tab"
              id={`studio-tab-${i}`}
              aria-selected={i === active}
              aria-controls="studio-panel"
              onClick={() => setActive(i)}
              className={`rounded-md px-2 py-2 font-sans text-[11.5px] font-semibold transition-colors ${i === active ? "bg-white text-night shadow-sm" : "text-mute hover:text-night"}`}
            >
              {t}
            </button>
          ))}
        </div>

        <div id="studio-panel" role="tabpanel" aria-labelledby={`studio-tab-${active}`} className="mt-3">
          <div className="relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl bg-[linear-gradient(145deg,#033855_0%,#0E7490_60%,#22A7C5_100%)] p-5 text-white">
            <div aria-hidden="true" className="absolute -right-10 -top-10 size-36 rounded-full border-[18px] border-white/10" />
            <div className="flex items-start justify-between gap-3">
              <span className="pill bg-white/15 text-[10px] text-white">{tab} · sample</span>
              <Sparkles className="size-4 text-ice" />
            </div>
            <div className="relative">
              {active === 0 && (
                <span className="mb-3 flex size-12 items-center justify-center rounded-full bg-white/15"><Play className="size-5 fill-white text-white" /></span>
              )}
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-ice">New season</p>
              <p className="mt-1 max-w-[240px] font-sans text-[28px] font-semibold leading-[30px]">Small rituals. Big energy.</p>
              <p className="mt-2 text-[12px] text-white/75">{active === 2 ? "Swipe to see 4 more frames" : "Made for the first three seconds."}</p>
            </div>
            <div className="relative mt-5 flex items-center justify-between gap-3">
              <span className="rounded-md bg-white px-3 py-1.5 text-[11px] font-bold text-night">Shop now</span>
              <span className="text-[10px] font-semibold text-white/60">Your brand kit · 4:5</span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { label: "ROAS", value: "4.8×" },
              { label: "CPA", value: "₹312" },
              { label: "Revenue", value: "₹12.4L" },
            ].map((m) => (
              <div key={m.label} className="rounded-xl bg-frame p-3">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.06em] text-mute">{m.label}</p>
                <p className="mt-1 font-mono text-[19px] font-bold text-night">{m.value}</p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-[10.5px] font-semibold text-mute">Illustrative sample, not a guarantee</p>
        </div>
      </div>
    </div>
  );
}
