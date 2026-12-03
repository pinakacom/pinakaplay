import { ArrowRight, Check } from "lucide-react";
import { SHOP_PAGE as S } from "@/content/shop-page";
import { SiteShell } from "../layout/SiteShell";
import { SiteLink } from "../SiteLink";
import { Icon } from "../Icon";
import { Faq, Trust } from "../sections/home";
import { ContactOptions } from "../sections/contact-cta";
import { ShopHeroDevices } from "./ShopHeroDevices";
import { ShopPlatform } from "./ShopPlatform";
import { ShopInsights } from "./ShopInsights";
import { ShopPricing } from "./ShopPricing";
import { ShopUseCases } from "./ShopUseCases";
import { ShopRoles } from "./ShopRoles";
import { PartnerProgram, type PartnerProgramData } from "../sections/partner-program";
import { StructuredData } from "../seo/StructuredData";
import { resolve, CALENDLY_URL, CONTACT_EMAIL, asset } from "@/lib/sites";

const PARTNERS: PartnerProgramData = {
  eyebrow: "Partners",
  titleA: "Grow with Pinaka Shop.",
  titleB: "Bring stores online and to the counter.",
  intro: "Set up, sell or integrate Pinaka Shop for D2C brands, retail stores and restaurants.",
  types: [
    { icon: "store", title: "Implementation", text: "Set up stores, POS, menus and catalogues for clients." },
    { icon: "users", title: "Resellers and referrers", text: "IT vendors, consultants and CA firms who recommend us." },
    { icon: "plug", title: "Integrations", text: "Payments, logistics and marketplaces that plug in." },
    { icon: "briefcase", title: "Agencies", text: "Web, design and D2C agencies building on Shop." },
  ],
  steps: [
    { title: "Apply", text: "Tell us who you serve." },
    { title: "Get onboarded", text: "Training, demo store and sales kit." },
    { title: "Grow together", text: "Shared leads and support." },
  ],
  primary: { label: "Become a partner", path: `mailto:${CONTACT_EMAIL}?subject=Pinaka%20Shop%20partner` },
  secondary: { label: "Book a demo", path: CALENDLY_URL },
  accent: "#0369A1",
  tone: "paper",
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

function BarCard({ title, rows, featured = false }: { title: string; rows: readonly { label: string; width: number; value: string }[]; featured?: boolean }) {
  return (
    <div className={`rounded-2xl p-6 ${featured ? "bg-night text-white" : "border border-line bg-white"}`}>
      <p className={`eyebrow ${featured ? "text-ice" : "text-mute"}`}>{title}</p>
      <div className="mt-5 space-y-3">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center gap-3 text-[12px]">
            <span className={`w-[112px] shrink-0 ${featured ? "text-white/85" : "text-night"}`}>{r.label}</span>
            <span className={`h-2 flex-1 overflow-hidden rounded-full ${featured ? "bg-white/15" : "bg-frame"}`}>
              <span className="block h-full rounded-full" style={{ width: `${r.width}%`, background: featured ? "var(--color-ice)" : "var(--color-down)" }} />
            </span>
            <span className={`w-[50px] shrink-0 text-right font-semibold ${featured ? "text-ice" : "text-down"}`}>{r.value}</span>
          </div>
        ))}
      </div>
      <p className={`mt-5 border-t pt-4 text-[13px] font-semibold ${featured ? "border-white/15 text-white" : "border-line text-down"}`}>
        {featured ? "One monthly bill ✓" : "Bill keeps growing ↑"}
      </p>
    </div>
  );
}

function AudienceCard({ audience }: { audience: (typeof S.audiences)[number] }) {
  return (
    <article id={audience.id} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={asset(audience.image)} alt={audience.alt} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <span className="flex size-9 items-center justify-center rounded-lg bg-white/15 text-ice"><Icon name={audience.icon} className="size-4" /></span>
          <h3 className="mt-3 text-[20px] leading-6 text-white">{audience.title}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[13px] font-medium text-slate">{audience.subtitle}</p>
        <ul className="mt-4 flex flex-1 flex-col gap-2">
          {audience.wins.map((w) => (
            <li key={w} className="flex items-start gap-2 text-[12.5px] text-night"><Check className="mt-0.5 size-3.5 shrink-0 text-up" strokeWidth={2.5} /> {w}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function CompareCell({ value, good }: { value: string; good?: boolean }) {
  return (
    <span className="inline-flex items-start gap-1.5 text-[13px] text-night">
      {good ? <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-up" strokeWidth={2.5} /> : null}
      {value}
    </span>
  );
}

function ShopHomeContent() {
  const titleWords = S.hero.titleB.split(" ");
  const titleLead = titleWords.slice(0, -2).join(" ");
  const titleTail = titleWords.slice(-2).join(" ");
  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#E8F6FF_0%,#FFFFFF_100%)]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 size-[560px] rounded-full bg-[#7EE7FF] opacity-20 blur-[100px]" />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-[0.92fr_1.08fr] lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.08em] text-ocean shadow-[0_4px_14px_-8px_rgba(3,56,85,0.45)]">
              <Icon name="sparkles" className="size-4 text-night" strokeWidth={1.8} />
              {S.hero.eyebrow}
            </span>
            <h1 className="mt-5 max-w-[660px] text-balance text-[42px] font-extrabold leading-[1.02] tracking-[-0.04em] text-night sm:text-[52px] lg:text-[52px]">
              {S.hero.titleA}
              <br />
              <span className="text-ocean">{titleLead} <span className="whitespace-nowrap">{titleTail}</span></span>
            </h1>
            <p className="mt-5 max-w-[500px] text-[17px] font-medium text-slate md:text-[19px]">{S.hero.intro}</p>

            <div className="mt-6 grid max-w-[430px] grid-cols-6 gap-2 md:mt-7 md:gap-3">
              {[
                { icon: "store", label: "Store" },
                { icon: "phone", label: "Apps" },
                { icon: "receipt", label: "POS" },
                { icon: "message", label: "WhatsApp" },
                { icon: "layout", label: "Pages" },
                { icon: "sparkles", label: "AI", dark: true },
              ].map((c) => (
                <div key={c.label} className="flex flex-col items-center gap-1.5">
                  <span className={`flex size-11 items-center justify-center rounded-xl shadow-[0_8px_20px_-14px_rgba(3,56,85,0.45)] md:size-12 ${c.dark ? "bg-night text-ice" : "bg-white text-ocean"}`}>
                    <Icon name={c.icon} className="size-5 md:size-6" strokeWidth={1.6} />
                  </span>
                  <span className="text-[10.5px] font-semibold text-slate md:text-[11px]">{c.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <SiteLink href={resolve(S.hero.primary.path, "shop")} className="btn-dark h-12 rounded-xl px-6 text-[15px]">{S.hero.primary.label} <ArrowRight className="size-4" /></SiteLink>
              <SiteLink href={resolve(S.hero.secondary.path, "shop")} className="link-arrow text-[14px] text-night">{S.hero.secondary.label} <ArrowRight className="size-4" /></SiteLink>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2">
              {S.hero.trust.map((t) => (
                <li key={t.label} className="flex items-center gap-2 rounded-full bg-white px-2.5 py-1.5 text-[11.5px] font-semibold text-night shadow-[0_4px_14px_-10px_rgba(3,56,85,0.45)] md:text-[12.5px]">
                  <span className="flex size-6 items-center justify-center rounded-md bg-[#E8F6FF] text-ocean">
                    <Icon name={t.icon} className="size-3.5" strokeWidth={1.75} />
                  </span>
                  {t.label}
                </li>
              ))}
            </ul>
          </div>
          <ShopHeroDevices />
        </div>
      </section>

      <section id="why-switch" data-nav-section="why-switch" className="section relative scroll-mt-20 overflow-hidden bg-paper">
        <div className="container-x relative">
          <Head eyebrow={S.why.eyebrow} title={S.why.title} />
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <BarCard title="Global platform" rows={S.why.global} />
            <BarCard title="Pinaka Shop" rows={S.why.pinaka} featured />
          </div>
          <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl bg-ice px-5 py-4 md:flex-row md:items-center">
            <p className="max-w-[760px] text-[14px] text-night"><span className="font-semibold">The maths:</span> {S.why.math}</p>
            <SiteLink href={resolve(S.why.cta.path, "shop")} className="link-arrow shrink-0 text-night">{S.why.cta.label} <ArrowRight className="size-4" /></SiteLink>
          </div>
        </div>
      </section>

      <span id="features" className="block scroll-mt-20" aria-hidden="true" />
      <ShopPlatform />
      <ShopInsights />

      <section id="who-its-for" data-nav-section="who-its-for" className="section scroll-mt-20 bg-paper">
        <span id="solutions" className="block scroll-mt-20" aria-hidden="true" />
        <div className="container-x">
          <Head eyebrow="Who it's for" title="Built for how your business actually sells." />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {S.audiences.map((a) => <AudienceCard key={a.id} audience={a} />)}
          </div>
        </div>
      </section>

      <ShopUseCases />
      <ShopRoles />

      <section id="compare" data-nav-section="compare" className="section scroll-mt-20 bg-sand">
        <div className="container-x">
          <Head eyebrow={S.compare.eyebrow} title={S.compare.title} />
          <div
            className="mt-10 overflow-x-auto rounded-2xl border border-line bg-white"
            role="region"
            aria-label="Pinaka Shop compared with Shopify"
            tabIndex={0}
          >
            <table className="w-full min-w-[760px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="bg-frame">
                  <th scope="col" className="px-5 py-4 font-sans text-[12px] font-semibold text-mute">What matters</th>
                  <th scope="col" className="bg-ice/60 px-5 py-4 font-sans text-[13px] font-semibold text-night">Pinaka Shop</th>
                  <th scope="col" className="px-5 py-4 font-sans text-[13px] font-semibold text-mute">Shopify (India)</th>
                </tr>
              </thead>
              <tbody>
                {S.compare.rows.map((r) => (
                  <tr key={r.label} className="border-t border-line align-top">
                    <th scope="row" className="px-5 py-4 font-sans text-[12.5px] font-semibold text-night">{r.label}</th>
                    <td className="bg-ice/25 px-5 py-4"><CompareCell value={r.pinaka} good={r.pinakaGood} /></td>
                    <td className="px-5 py-4 text-slate"><CompareCell value={r.global} good={r.globalGood} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[12px] text-mute">{S.compare.note}</p>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px]">
            {S.compare.sources.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-line underline-offset-2 hover:text-night"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="pricing" data-nav-section="pricing" className="section scroll-mt-20 bg-paper">
        <span id="early-access" className="block scroll-mt-20" aria-hidden="true" />
        <div className="container-x">
          <Head eyebrow={S.pricing.eyebrow} title={S.pricing.title} intro={S.pricing.intro} center />
          <ShopPricing />
        </div>
      </section>

      <section id="switching" data-nav-section="" className="section scroll-mt-20 bg-sand">
        <div className="container-x">
          <Head eyebrow={S.switching.eyebrow} title={S.switching.title} />
          <div className="mt-10 grid gap-2 md:grid-cols-4">
            {S.switching.steps.map((s, i) => (
              <div key={s.title} className="relative rounded-2xl border border-line bg-white p-5">
                <p className="font-mono text-[12px] font-bold text-ocean">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-[17px] text-night">{s.title}</h3>
                <p className="mt-1.5 text-[13px] text-slate">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PartnerProgram data={PARTNERS} />

      <div id="trust" data-nav-section="" className="scroll-mt-20">
        <Trust items={S.trust} title="Your business," highlight="your data." />
      </div>

      <div id="faq" data-nav-section="" className="scroll-mt-20">
        <Faq items={S.faq} title="Questions merchants ask us" />
      </div>

      <section id="demo" data-nav-section="" className="section scroll-mt-20 bg-sand">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Head eyebrow={S.demo.eyebrow} title={S.demo.title} intro={S.demo.intro} />
            <p className="mt-6 text-[12.5px] text-mute">We reply within one working day. NDA available on request.</p>
            <SiteLink href={CALENDLY_URL} className="btn-dark mt-5 h-11">
              Book a 30-minute demo <ArrowRight className="size-4" />
            </SiteLink>
            <p className="mt-2 text-[11.5px] text-mute">Or use WhatsApp or email below.</p>
          </div>
          <ContactOptions subject="Pinaka Shop demo" />
        </div>
      </section>
    </>
  );
}

export function ShopHome() {
  return (
    <SiteShell site="shop">
      <StructuredData site="shop" faqs={S.faq} />
      <ShopHomeContent />
    </SiteShell>
  );
}
