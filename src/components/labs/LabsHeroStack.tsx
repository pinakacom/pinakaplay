import { Check } from "lucide-react";
import { Icon } from "../Icon";

const LAYERS = [
  { icon: "bot", layer: "Layer 3", title: "AI agents and RAG", text: "LLMs in production, evaluated and guarded", top: true },
  { icon: "layout", layer: "Layer 2", title: "Your product", text: "Strategy, UX, MVP, scale-up" },
  { icon: "database", layer: "Layer 1", title: "Open-source ERP core", text: "Finance, inventory, outlets" },
];

const PLATFORMS = ["AWS", "Azure", "Google Cloud", "Kubernetes", "PostgreSQL", "Python", "TypeScript"];

/** Labs hero visual: one stack, one crew, from the ERP core to AI in production. */
export function LabsHeroStack() {
  return (
    <div
      role="img"
      aria-label="Your stack, one crew: an F&B ERP rollout in week 6 of 12, AI agents and RAG on Layer 3, the product on Layer 2 and the open-source ERP core on Layer 1, running on AWS, Azure, Google Cloud, Kubernetes, PostgreSQL, Python and TypeScript."
      className="relative overflow-hidden rounded-[26px] bg-night p-4 text-white shadow-[0_30px_70px_-40px_rgba(3,56,85,0.75)] md:p-5"
      style={{ clipPath: "polygon(0 0, calc(100% - 34px) 0, 100% 34px, 100% 100%, 0 100%)" }}
    >
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.10] [background-image:radial-gradient(#C7FFFF_1px,transparent_1px)] [background-size:22px_22px]" />
      <div aria-hidden="true" className="absolute -right-16 -top-20 size-[260px] rounded-full bg-[#0A6EB4] opacity-30 blur-[70px]" />

      <div className="relative flex items-center justify-between gap-3">
        <p className="text-[13px] font-bold tracking-[-0.01em]">Your stack, one crew</p>
        <span className="hidden shrink-0 rounded-full border border-white/15 px-2 py-1 text-[9px] font-semibold text-haze sm:inline">
          One team, end to end
        </span>
      </div>

      {/* Live rollout sample */}
      <div className="relative mt-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[11.5px] font-semibold">F&amp;B ERP rollout</p>
          <p className="font-mono text-[10px] text-haze">Week 6 of 12</p>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <span className="block h-full w-[52%] rounded-full bg-[linear-gradient(90deg,#C7FFFF,#7EE7FF)]" />
        </div>
        <ol className="mt-2 flex items-center gap-3 text-[9.5px] font-semibold">
          <li className="flex items-center gap-1 text-[#A8E6CF]"><Check className="size-3" strokeWidth={3} /> Fit check</li>
          <li className="flex items-center gap-1 text-ice"><span className="size-1.5 rounded-full bg-ice" /> Outlets live</li>
          <li className="text-haze">Recipe costing</li>
        </ol>
      </div>

      {/* Layers */}
      <div className="relative mt-2.5 flex flex-col gap-1.5">
        {LAYERS.map((l) => (
          <div
            key={l.title}
            className={`flex items-center gap-3 rounded-xl border p-2.5 ${l.top ? "border-ice/35 bg-[#0A4E73]" : "border-white/10 bg-white/[0.03]"}`}
          >
            <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${l.top ? "bg-ice text-night" : "bg-white/10 text-ice"}`}>
              <Icon name={l.icon} className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[11.5px] font-semibold leading-4">{l.title}</p>
              <p className="text-[10px] leading-4 text-haze">{l.text}</p>
            </div>
            <span className={`ml-auto shrink-0 rounded-full px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.08em] ${l.top ? "bg-ice/15 text-ice" : "bg-white/5 text-haze"}`}>
              {l.layer}
            </span>
          </div>
        ))}
      </div>

      <div className="relative mt-3 flex flex-wrap gap-x-3 gap-y-1 border-t border-white/10 pt-2.5 text-[9px] font-semibold uppercase tracking-[0.06em] text-haze">
        {PLATFORMS.map((p) => <span key={p}>{p}</span>)}
      </div>
    </div>
  );
}
