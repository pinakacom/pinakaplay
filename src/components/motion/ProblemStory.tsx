"use client";

import { useEffect, useRef, useState } from "react";
import type { HomeContent, ProblemVisual } from "@/content/types";
import { usePrefersReducedMotion } from "./useInView";

type Props = HomeContent["problem"];

/** Section pins while vertical scroll slides the step cards sideways (desktop). Stacks on mobile and for reduced motion. */
export function ProblemStory({ eyebrow, title, intro, steps }: Props) {
  const outer = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const set = () => setDesktop(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  const pinned = desktop && !reduced;

  useEffect(() => {
    if (!pinned) return;
    const onScroll = () => {
      const el = outer.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      setProgress(Math.min(1, Math.max(0, -r.top / Math.max(1, total))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pinned]);

  const active = Math.round(progress * (steps.length - 1));

  const header = (
    <div className="max-w-[640px]">
      <p className="eyebrow text-mute">{eyebrow}</p>
      <h2 className="h-section mt-3 text-night">{title}</h2>
      <p className="mt-4 text-slate">{intro}</p>
    </div>
  );

  if (!pinned) {
    return (
      <section className="section bg-paper">
        <div className="container-x">
          {header}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {steps.map((s, i) => <StepCard key={s.title} step={s} index={i} active />)}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={outer} className="relative bg-paper" style={{ height: `${100 + (steps.length - 1) * 55}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="container-x">{header}</div>
        <div className="container-x mt-10">
          <div
            className="flex gap-6 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(calc(${-active} * (min(380px, 34vw) + 24px)))` }}
          >
            {steps.map((s, i) => (
              <div key={s.title} className="w-[min(380px,34vw)] shrink-0">
                <StepCard step={s} index={i} active={i === active} />
              </div>
            ))}
          </div>
          <div className="mt-8 flex gap-1.5" aria-hidden="true">
            {steps.map((s, i) => (
              <span key={s.title} className={`h-1 rounded-full transition-all duration-300 ${i === active ? "w-8 bg-night" : "w-3 bg-line"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepCard({ step, index, active }: { step: Props["steps"][number]; index: number; active: boolean }) {
  return (
    <article className="transition-opacity duration-500" style={{ opacity: active ? 1 : 0.35 }}>
      <div className="frame">
        <div className="flex items-center justify-between"><span className="pill bg-down text-white">Step {index + 1}</span><span className="text-[10px] uppercase tracking-wider text-mute">Illustrative</span></div>
        <div className="mt-3 ui-card min-h-[190px] p-4">
          <Visual v={step.visual} active={active} />
        </div>
      </div>
      <h3 className="mt-5 text-[20px] leading-7 text-night">{step.title}</h3>
      <p className="mt-2 text-[15px] text-slate">{step.text}</p>
    </article>
  );
}

function Visual({ v, active }: { v: ProblemVisual; active: boolean }) {
  if (v.kind === "chart-down") {
    return (
      <div>
        <p className="font-sans text-[14px] font-semibold text-night">{v.label}</p>
        <p className="text-[12px] text-down">↓ Alert</p>
        <svg viewBox="0 0 300 110" className="mt-2 w-full" aria-hidden="true">
          {[20, 50, 80].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#E3E5F0" />)}
          <polyline
            fill="none" stroke="#0A1554" strokeWidth="2" strokeLinejoin="round"
            points="0,40 30,30 55,42 80,28 110,36 140,34 165,52 190,48 215,66 240,72 270,90 295,100"
            strokeDasharray="420" strokeDashoffset={active ? 0 : 420}
            style={{ transition: "stroke-dashoffset 1.2s ease-out" }}
          />
          <circle cx="295" cy="100" r="4" fill="#E5484D" />
        </svg>
        <div className="mt-1 flex justify-between font-mono text-[10px] text-mute"><span>LAST WEEK</span><span className="rounded bg-down px-1 text-white">NOW</span></div>
      </div>
    );
  }
  if (v.kind === "compare") {
    return (
      <div>
        <p className="font-sans text-[14px] font-semibold text-night">{v.title}</p>
        <ul className="mt-3 flex flex-col gap-2">
          {v.rows.map((r) => (
            <li key={r.label} className="flex items-center justify-between rounded-md bg-frame px-3 py-2 text-[13px]">
              <span className="text-night">{r.label}</span>
              <span className={`font-mono text-[12px] ${r.tone === "up" ? "text-up" : r.tone === "down" ? "text-down" : "text-[#B45309]"}`}>{r.value}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (v.kind === "chat") {
    return (
      <div className="flex flex-col gap-2">
        {v.lines.map((l, i) => (
          <p key={l} className={`max-w-[85%] rounded-lg px-3 py-2 text-[12.5px] leading-snug ${i % 2 ? "ml-auto bg-night text-white" : "bg-frame text-night"}`}>{l}</p>
        ))}
      </div>
    );
  }
  return (
    <div>
      <p className="font-sans text-[14px] font-semibold text-night">{v.title}</p>
      <ul className="mt-3 flex flex-col gap-2">
        {v.rows.map((r) => (
          <li key={r} className="flex items-center gap-2 text-[13px] text-night"><span className="size-1.5 rounded-full bg-down" />{r}</li>
        ))}
      </ul>
    </div>
  );
}
