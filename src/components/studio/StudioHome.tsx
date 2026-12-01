import { ArrowRight, Check } from "lucide-react";
import { STUDIO_PAGE as S } from "@/content/studio-page";
import { SiteShell } from "../layout/SiteShell";
import { SiteLink } from "../SiteLink";
import { Icon } from "../Icon";
import { Faq } from "../sections/home";
import { Photo } from "../sections/visuals";
import { LeadForm } from "../forms/LeadForm";
import { StudioHeroPreview } from "./StudioHeroPreview";
import { CALENDLY_URL, resolve } from "@/lib/sites";

function Head({ eyebrow, title, intro, center = false }: { eyebrow: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={`reveal ${center ? "mx-auto max-w-[720px] text-center" : "max-w-[760px]"}`}>
      <p className="eyebrow text-mute">{eyebrow}</p>
      <h2 className="h-section mt-3 text-night">{title}</h2>
      {intro && <p className="mt-4 text-slate">{intro}</p>}
    </div>
  );
}

function ServiceCard({ service, wide = false }: { service: (typeof S.services)[number]; wide?: boolean }) {
  const cardId = service.id === "ai-content" ? "content-studio" : service.id === "audit" ? "audit-service" : service.id;
  return (
    <article id={cardId} data-nav-section={service.id === "performance" || service.id === "engagement" ? service.id : undefined} className={`rounded-2xl border border-line bg-white p-6 ${wide ? "md:col-span-2" : ""}`}>
      <div className="flex items-start justify-between gap-4">
        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-ice text-night"><Icon name={service.icon} className="size-5" /></span>
        <span className="font-mono text-[12px] font-bold text-ocean">{service.number}</span>
      </div>
      <h3 className="mt-5 text-[22px] leading-7 text-night">{service.title}</h3>
      <p className="mt-2 text-[14px] font-medium text-slate">{service.text}</p>
      <ul className={`mt-5 grid gap-2 ${wide ? "md:grid-cols-2" : ""}`}>
        {service.points.map((p) => (
          <li key={p} className="flex items-start gap-2 text-[13px] text-night"><Check className="mt-0.5 size-3.5 shrink-0 text-up" strokeWidth={2.5} /> {p}</li>
        ))}
      </ul>
    </article>
  );
}

function StudioHomeContent() {
  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#EAF8FB_0%,#FFFFFF_100%)]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 size-[560px] rounded-full bg-[#7EE7FF] opacity-25 blur-[100px]" />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-[1.02fr_0.98fr] lg:py-24">
          <div>
            <span className="eyebrow text-ocean">{S.hero.eyebrow}</span>
            <h1 className="h-display mt-4 max-w-[700px] text-night">{S.hero.titleA} <span className="text-mute">{S.hero.titleB}</span></h1>
            <p className="mt-5 max-w-[560px] text-[17px] text-slate">{S.hero.intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <SiteLink href={resolve(S.hero.primary.path, "studio")} className="btn-dark h-11 px-5">{S.hero.primary.label} <ArrowRight className="size-4" /></SiteLink>
              <SiteLink href={resolve(S.hero.secondary.path, "studio")} className="link-arrow text-night">{S.hero.secondary.label} <ArrowRight className="size-4" /></SiteLink>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
              {S.hero.proof.map((p) => <li key={p} className="flex items-center gap-1.5 text-[12px] font-semibold text-slate"><Check className="size-3.5 text-up" strokeWidth={3} /> {p}</li>)}
            </ul>
          </div>
          <StudioHeroPreview />
        </div>
      </section>

      <section aria-label="Channels and tools" className="relative overflow-hidden border-y border-line bg-paper py-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.06]">
          <Photo k="cameraShoot" sizes="100vw" />
        </div>
        <div className="container-x relative">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.08em] text-mute">One team across every channel</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {S.channels.map((c) => (
              <span key={c.label} title={c.label} aria-label={c.label} className="group relative flex size-10 items-center justify-center rounded-xl bg-frame text-night transition-colors hover:bg-night hover:text-white">
                <Icon name={c.icon} className="size-4" />
                <span className="pointer-events-none absolute -top-8 z-10 whitespace-nowrap rounded bg-night px-2 py-1 text-[10px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">{c.label}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="ai-content" data-nav-section="ai-content" className="section scroll-mt-20 bg-paper">
        <span id="samples" className="block scroll-mt-20" aria-hidden="true" />
        <div className="container-x">
          <Head eyebrow="What we do" title="One team to attract, convert and keep your customers." intro="Most brands juggle a photographer, designer, social agency, ads freelancer and CRM. Studio brings it under one AI-native team, reporting against one number: your sales." />
          <div className="mt-10 rounded-3xl border border-line bg-white p-5 md:p-7">
            <div className="mx-auto max-w-[360px] rounded-2xl bg-night p-4 text-center text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-ice">Content Studio</p>
              <p className="mt-1 text-[15px] font-semibold">Real shoots + AI production</p>
              <p className="mt-1 text-[12px] text-haze">Stills · Videos · Copy</p>
            </div>
            <div className="my-3 flex justify-center text-mute"><ArrowRight className="size-4 rotate-90" /></div>
            <div className="grid gap-2 md:grid-cols-3">
              {[
                { title: "Attract", text: "Social · Organic · Influencers" },
                { title: "Convert", text: "Performance · Meta · Google" },
                { title: "Keep", text: "Personalisation · WhatsApp · Email" },
              ].map((s) => (
                <div key={s.title} className="rounded-xl bg-frame px-4 py-3 text-center">
                  <p className="text-[14px] font-semibold text-night">{s.title}</p>
                  <p className="mt-0.5 text-[11.5px] text-mute">{s.text}</p>
                </div>
              ))}
            </div>
            <div className="my-3 flex justify-center text-mute"><ArrowRight className="size-4 rotate-90" /></div>
            <div className="rounded-2xl bg-ice px-4 py-3 text-center">
              <p className="text-[13px] font-semibold text-night">Reporting on real revenue</p>
              <p className="mt-0.5 text-[11.5px] text-slate">What worked · What's next</p>
            </div>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {S.services.map((service, i) => <ServiceCard key={service.id} service={service} wide={i >= 2} />)}
          </div>
        </div>
      </section>

      <section id="growth-loop" data-nav-section="growth-loop" className="section scroll-mt-20 bg-night text-white">
        <div className="container-x">
          <p className="eyebrow text-ice">The growth loop</p>
          <h2 className="h-section mt-3 max-w-[720px] text-white">Create. Launch. Measure. Scale. Every week.</h2>
          <div className="mt-10 grid gap-2 md:grid-cols-4">
            {S.loop.steps.map((s, i) => (
              <div key={s.title} className="relative rounded-2xl bg-white/10 p-5">
                <p className="font-mono text-[12px] font-bold text-ice">0{i + 1}</p>
                <h3 className="mt-3 text-[18px] text-white">{s.title}</h3>
                <p className="mt-1.5 text-[13px] text-haze">{s.text}</p>
                {i < S.loop.steps.length - 1 && <ArrowRight className="absolute -right-3 top-1/2 hidden size-4 -translate-y-1/2 text-ice md:block" />}
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-3 md:grid-cols-4">
            {S.loop.weeks.map((w) => (
              <div key={w.week} className="rounded-xl border border-white/15 p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-ice">{w.week}</p>
                <p className="mt-1 text-[15px] font-semibold text-white">{w.title}</p>
                <p className="mt-1 text-[12px] text-haze">{w.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[13px] font-semibold text-ice">↻ After that, the loop runs every week.</p>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container-x">
          <Head eyebrow="Who it's for" title="Built for brands that sell." />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {S.audiences.map((a) => (
              <article key={a.title} className="rounded-2xl border border-line bg-white p-5">
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-ice text-night"><Icon name={a.icon} className="size-5" /></span>
                <h3 className="mt-4 text-[18px] text-night">{a.title}</h3>
                <p className="mt-2 text-[13px] text-slate">{a.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="packs" data-nav-section="packs" className="section scroll-mt-20 bg-paper">
        <span id="pricing" className="block scroll-mt-20" aria-hidden="true" />
        <div className="container-x">
          <Head eyebrow="Packs" title="Start with what you need. Grow into the rest." intro="Each pack builds on the one before it. Unused creatives never expire, and you can top up any time." center />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {S.packs.map((p) => (
              <article key={p.name} className={`flex flex-col rounded-2xl p-6 ${p.featured ? "bg-night text-white" : "border border-line bg-white"}`}>
                <div className="flex min-h-6 items-center justify-between gap-2">
                  <h3 className={`text-[22px] ${p.featured ? "text-white" : "text-night"}`}>{p.name}</h3>
                  {p.badge && <span className="pill bg-ice text-night">{p.badge}</span>}
                </div>
                <p className={`mt-4 font-sans text-[30px] font-semibold tracking-[-0.02em] ${p.featured ? "text-white" : "text-night"}`}>{p.price}</p>
                <p className={`mt-1 text-[13px] ${p.featured ? "text-haze" : "text-slate"}`}>{p.note}</p>
                <ul className="mt-6 flex flex-1 flex-col gap-2.5">
                  {p.features.map((f) => <li key={f} className={`flex items-start gap-2.5 text-[13.5px] ${p.featured ? "text-white" : "text-night"}`}><Check className={`mt-0.5 size-4 shrink-0 ${p.featured ? "text-ice" : "text-up"}`} strokeWidth={2.5} /> {f}</li>)}
                </ul>
                <SiteLink href={resolve(p.cta.path, "studio")} className={`${p.featured ? "btn-ice" : "btn-dark"} mt-7 h-11`}>{p.cta.label}</SiteLink>
              </article>
            ))}
          </div>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[720px] border-collapse text-left text-[13px]">
              <thead><tr className="bg-frame"><th className="px-5 py-3.5 text-[12px] font-semibold text-mute">Compare packs</th><th className="px-5 py-3.5 text-[13px] font-semibold text-night">Starter</th><th className="px-5 py-3.5 text-[13px] font-semibold text-night">Growth</th><th className="px-5 py-3.5 text-[13px] font-semibold text-night">Scale</th></tr></thead>
              <tbody>
                {S.compare.rows.map((r) => (
                  <tr key={r.label} className="border-t border-line align-top">
                    <th scope="row" className="px-5 py-3.5 text-[12.5px] font-semibold text-night">{r.label}</th>
                    <td className="px-5 py-3.5 text-slate">{r.starter}</td><td className="px-5 py-3.5 text-slate">{r.growth}</td><td className="px-5 py-3.5 text-slate">{r.scale}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[12px] text-mute">{S.compare.note}</p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
            <div className="border-b border-line bg-frame px-5 py-3"><h3 className="text-[16px] text-night">Add-ons</h3></div>
            <dl className="divide-y divide-line">
              {S.addons.map((a) => <div key={a.name} className="flex flex-col justify-between gap-1 px-5 py-3 text-[14px] sm:flex-row sm:items-center"><dt className="text-night">{a.name}</dt><dd className="font-semibold text-night">{a.price}</dd></div>)}
            </dl>
          </div>
          <p className="mt-3 text-[12px] text-mute">Add-on prices are indicative; final scope and price are confirmed in your proposal.</p>
          <p className="mt-5 text-center text-[13px] text-mute">Not sure which pack fits? <SiteLink href={CALENDLY_URL} className="font-semibold text-night underline underline-offset-2">Start with a free audit →</SiteLink></p>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container-x">
          <Head eyebrow="The Pinaka ecosystem" title="Marketing that knows what actually sold." intro="Studio plugs into the rest of Pinaka Play, so campaigns are measured on real revenue." />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {S.ecosystem.map((e) => (
              <div key={e.title} className="rounded-2xl border border-line bg-white p-5">
                <span className="inline-flex size-9 items-center justify-center rounded-lg bg-ice text-night"><Icon name={e.icon} className="size-4" /></span>
                <h3 className="mt-4 text-[18px] text-night">{e.title}</h3>
                <p className="mt-1.5 text-[13px] text-slate">{e.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="trust" data-nav-section="" className="section scroll-mt-20 bg-paper">
        <div className="container-x">
          <Head eyebrow="Trust & security" title="Your brand, your data, your customers." />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {S.trust.map((t) => (
              <div key={t.title} className="rounded-2xl bg-sand p-5">
                <span className="inline-flex size-9 items-center justify-center rounded-lg bg-white text-night"><Icon name={t.icon} className="size-4" /></span>
                <h3 className="mt-4 text-[16px] text-night">{t.title}</h3>
                <p className="mt-1.5 text-[13px] text-slate">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div id="faq" data-nav-section="" className="scroll-mt-20">
        <Faq items={S.faq} title="Questions brands ask us" />
      </div>

      <section id="audit" data-nav-section="" className="section scroll-mt-20 bg-sand">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Head eyebrow={S.audit.eyebrow} title={S.audit.title} intro={S.audit.intro} />
            <ul className="mt-7 flex flex-col gap-3">
              {S.audit.aside.map((a) => <li key={a} className="flex items-start gap-2.5 text-[14px] text-night"><Check className="mt-0.5 size-4 shrink-0 text-up" strokeWidth={3} /> {a}</li>)}
            </ul>
            <p className="mt-6 text-[12.5px] text-mute">We reply within one working day. NDA available on request.</p>
          </div>
          <LeadForm fields={S.audit.fields} submit="Get my free audit" subject="Pinaka Studio growth audit" site="studio" />
        </div>
      </section>
    </>
  );
}

export function StudioHome() {
  return (
    <SiteShell site="studio">
      <StudioHomeContent />
    </SiteShell>
  );
}
