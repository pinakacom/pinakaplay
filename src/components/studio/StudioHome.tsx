import { ArrowRight, Calendar, Check, Target } from "lucide-react";
import { STUDIO_PAGE as S } from "@/content/studio-page";
import { SiteShell } from "../layout/SiteShell";
import { SiteLink } from "../SiteLink";
import { Icon } from "../Icon";
import { Faq } from "../sections/home";
import { StudioHeroDashboard } from "./StudioHeroDashboard";
import { StudioWorkGrid } from "./StudioWorkGrid";
import { CampaignStudio } from "./CampaignStudio";
import { PartnerProgram, type PartnerProgramData } from "../sections/partner-program";
import { CALENDLY_URL, CONTACT_EMAIL, PARENT, asset, resolve } from "@/lib/sites";

const PARTNERS: PartnerProgramData = {
  eyebrow: "Partners",
  titleA: "Create with Pinaka Studio.",
  titleB: "Shoots, reels and ads for growing brands.",
  intro: "Studios, creators and freelance talent join briefs for D2C, retail and food brands.",
  types: [
    { icon: "camera", title: "Partner studios", text: "Shoot floors and crews for product and food shoots." },
    { icon: "star", title: "Creators and influencers", text: "Reels, UGC-style ads and launches for brands." },
    { icon: "palette", title: "Editors and designers", text: "Video editing, motion, statics and AI creatives." },
    { icon: "users", title: "Talent and locations", text: "Models, voice-over artists and shoot locations." },
  ],
  steps: [
    { title: "Apply", text: "Share your portfolio." },
    { title: "Get matched", text: "Briefs that fit your craft." },
    { title: "Create and get paid", text: "Clear briefs, on-time payouts." },
  ],
  primary: { label: "Join as a partner", path: `mailto:${CONTACT_EMAIL}?subject=Pinaka%20Studio%20partner` },
  secondary: { label: "Get a free audit", path: CALENDLY_URL },
  accent: "#0E7490",
  tone: "sand",
};

function Head({ eyebrow, title, intro, center = false }: { eyebrow: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={`reveal ${center ? "mx-auto max-w-[720px] text-center" : "max-w-[760px]"}`}>
      <p className="eyebrow text-mute">{eyebrow}</p>
      <h2 className="h-section mt-3 text-night">{title}</h2>
      {intro && <p className="mt-4 text-slate">{intro}</p>}
    </div>
  );
}

function StudioHomeContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#EAF8FB_0%,#FFFFFF_100%)]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 size-[560px] rounded-full bg-[#7EE7FF] opacity-25 blur-[100px]" />
        <div className="container-x relative grid items-center gap-8 py-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:py-20">
          <div className="min-w-0">
            <span className="ps-hero-in inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.08em] text-ocean shadow-[0_4px_14px_-8px_rgba(3,56,85,0.45)]" style={{ animationDelay: "0s" }}>
              <Icon name="sparkles" className="sparkle-twinkle size-4 text-night" strokeWidth={1.8} />
              {S.hero.eyebrow}
            </span>
            <h1 className="mt-5 max-w-[620px] text-[42px] font-extrabold leading-[1.02] tracking-[-0.04em] text-night sm:text-[52px] lg:text-[54px]">
              <span className="ps-hero-in block" style={{ animationDelay: "0.1s" }}>{S.hero.titleA}</span>
              <span className="ps-hero-in mt-1 block" style={{ animationDelay: "0.25s" }}>
                <span className="ps-sweep-text inline-block">{S.hero.titleB}</span>
              </span>
            </h1>
            <p className="ps-hero-in mt-5 max-w-[520px] text-[17px] font-medium text-slate md:text-[19px]" style={{ animationDelay: "0.4s" }}>{S.hero.intro}</p>
            <div className="ps-hero-in mt-7 flex flex-col gap-2 sm:flex-row sm:flex-nowrap sm:items-center sm:gap-2.5" style={{ animationDelay: "0.55s" }}>
              <SiteLink href={resolve(S.hero.primary.path, "studio")} className="group btn-dark h-12 rounded-xl px-4 text-[13.5px] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-18px_rgba(3,56,85,0.55)]">
                <Calendar className="size-4" /> {S.hero.primary.label}
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </SiteLink>
              <SiteLink href={S.hero.secondary.path} className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl border border-night/15 bg-white px-4 text-[13px] font-semibold text-night transition-colors duration-200 hover:border-ocean hover:bg-[#EAF8FB]">
                <Target className="size-4" /> {S.hero.secondary.label}
              </SiteLink>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5">
              {S.hero.points.map((p, i) => (
                <li key={p.label} className="ps-hero-in flex items-center gap-2 text-[12px] font-semibold text-slate" style={{ animationDelay: `${0.7 + i * 0.1}s` }}>
                  <span className="flex size-7 items-center justify-center rounded-lg bg-white text-ocean shadow-[0_2px_8px_-4px_rgba(3,56,85,0.4)]">
                    <Icon name={p.icon} className="size-3.5" strokeWidth={1.8} />
                  </span>
                  {p.label}
                </li>
              ))}
            </ul>
          </div>
          <StudioHeroDashboard />
        </div>
      </section>

      {/* Channel rail */}
      <section aria-label="Ad channels" className="overflow-hidden border-y border-line bg-paper py-6">
        <div className="container-x">
          <p className="text-center text-[10.5px] font-bold uppercase tracking-[0.1em] text-mute">We run ads where your buyers are</p>
        </div>
        <div className="mt-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <div className="flex w-max animate-marquee items-center gap-10 px-3" style={{ animationDuration: "34s" }}>
            {[...S.channels, ...S.channels].map((c, i) => (
              <span key={`${c.name}-${i}`} className="text-[20px] font-extrabold tracking-[-0.03em] text-mute/40 transition-colors hover:text-ocean" title={c.name}>
                {c.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Audiences */}
      <section className="section bg-paper">
        <div className="container-x">
          <Head eyebrow="Who it's for" title="Built for brands that sell." />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {S.audiences.map((a) => (
              <article key={a.title} className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-night">
                <img src={asset(a.image)} alt={a.alt} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-white/15 text-ice"><Icon name={a.icon} className="size-4" /></span>
                  <h3 className="mt-3 text-[20px] leading-6">{a.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" data-nav-section="services" className="section scroll-mt-20 bg-sand">
        <span id="ai-content" className="block scroll-mt-20" aria-hidden="true" />
        <span id="performance" className="block scroll-mt-20" aria-hidden="true" />
        <span id="engagement" className="block scroll-mt-20" aria-hidden="true" />
        <div className="container-x">
          <Head eyebrow="What we do" title="One team. Content to conversions." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {S.services.map((s) => (
              <article key={s.title} className="rounded-2xl border border-line bg-white p-5">
                <span className="flex size-12 items-center justify-center rounded-xl bg-ice text-night"><Icon name={s.icon} className="size-6" /></span>
                <h3 className="mt-4 text-[18px] text-night">{s.title}</h3>
                <p className="mt-1 text-[13px] text-slate">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Campaign Studio */}
      <CampaignStudio />

      {/* Work */}
      <section id="work" data-nav-section="work" className="section scroll-mt-20 bg-paper">
        <span id="samples" className="block scroll-mt-20" aria-hidden="true" />
        <div className="container-x">
          <Head eyebrow="Work" title="See what we make." intro="Studio concepts, made to show creative direction and format." />
          <StudioWorkGrid />
          <div className="mt-6">
            <SiteLink href="#creative-audit" className="link-arrow text-night">Want this for your brand? Get a creative strategy audit <ArrowRight className="size-4" /></SiteLink>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-sand">
        <div className="container-x">
          <Head eyebrow="How it works" title="Small moves, every week." />
          <div className="mt-10 grid gap-3 md:grid-cols-4">
            {S.process.map((p, i) => (
              <article key={p.title} className="relative rounded-2xl border border-line bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="flex size-9 items-center justify-center rounded-full bg-night font-mono text-[11px] font-bold text-white">{i + 1}</span>
                  <span className="flex size-9 items-center justify-center rounded-lg bg-ice text-ocean"><Icon name={p.icon} className="size-4" /></span>
                </div>
                <h3 className="mt-4 text-[18px] text-night">{p.title}</h3>
                <p className="mt-1 text-[12.5px] text-slate">{p.text}</p>
                {i < S.process.length - 1 && <ArrowRight className="absolute -right-3 top-1/2 hidden size-4 -translate-y-1/2 text-mute md:block" />}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Growth audit */}
      <section id="growth-audit" data-nav-section="" className="section scroll-mt-20 bg-paper">
        <span id="audit" className="block scroll-mt-20" aria-hidden="true" />
        <div className="container-x">
          <div className="grid items-center gap-8 rounded-[32px] bg-[#EAF8FB] p-6 md:p-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow text-ocean">Free growth audit</p>
              <h2 className="h-section mt-3 text-night">{S.growthAudit.title}</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {S.growthAudit.points.map((p) => (
                  <li key={p.text} className="flex items-start gap-2.5 text-[13px] text-night">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-white text-ocean"><Icon name={p.icon} className="size-4" /></span>
                    {p.text}
                  </li>
                ))}
              </ul>
              <SiteLink href={S.growthAudit.cta.path} className="btn-dark mt-6 h-11"><Calendar className="size-4" /> {S.growthAudit.cta.label}</SiteLink>
            </div>
            <AuditReport />
          </div>
        </div>
      </section>

      {/* Creative audit */}
      <section id="creative-audit" data-nav-section="" className="section scroll-mt-20 bg-sand">
        <div className="container-x">
          <div className="grid items-center gap-8 rounded-[32px] border border-line bg-white p-6 md:p-10 lg:grid-cols-[1.05fr_0.95fr]">
            <CreativeAuditVisual />
            <div>
              <p className="eyebrow text-ocean">Creative strategy audit</p>
              <h2 className="h-section mt-3 text-night">{S.creativeAudit.title}</h2>
              <p className="mt-3 text-slate">{S.creativeAudit.sub}</p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {S.creativeAudit.points.map((p) => (
                  <li key={p.text} className="flex items-start gap-2.5 text-[12.5px] text-night">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-ice text-ocean"><Icon name={p.icon} className="size-4" /></span>
                    {p.text}
                  </li>
                ))}
              </ul>
              <SiteLink href={S.creativeAudit.cta.path} className="btn-dark mt-6 h-11"><Target className="size-4" /> {S.creativeAudit.cta.label}</SiteLink>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" data-nav-section="pricing" className="section scroll-mt-20 bg-paper">
        <span id="packs" className="block scroll-mt-20" aria-hidden="true" />
        <div className="container-x">
          <Head eyebrow="Pricing" title="Packs with no expiry." center />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {S.pricing.map((p) => (
              <article key={p.name} className={`flex flex-col rounded-2xl p-6 ${p.featured ? "bg-night text-white" : "border border-line bg-white"}`}>
                <div className="flex min-h-6 items-center justify-between gap-2">
                  <h3 className={`text-[22px] ${p.featured ? "text-white" : "text-night"}`}>{p.name}</h3>
                  {p.badge && <span className="pill bg-ice text-night">{p.badge}</span>}
                </div>
                <p className={`mt-4 font-sans text-[30px] font-semibold tracking-[-0.02em] ${p.featured ? "text-white" : "text-night"}`}>{p.price}</p>
                {p.priceUsd ? (
                  <p className={`mt-1 text-[14px] font-semibold ${p.featured ? "text-ice" : "text-slate"}`}>{p.priceUsd}</p>
                ) : null}
                <p className={`mt-1 text-[13px] ${p.featured ? "text-haze" : "text-slate"}`}>{p.note}</p>
                <ul className="mt-5 flex flex-1 flex-col gap-2.5">
                  {p.features.map((f) => <li key={f} className={`flex items-start gap-2.5 text-[13px] ${p.featured ? "text-white" : "text-night"}`}><Check className={`mt-0.5 size-3.5 shrink-0 ${p.featured ? "text-ice" : "text-up"}`} strokeWidth={2.5} /> {f}</li>)}
                </ul>
                <SiteLink href={p.cta.path} className={`${p.featured ? "btn-ice" : "btn-dark"} mt-7 h-11`}>{p.cta.label}</SiteLink>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-[13px] text-mute">Not sure? <SiteLink href={CALENDLY_URL} className="font-semibold text-night underline underline-offset-2">Start with a free growth audit →</SiteLink></p>
          <p className="mt-2 text-center text-[11.5px] text-mute">Prices in INR or USD, excluding applicable taxes. Ad spend is paid directly to the platforms.</p>
        </div>
      </section>

      <PartnerProgram data={PARTNERS} />

      {/* Trust */}
      <section id="trust" className="border-y border-line bg-white py-10">
        <div className="container-x">
          <h2 className="text-[24px] text-night">Your brand. Your data.</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {S.trust.map((t) => (
              <div key={t.title} className="flex items-start gap-3 rounded-2xl bg-paper p-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-night"><Icon name={t.icon} className="size-4" /></span>
                <div>
                  <h3 className="text-[14px] font-semibold text-night">{t.title}</h3>
                  <p className="mt-0.5 text-[12px] text-slate">{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <div id="faq" data-nav-section="faq" className="scroll-mt-20">
        <Faq items={S.faq} title="Before you book." />
      </div>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#033855_0%,#0E7490_60%,#22A7C5_100%)] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/2 size-80 -translate-y-1/2 rounded-full bg-ice opacity-10 blur-3xl" />
        <div className="container-x relative py-16 text-center md:py-20">
          <h2 className="mx-auto max-w-[680px] text-[32px] font-extrabold leading-[1.05] tracking-[-0.03em] text-white md:text-[42px]">Find out what's holding your ads back.</h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <SiteLink href={CALENDLY_URL} className="btn-ice h-11"><Calendar className="size-4" /> Get a free growth audit</SiteLink>
            <SiteLink href="#creative-audit" className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/30 px-4 text-[13px] font-semibold text-white hover:bg-white/10"><Target className="size-4" /> Get a creative strategy audit</SiteLink>
            <SiteLink href={PARENT.whatsapp} className="inline-flex h-11 items-center gap-2 rounded-lg px-4 text-[13px] font-semibold text-ice hover:text-white"><Icon name="message" className="size-4" /> WhatsApp</SiteLink>
          </div>
        </div>
      </section>
    </>
  );
}

function AuditReport() {
  return (
    <div className="relative rounded-2xl border border-line bg-white p-4 shadow-[0_24px_50px_-30px_rgba(3,56,85,0.35)] md:p-5">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <p className="text-[12px] font-bold text-night">Growth audit · sample</p>
        <span className="pill bg-frame text-mute">Sample</span>
      </div>
      <div className="mt-3 space-y-2">
        {[
          { label: "Tracking", value: "Gap found", tone: "bg-[#FFE0D6] text-[#D64B2A]" },
          { label: "Wasted spend", value: "2 campaigns", tone: "bg-[#FFE0D6] text-[#D64B2A]" },
          { label: "ROAS by campaign", value: "Check", tone: "bg-[#FEF3C7] text-[#92400E]" },
          { label: "Quick wins", value: "3 ready", tone: "bg-[#E3F4EC] text-up" },
        ].map((r) => (
          <div key={r.label} className="flex items-center gap-3 rounded-lg border border-line px-3 py-2.5">
            <span className="text-[10.5px] font-semibold text-night">{r.label}</span>
            <span className="ml-auto"><span className={`rounded-full px-2 py-0.5 text-[8px] font-bold ${r.tone}`}>{r.value}</span></span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[9px] font-semibold text-mute"><span>Account · tracking · creative</span><span>1 of 4 pages</span></div>
    </div>
  );
}

function CreativeAuditVisual() {
  return (
    <div className="relative">
      <div className="relative mx-auto aspect-[4/5] w-full max-w-[300px] overflow-hidden rounded-2xl bg-[linear-gradient(145deg,#0E7490,#22A7C5)] p-4 text-white shadow-[0_24px_50px_-28px_rgba(3,56,85,0.5)]">
        <span className="absolute left-3 top-3 rounded bg-[#D64B2A] px-2 py-1 text-[8px] font-bold">Weak hook ✗</span>
        <span className="absolute right-3 bottom-3 rounded bg-[#15803D] px-2 py-1 text-[8px] font-bold">Strong CTA ✓</span>
        <p className="mt-10 text-[10px] font-bold uppercase tracking-[0.1em] text-ice">New season</p>
        <p className="mt-1 max-w-[150px] text-[24px] font-extrabold leading-6">Small rituals. Big energy.</p>
        <span className="mt-6 flex size-10 items-center justify-center rounded-full bg-white/15"><Icon name="clapperboard" className="size-4" /></span>
        <div className="absolute inset-x-4 bottom-12 flex gap-1"><span className="h-1 flex-1 rounded-full bg-white/40" /><span className="h-1 flex-1 rounded-full bg-white/20" /><span className="h-1 flex-1 rounded-full bg-white/20" /></div>
      </div>
      <div className="mx-auto mt-3 grid max-w-[300px] grid-cols-3 gap-2">
        {["Hook 01", "Hook 02", "Hook 03"].map((h, i) => (
          <div key={h} className="aspect-[4/5] rounded-lg border border-line bg-frame p-2">
            <span className="block h-1.5 w-1/2 rounded-full bg-mute/30" />
            <span className="mt-2 block text-[8px] font-bold uppercase tracking-[0.06em] text-mute">{h}</span>
            <span className={`mt-2 block h-8 rounded ${i === 0 ? "bg-[#FFE0D6]" : i === 1 ? "bg-ice" : "bg-[#F3E3C9]"}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function StudioHome() {
  return (
    <SiteShell site="studio">
      <StudioHomeContent />
    </SiteShell>
  );
}
