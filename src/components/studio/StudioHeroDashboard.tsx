"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar, Play, Search, Sparkles } from "lucide-react";

const TABS = ["AI content", "Media", "Ads", "Performance"] as const;

const FORMATS = [
  { label: "Reel", status: "Ready", tone: "bg-[#F6E7DA]", ink: "text-night" },
  { label: "Static", status: "Ready", tone: "bg-[#F3E3C9]", ink: "text-night" },
  { label: "Carousel", status: "Review", tone: "bg-[#DCEBFA]", ink: "text-night" },
  { label: "Video", status: "Ready", tone: "bg-[#221B1A]", ink: "text-white" },
] as const;

const SCHEDULE = [
  { day: "Mon 12", title: "Product shoot · skincare", meta: "Studio · 12 stills + 4 videos", status: "Done", tone: "bg-[#E3F4EC] text-up" },
  { day: "Tue 13", title: "Carousel · festive edit", meta: "Instagram · 5 slides", status: "Review", tone: "bg-[#FEF3C7] text-[#92400E]" },
  { day: "Thu 15", title: "Reel · brunch launch", meta: "Instagram + YouTube Shorts", status: "Scheduled", tone: "bg-ice text-night" },
  { day: "Fri 16", title: "Static · 30% off", meta: "Meta + Google Display", status: "Scheduled", tone: "bg-ice text-night" },
  { day: "Sat 17", title: "WhatsApp win-back", meta: "Repeat buyers segment", status: "Draft", tone: "bg-frame text-mute" },
] as const;

const ROAS = [22, 30, 26, 40, 52, 64, 82, 100];
const DAYS = [38, 46, 42, 60, 72, 84, 96];

const FLOATERS = [
  { label: "New creative ready", short: "New creative", icon: <Sparkles className="size-3.5" />, tone: "bg-[#FFE0D6] text-[#D64B2A]", cls: "bg-white text-night", pos: "-left-2 -top-10", delay: "0s" },
  { label: "Ads learning phase", short: "Ads learning", icon: <Search className="size-3.5" />, tone: "bg-[#FCF0D9] text-[#B4600E]", cls: "bg-white text-night", pos: "-right-6 top-[38%]", delay: "1.2s" },
  { label: "Reel scheduled · Thu 7 pm", short: "Reel · Thu 7 pm", icon: <Calendar className="size-3.5" />, tone: "bg-white/15 text-ice", cls: "bg-night text-white", pos: "-left-6 bottom-6", delay: "2.2s" },
];

function Status({ children, tone = "bg-frame text-mute" }: { children: string; tone?: string }) {
  return <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.05em] ${tone}`}>{children}</span>;
}

export function StudioHeroDashboard() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reset, setReset] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (!visible || hidden || hovered) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % TABS.length), 4000);
    return () => window.clearInterval(id);
  }, [visible, hidden, hovered, reset]);

  const pick = (i: number) => {
    setActive(i);
    setReset((r) => r + 1);
  };

  return (
    <div ref={rootRef} data-live={visible && !hidden ? "true" : "false"} className="ps-panel relative min-w-0 max-w-full">
      <div aria-hidden="true" className="absolute -inset-3 rounded-[34px] bg-[linear-gradient(135deg,#0E7490_0%,#22A7C5_55%,#CFF7FC_100%)] opacity-20" />

      {FLOATERS.map((f, i) => (
        <div key={f.label} aria-hidden="true" className={`ps-pop absolute z-10 hidden md:block ${f.pos}`} style={{ animationDelay: `${1 + i * 0.3}s` }}>
          <div className={`ps-float flex items-center gap-2 rounded-xl px-2.5 py-2 text-[10.5px] font-bold shadow-[0_16px_34px_-18px_rgba(3,56,85,0.5)] ${f.cls}`} style={{ animationDelay: f.delay }}>
            <span className={`flex size-6 items-center justify-center rounded-lg ${f.tone}`}>{f.icon}</span>
            {f.label}
          </div>
        </div>
      ))}

      <div
        className="relative rounded-[28px] border border-line bg-white p-3.5 shadow-[0_30px_70px_-30px_rgba(3,56,85,0.45)] sm:p-5"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        <div className="flex items-center gap-2 px-1 pb-3">
          <span className="flex gap-1.5">
            <span className="size-1.5 rounded-full bg-[#F2B8A6]" />
            <span className="size-1.5 rounded-full bg-[#F5D38B]" />
            <span className="size-1.5 rounded-full bg-[#A8D8B9]" />
          </span>
          <p className="ml-1 text-[11.5px] font-bold text-night">Studio · campaigns</p>
          <span className="rounded bg-frame px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-[0.08em] text-mute">Demo</span>
          <span className="ml-auto flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.08em] text-up">
            <span className="ps-pulse size-1.5 rounded-full bg-[#1FA971]" /> Live
          </span>
        </div>

        <div role="tablist" aria-label="Studio campaign preview" className="flex gap-1 overflow-x-auto border-b border-line">
          {TABS.map((t, i) => (
            <button
              key={t}
              type="button"
              role="tab"
              id={`studio-dash-tab-${i}`}
              aria-selected={i === active}
              aria-controls="studio-dash-panel"
              onClick={() => pick(i)}
              className={`-mb-px whitespace-nowrap border-b-2 px-2.5 py-2 text-[11px] font-semibold transition-colors duration-300 ${i === active ? "border-[#E2583E] text-night" : "border-transparent text-mute hover:text-night"}`}
            >
              {t}
            </button>
          ))}
        </div>

        <div id="studio-dash-panel" role="tabpanel" aria-labelledby={`studio-dash-tab-${active}`} className="pt-3 md:min-h-[280px]">
          <div key={active} className="ps-in">
            {active === 0 && (
              <>
                <div className="flex w-full min-w-0 gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-4 sm:overflow-visible sm:pb-0">
                  {FORMATS.map((f, i) => (
                    <div key={f.label} className="w-[112px] shrink-0 sm:w-auto">
                      <div className={`relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-xl p-2 ${f.tone} ${f.ink}`}>
                        {i === 0 && <><span className="mx-auto mt-2 block h-10 w-4 rounded-full bg-night" /><span className="absolute bottom-2 right-2 flex size-6 items-center justify-center rounded-full bg-night text-white"><Play className="size-2.5 fill-white" /></span><span className="absolute left-2 top-2 size-1.5 rounded-full bg-[#F26B4E]" /></>}
                        {i === 1 && <><p className="mt-4 text-center text-[15px] font-extrabold leading-4">30%<br />off</p><span className="mx-auto mt-2 block h-1 w-8 rounded-full bg-night/30" /></>}
                        {i === 2 && <><p className="mt-3 text-center text-[14px] font-bold">1/5</p><span className="mx-auto mt-2 flex gap-1"><span className="size-1 rounded-full bg-night" /><span className="size-1 rounded-full bg-night/30" /><span className="size-1 rounded-full bg-night/30" /></span><span className="mt-auto block h-6 rounded bg-white/60" /></>}
                        {i === 3 && <><p className="text-[8px] font-bold text-white/70">0:15</p><span className="mx-auto mt-5 flex size-7 items-center justify-center rounded-full bg-white/15"><Play className="size-3 fill-white text-white" /></span><span className="mt-auto h-1 overflow-hidden rounded-full bg-white/20"><span className="ps-bar block h-full rounded-full bg-[#F26B4E]" style={{ width: "60%" }} /></span></>}
                      </div>
                      <div className="mt-1.5 flex items-center justify-between gap-1">
                        <p className="text-[10.5px] font-semibold text-night">{f.label}</p>
                        <Status tone={f.status === "Review" ? "bg-[#FEF3C7] text-[#92400E]" : "bg-[#E3F4EC] text-up"}>{f.status}</Status>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="ps-in mt-3 rounded-xl bg-frame p-3" style={{ animationDelay: "0.15s" }}>
                  <div className="flex items-start gap-2.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#FFE0D6] text-[#D64B2A]"><Sparkles className="size-4" /></span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <p className="text-[11.5px] font-bold text-night">Hook review</p>
                        <p className="ps-in text-[9px] font-semibold text-mute" style={{ animationDelay: "0.3s" }}>Live 2 · Proposed 7</p>
                      </div>
                      <p className="mt-0.5 text-[10px] text-slate">Test 5 variations of the winning UGC hook</p>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-[9px] font-semibold text-mute">Hook held · first 3s</span>
                        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white"><span className="ps-bar block h-full rounded-full bg-[#F26B4E]" style={{ width: "42%", animationDelay: "0.3s" }} /></span>
                        <span className="font-mono text-[10px] font-bold text-night">42%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {active === 1 && (
              <div className="space-y-1.5">
                {SCHEDULE.map((s, i) => (
                  <div key={s.day} className="ps-in flex items-center gap-2 rounded-lg border border-line px-2.5 py-2" style={{ animationDelay: `${i * 0.07}s` }}>
                    <span className="w-10 shrink-0 font-mono text-[9px] font-bold text-ocean">{s.day}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[10.5px] font-semibold text-night">{s.title}</span>
                      <span className="block truncate text-[9px] text-mute">{s.meta}</span>
                    </span>
                    <Status tone={s.tone}>{s.status}</Status>
                  </div>
                ))}
              </div>
            )}

            {active === 2 && (
              <div>
                <div className="ps-in flex items-end justify-between">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.06em] text-mute">Return on ad spend</p>
                    <p className="font-mono text-[28px] font-bold leading-8 text-night">3.4× <span className="text-[11px] font-semibold text-up">+62%</span></p>
                  </div>
                  <p className="text-[9px] font-semibold text-mute">Wk 1 → Wk 8</p>
                </div>
                <div className="mt-2 flex h-20 items-end gap-1">
                  {ROAS.map((h, i) => (
                    <span
                      key={i}
                      className={`ps-grow flex-1 rounded-t ${i === ROAS.length - 1 ? "bg-[#F26B4E]" : i > 4 ? "bg-[#7FE3B0]" : "bg-ice"}`}
                      style={{ height: `${h}%`, animationDelay: `${i * 0.06}s` }}
                    />
                  ))}
                </div>
                <div className="mt-3 space-y-1.5">
                  {[
                    { name: "Campaign A · Meta", value: "2.1×", tone: "text-night", pct: "45%", fill: "#9EC3CE" },
                    { name: "Campaign B · Google", value: "4.6×", tone: "text-up", pct: "82%", fill: "#1FA971" },
                  ].map((c, i) => (
                    <div key={c.name} className="rounded-lg border border-line px-2.5 py-2">
                      <div className="flex items-center justify-between text-[10.5px]">
                        <span className="font-semibold text-night">{c.name}</span>
                        <span className={`font-mono font-bold ${c.tone}`}>{c.value}</span>
                      </div>
                      <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-frame">
                        <span className="ps-bar block h-full rounded-full" style={{ width: c.pct, background: c.fill, animationDelay: `${0.1 + i * 0.15}s` }} />
                      </span>
                    </div>
                  ))}
                </div>
                <div className="ps-in mt-2 flex items-center gap-2 rounded-lg bg-ice/60 px-2.5 py-2" style={{ animationDelay: "0.35s" }}>
                  <Sparkles className="size-3.5 shrink-0 text-ocean" />
                  <p className="min-w-0 flex-1 truncate text-[10px] font-semibold text-night">Shift budget to Campaign B</p>
                  <span className="rounded bg-night px-1.5 py-1 text-[8px] font-bold text-white">Approve</span>
                  <span className="rounded border border-line bg-white px-1.5 py-1 text-[8px] font-bold text-night">Reject</span>
                </div>
                <p className="ps-in mt-1.5 text-[9px] font-semibold text-mute" style={{ animationDelay: "0.45s" }}>Spend ₹[X] · CPA ↓ 28%</p>
              </div>
            )}

            {active === 3 && (
              <div>
                <div className="ps-in relative flex items-center justify-between rounded-lg bg-[#E3F4EC] px-2.5 py-2">
                  <span className="text-[10.5px] font-semibold text-night">Added to cart</span>
                  <span className="flex items-center gap-2">
                    <span className="ps-pop rounded-full bg-[#E2583E] px-2 py-0.5 text-[8px] font-bold text-white" style={{ animationDelay: "0.4s" }}>Today</span>
                    <span className="font-mono text-[14px] font-bold text-up">+128</span>
                  </span>
                </div>
                <div className="ps-in mt-2 rounded-lg border border-line p-2.5" style={{ animationDelay: "0.1s" }}>
                  <div className="flex items-center justify-between text-[9px] font-semibold text-mute"><span>Revenue from ads</span><span className="font-mono text-[11px] text-night">₹[X]</span></div>
                  <svg viewBox="0 0 200 44" className="mt-1 w-full" aria-hidden="true">
                    <path className="ps-line" pathLength={1} d="M0 38 L25 34 L50 35 L75 27 L100 24 L125 18 L150 14 L175 10 L200 6" fill="none" stroke="#0E8FA8" strokeWidth="2" />
                  </svg>
                </div>
                <div className="mt-2 flex h-14 items-end gap-1.5">
                  {DAYS.map((h, i) => (
                    <span key={i} className={`ps-grow flex-1 rounded-t ${i === DAYS.length - 1 ? "bg-[#F26B4E]" : "bg-ice"}`} style={{ height: `${h}%`, animationDelay: `${i * 0.06}s` }} />
                  ))}
                </div>
                <div className="mt-1 flex justify-between text-[8px] font-semibold text-mute">{["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i}>{d}</span>)}</div>
                <div className="ps-in mt-2 flex items-center justify-between border-t border-line pt-2 text-[9.5px] font-semibold text-night" style={{ animationDelay: "0.3s" }}><span>CPA ↓ 28%</span><span>Repeat buyers ↑ 19%</span></div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-line pt-2 text-[8.5px] font-semibold text-mute">
          <span>Illustrative campaign · sample data</span>
          <span>Studio preview</span>
        </div>
      </div>

      {/* Mobile: one row of small chips, no float. */}
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1 md:hidden">
        {FLOATERS.map((f) => (
          <span key={f.label} className="flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-white px-2 py-1 text-[9.5px] font-semibold text-night shadow-[0_6px_14px_-10px_rgba(3,56,85,0.5)]">
            <span className={`flex size-5 items-center justify-center rounded-md ${f.tone}`}>{f.icon}</span>
            {f.short}
          </span>
        ))}
      </div>
    </div>
  );
}
