import { labs } from "@/content/labs";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "../layout/SiteShell";
import { BusinessHero } from "../sections/business-hero";
import { CategoryBands } from "../sections/category-bands";
import { Blocks } from "../sections/blocks";
import { CtaBand, Faq, Marquee, Pillars, Trust } from "../sections/home";
import { Icon } from "../Icon";
import { SiteLink } from "../SiteLink";
import { LabsPricing } from "./LabsPricing";
import { detailAccent } from "@/lib/detail-accents";
import { StructuredData } from "../seo/StructuredData";
import { CALENDLY_URL } from "@/lib/sites";

const SERVICES = [
  { slug: "ai-infrastructure", icon: "server-cog", title: "AI infrastructure", text: "Agents, RAG and LLMs running in production.", count: "8 services" },
  { slug: "product", icon: "layout", title: "Product Consulting", text: "From strategy and UX to MVP and scale-up.", count: "6 services" },
  { slug: "erp", icon: "database-zap", title: "ERP", text: "Open-source ERP for six industries.", count: "6 workstreams" },
  { slug: "launchpad", icon: "rocket", title: "Launchpad", text: "AI pods that grow into your own centre.", count: "Pod → Nano GCC → GCC", href: "#launchpad" },
];

function WhatWeBuild() {
  return (
    <section className="section bg-paper">
      <div className="container-x">
        <div className="reveal max-w-[720px]">
          <p className="eyebrow text-mute">What we build</p>
          <h2 className="h-section mt-3 text-night">Four ways in. Start with one.</h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => {
            const accent = detailAccent(i);
            const card = (
              <article className="labs-tile group flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-night/25 hover:shadow-[0_18px_34px_-26px_rgba(3,56,85,0.5)]">
                <span className="flex size-11 items-center justify-center rounded-xl" style={{ background: accent.bg, color: accent.ink }}>
                  <Icon name={s.icon} className="size-[22px]" />
                </span>
                <h3 className="mt-4 text-[18px] leading-6 text-night">{s.title}</h3>
                <p className="mt-1 flex-1 text-[13px] leading-5 text-slate">{s.text}</p>
                <p className="mt-4 flex items-center justify-between gap-2 text-[11.5px] font-bold" style={{ color: accent.ink }}>
                  {s.count}
                  <ArrowRight className="tile-arrow size-3.5" />
                </p>
              </article>
            );
            return s.href ? (
              <div key={s.slug} className="reveal" style={{ transitionDelay: `${i * 120}ms` }}>
                <SiteLink href={s.href} className="block h-full">{card}</SiteLink>
              </div>
            ) : (
              <div key={s.slug} id={s.slug} data-nav-section={s.slug} className="reveal scroll-mt-20" style={{ transitionDelay: `${i * 120}ms` }}>
                {card}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LabsHome() {
  const { home, pages } = labs;
  const playbooks = pages.find((p) => p.slug === "playbooks");

  return (
    <SiteShell site="labs">
      <StructuredData site="labs" faqs={home.faq} />
      <BusinessHero site="labs" />
      <Marquee data={home.marquee} />

      <div data-nav-section="">
        <Pillars
          data={home.pillars}
          site="labs"
          eyebrow="How we deliver"
          cta={{ label: "Book a free call", path: CALENDLY_URL }}
        />
      </div>

      <WhatWeBuild />

      {/* Launchpad keeps its full section, unchanged. */}
      <CategoryBands site="labs" slugs={["launchpad"]} />

      <section id="playbooks" data-nav-section="playbooks" className="scroll-mt-20 bg-sand pt-20 md:pt-24">
        <div className="container-x">
          <div className="reveal max-w-[720px]">
            <p className="eyebrow text-mute">Playbooks</p>
            <h2 className="h-section mt-3 text-night">Week by week. No guesswork.</h2>
            <p className="mt-4 text-slate">Sample plans with the stages, timeline and team — each clearly marked as a sample.</p>
          </div>
        </div>
        {playbooks && <div className="mt-8"><Blocks blocks={playbooks.blocks} site="labs" /></div>}
      </section>

      <LabsPricing />

      <CategoryBands site="labs" slugs={["how-we-work"]} />

      <div id="trust" className="scroll-mt-20"><Trust items={home.trust} /></div>
      <div id="questions" className="reveal scroll-mt-20"><Faq items={home.faq} /></div>
      <div id="contact" data-nav-section="" className="reveal scroll-mt-20" style={{ transitionDelay: "100ms" }}>
        <CtaBand title={home.cta.title} sub={home.cta.sub} site="labs" />
      </div>
    </SiteShell>
  );
}
