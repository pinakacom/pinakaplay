import { ArrowRight, Check } from "lucide-react";
import type { ServicePageContent } from "@/content/services";
import { findLanding } from "@/content/services";
import type { BusinessSite } from "@/lib/sites";
import { BOOKS_CALENDLY_URL, CALENDLY_URL, CONTACT_EMAIL, PARENT, SITES, href } from "@/lib/sites";
import { productionUrl } from "@/lib/urls";
import { SiteShell } from "../layout/SiteShell";
import { SiteLink } from "../SiteLink";
import { Icon } from "../Icon";
import { detailAccent } from "@/lib/detail-accents";

export function ServicePage({ site, page }: { site: BusinessSite; page: ServicePageContent }) {
  const meta = SITES[site];
  const url = productionUrl(site, `/${page.slug}`);
  const base = productionUrl("group", "/");
  const kind = page.kind ?? "service";
  const areaServed =
    kind === "market"
      ? [page.eyebrow]
      : ["India", "United States", "United Arab Emirates", "Saudi Arabia", "United Kingdom"];

  const graph = [
    {
      "@type": "Organization",
      "@id": `${base}#organization`,
      name: "Pinaka Play",
      url: base,
      email: CONTACT_EMAIL,
      areaServed,
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: page.h1,
      description: page.description,
      serviceType: page.eyebrow,
      url,
      provider: { "@id": `${base}#organization` },
      areaServed,
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: productionUrl(site, "/") },
        { "@type": "ListItem", position: 2, name: page.linkLabel, item: url },
      ],
    },
  ];

  return (
    <SiteShell site={site}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }}
      />

      <section className="bg-sand">
        <div className="container-x py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="text-[12px] font-medium text-mute">
            <SiteLink href={href(site, "/")} className="hover:text-night">{meta.name}</SiteLink>
            <span className="mx-1.5">/</span>
            <span className="text-night">{page.linkLabel}</span>
          </nav>
          <p className="eyebrow mt-8" style={{ color: meta.accent }}>{page.eyebrow}</p>
          <h1 className="h-display mt-3 max-w-[820px] text-night">{page.h1}</h1>
          <p className="mt-5 max-w-[620px] text-[17px] text-slate">{page.intro}</p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <SiteLink href={site === "books" ? BOOKS_CALENDLY_URL : CALENDLY_URL} className="btn-dark h-11 px-5">
              Book a free call <ArrowRight className="size-4" />
            </SiteLink>
            <SiteLink href={href(site, "/")} className="link-arrow text-night">
              Back to {meta.short} <ArrowRight className="size-4" />
            </SiteLink>
          </div>
          {page.partner && (
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] leading-5">
              <span className="text-slate">{page.partner.text}</span>
              <a href={page.partner.href} className="link-arrow text-night">
                {page.partner.cta} <ArrowRight className="size-3.5" />
              </a>
            </div>
          )}
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-x">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {page.points.map((p, i) => {
              const accent = detailAccent(i);
              return (
                <article key={p.title} className="reveal rounded-2xl border border-line bg-white p-5" style={{ transitionDelay: `${i * 70}ms` }}>
                  <span className="flex size-10 items-center justify-center rounded-xl" style={{ background: accent.bg, color: accent.ink }}>
                    <Icon name={p.icon} className="size-5" />
                  </span>
                  <h2 className="mt-4 text-[17px] leading-6 text-night">{p.title}</h2>
                  <p className="mt-1 text-[13px] leading-5 text-slate">{p.text}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-mute">How it works</p>
              <ol className="mt-4 flex flex-col gap-4">
                {page.steps.map((s, i) => (
                  <li key={s.title} className="flex items-start gap-3">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-night font-mono text-[10px] font-bold text-white">{i + 1}</span>
                    <div>
                      <p className="text-[14px] font-semibold text-night">{s.title}</p>
                      <p className="text-[12px] leading-[18px] text-slate">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl bg-night p-5 text-white">
              <p className="eyebrow text-ice">Why {meta.short}</p>
              <ul className="mt-4 flex flex-col gap-3">
                {page.why.map((w) => (
                  <li key={w} className="flex items-start gap-2 text-[12.5px] leading-5 text-haze">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-ice" strokeWidth={2.5} /> {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow text-mute">Questions</p>
            <h2 className="h-section mt-3 text-night">A few things people ask.</h2>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {page.faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-sans text-[16px] font-semibold text-night [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-[18px] font-normal text-mute transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-[640px] text-[14px] leading-6 text-slate">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-10">
        <div className="container-x flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-mute">Related</p>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
              {page.related.map((slug) => (
                <SiteLink key={slug} href={href(site, `/${slug}`)} className="link-arrow text-[13px] text-night">
                  {findLanding(site, slug)?.linkLabel ?? slug.replaceAll("-", " ")} <ArrowRight className="size-3.5" />
                </SiteLink>
              ))}
              <SiteLink href={href(site, "/notes")} className="link-arrow text-[13px] text-night">
                More field notes <ArrowRight className="size-3.5" />
              </SiteLink>
            </div>
          </div>
          <SiteLink href={PARENT.whatsapp} className="btn-dark h-11 shrink-0 px-5">
            Talk to us <ArrowRight className="size-4" />
          </SiteLink>
        </div>
      </section>
    </SiteShell>
  );
}
