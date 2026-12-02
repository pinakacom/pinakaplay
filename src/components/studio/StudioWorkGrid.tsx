"use client";

import { useState } from "react";
import { STUDIO_PAGE as S } from "@/content/studio-page";

const TONES: Record<string, string> = {
  peach: "bg-[linear-gradient(145deg,#FFE3D6,#F7B79E)] text-night",
  teal: "bg-[linear-gradient(145deg,#0E7490,#22A7C5)] text-white",
  cream: "bg-[linear-gradient(145deg,#FFF9EE,#F2E3C9)] text-night",
  sand: "bg-[linear-gradient(145deg,#F7EBDD,#E7C9A8)] text-night",
  coral: "bg-[linear-gradient(145deg,#F26B4E,#D94B2A)] text-white",
  butter: "bg-[linear-gradient(145deg,#FFF3C4,#F5D38B)] text-night",
  coffee: "bg-[linear-gradient(145deg,#4A2E22,#2A1811)] text-white",
  blue: "bg-[linear-gradient(145deg,#DCEBFA,#A9CDF2)] text-night",
  navy: "bg-[linear-gradient(145deg,#033855,#0A6EB4)] text-white",
};

/** Concept work: a small, honest grid of authored formats, filterable by category. */
export function StudioWorkGrid() {
  const [filter, setFilter] = useState("All");
  const tiles = filter === "All" ? S.work.tiles : S.work.tiles.filter((t) => t.category === filter);

  return (
    <div>
      <div className="mt-6 flex flex-wrap gap-2">
        {S.work.filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${filter === f ? "bg-night text-white" : "border border-line bg-white text-slate hover:text-night"}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {tiles.map((t) => (
          <article
            key={t.title}
            className={`group relative flex aspect-square flex-col justify-between overflow-hidden rounded-2xl p-4 md:p-5 ${TONES[t.tone]}`}
          >
            <div className="flex items-center justify-between gap-2 text-[9px] font-bold uppercase tracking-[0.08em] opacity-70">
              <span>{t.category}</span>
              <span>{t.format}</span>
            </div>
            <div>
              <p className="max-w-[150px] text-[24px] font-extrabold leading-[26px] tracking-[-0.03em] md:text-[28px] md:leading-[30px]">{t.title}</p>
              <p className="mt-2 text-[9.5px] font-semibold uppercase tracking-[0.08em] opacity-60">Concept</p>
            </div>
            <span className="absolute -right-4 -top-4 size-16 rounded-full border-[10px] border-current opacity-10 transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
          </article>
        ))}
      </div>
    </div>
  );
}
