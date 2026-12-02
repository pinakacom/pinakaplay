import { ArrowRight } from "lucide-react";
import type { BusinessSite } from "@/lib/sites";
import { SITES, href } from "@/lib/sites";
import { NOTES } from "@/content/notes";
import { productionUrl } from "@/lib/urls";
import { SiteShell } from "../layout/SiteShell";
import { SiteLink } from "../SiteLink";

export function NotesPage({ site }: { site: BusinessSite }) {
  const meta = SITES[site];
  const notes = NOTES[site];
  const url = productionUrl(site, "/notes");

  const blog = {
    "@type": "Blog",
    "@id": `${url}#blog`,
    name: `${meta.name} notes`,
    description: notes.intro,
    url,
    publisher: { "@type": "Organization", name: "Pinaka Play", url: productionUrl("group", "/") },
    blogPost: notes.articles.map((a) => ({
      "@type": "Article",
      "@id": `${url}#${a.id}`,
      headline: a.title,
      articleBody: a.paragraphs.join(" "),
      datePublished: "2026-12-02",
      author: { "@type": "Organization", name: "Pinaka Play" },
      mainEntityOfPage: { "@id": url },
    })),
  };

  return (
    <SiteShell site={site}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [blog] }) }}
      />

      <section className="bg-sand">
        <div className="container-x py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="text-[12px] font-medium text-mute">
            <SiteLink href={href(site, "/")} className="hover:text-night">{meta.name}</SiteLink>
            <span className="mx-1.5">/</span>
            <span className="text-night">Notes</span>
          </nav>
          <p className="eyebrow mt-8" style={{ color: meta.accent }}>Notes</p>
          <h1 className="h-display mt-3 max-w-[820px] text-night">{notes.title}</h1>
          <p className="mt-5 max-w-[620px] text-[17px] text-slate">{notes.intro}</p>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-[0.32fr_1fr]">
          <nav aria-label="Notes on this page" className="hidden lg:block">
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-mute">On this page</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {notes.articles.map((a) => (
                <li key={a.id}><a href={`#${a.id}`} className="text-[13px] text-slate hover:text-night">{a.title}</a></li>
              ))}
            </ul>
          </nav>

          <div className="max-w-[760px]">
            {notes.articles.map((a) => (
              <article key={a.id} id={a.id} className="scroll-mt-24 border-b border-line py-8 first:pt-0 last:border-0">
                <h2 className="text-[26px] leading-8 text-night">{a.title}</h2>
                <div className="mt-3 flex flex-col gap-3">
                  {a.paragraphs.map((p) => <p key={p} className="text-[15px] leading-7 text-slate">{p}</p>)}
                </div>
                <p className="mt-4 text-[11.5px] text-mute">
                  Source: <SiteLink href={href(site, `/${a.source.slug}`)} className="font-semibold text-night underline underline-offset-2">{a.source.label}</SiteLink>
                </p>
              </article>
            ))}

            <div className="mt-4 flex flex-wrap items-center gap-4 rounded-2xl bg-frame p-5">
              <p className="text-[14px] font-semibold text-night">Want this applied to your business?</p>
              <SiteLink href={href(site, "/")} className="link-arrow text-night">
                Back to {meta.short} <ArrowRight className="size-4" />
              </SiteLink>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
