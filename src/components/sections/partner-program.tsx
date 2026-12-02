import { ArrowRight } from "lucide-react";
import { Icon } from "../Icon";
import { SiteLink } from "../SiteLink";
import { detailAccent } from "@/lib/detail-accents";

export type PartnerProgramData = {
  eyebrow: string;
  titleA: string;
  titleB: string;
  intro: string;
  types: { icon: string; title: string; text: string }[];
  steps: { title: string; text: string }[];
  primary: { label: string; path: string };
  secondary: { label: string; path: string };
  accent: string;
  tone: "paper" | "sand";
};

/** Compact partner programme: four ways in, three steps, one apply CTA. */
export function PartnerProgram({ data }: { data: PartnerProgramData }) {
  return (
    <section id="partners" data-nav-section="" className={`section scroll-mt-20 ${data.tone === "sand" ? "bg-sand" : "bg-paper"}`}>
      <div className="container-x">
        <div className="reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[720px]">
            <p className="eyebrow" style={{ color: data.accent }}>{data.eyebrow}</p>
            <h2 className="h-section mt-3 text-night">
              {data.titleA} <span style={{ color: data.accent }}>{data.titleB}</span>
            </h2>
            <p className="mt-3 max-w-[580px] text-slate">{data.intro}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <SiteLink href={data.primary.path} className="btn-dark h-11 px-5">
              {data.primary.label} <ArrowRight className="size-4" />
            </SiteLink>
            <SiteLink href={data.secondary.path} className="link-arrow h-11 text-night">
              {data.secondary.label} <ArrowRight className="size-4" />
            </SiteLink>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {data.types.map((t, i) => {
            const accent = detailAccent(i);
            return (
              <article key={t.title} className="reveal rounded-2xl border border-line bg-white p-4" style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="flex size-9 items-center justify-center rounded-lg" style={{ background: accent.bg, color: accent.ink }}>
                  <Icon name={t.icon} className="size-4" />
                </span>
                <h3 className="mt-3 text-[15px] leading-5 text-night">{t.title}</h3>
                <p className="mt-1 text-[12px] leading-[18px] text-slate">{t.text}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-frame p-4 sm:flex-row sm:items-center sm:gap-2">
          {data.steps.map((s, i) => (
            <div key={s.title} className="flex flex-1 items-center gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-night font-mono text-[10px] font-bold text-white">{i + 1}</span>
              <div className="min-w-0">
                <p className="text-[12px] font-semibold text-night">{s.title}</p>
                <p className="text-[11px] text-slate">{s.text}</p>
              </div>
              {i < data.steps.length - 1 && <ArrowRight className="ml-auto hidden size-3.5 shrink-0 text-mute sm:block" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
