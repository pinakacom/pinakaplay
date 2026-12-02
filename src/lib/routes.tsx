import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CONTENT } from "@/content";
import { HomeTemplate, PageTemplate } from "@/components/templates";
import { LegacySectionRedirect } from "@/components/LegacySectionRedirect";
import { pageMeta } from "./meta";
import { href, SITES, type SiteKey } from "./sites";
import { productionUrl } from "./urls";
import { findLanding, marketsFor, servicesFor } from "@/content/services";
import { ServicePage } from "@/components/services/ServicePage";
import { NotesPage } from "@/components/notes/NotesPage";
import { NOTES } from "@/content/notes";

/** Route helpers shared by every site folder (app/labs, app/shop…). */
export function siteHome(site: SiteKey) {
  const data = CONTENT[site].home;
  return {
    Page: function Home() {
      return <HomeTemplate site={site} data={data} />;
    },
    metadata: pageMeta(site, "/", data.meta) as Metadata,
  };
}

type SlugParams = { params: Promise<{ slug: string[] }> };

export function siteSlugPages(site: SiteKey) {
  const find = (slug: string[]) => CONTENT[site].pages.find((p) => p.slug === slug.join("/"));
  // Preserve static, noindex fallbacks until the Worker 301s for these retired URLs are live.
  const retiredBooksSlugs = new Set(["finance-accounting", "health-check"]);
  const isRetiredBooksSlug = (slug: string[]) => site === "books" && retiredBooksSlugs.has(slug.join("/"));
  const retiredDestination = (slug: string[]) => (slug.join("/") === "health-check" ? href("books", "/pricing") : href("books", `/${slug.join("/")}`));
  return {
    generateStaticParams: () => [
      ...CONTENT[site].pages.map((p) => ({ slug: p.slug.split("/") })),
      ...[...servicesFor(site), ...marketsFor(site)].map((p) => ({ slug: [p.slug] })),
      ...(site !== "group" ? [{ slug: ["notes"] }] : []),
      ...(site === "books" ? [...retiredBooksSlugs].map((slug) => ({ slug: [slug] })) : []),
    ],
    generateMetadata: async ({ params }: SlugParams): Promise<Metadata> => {
      const slug = (await params).slug;
      if (isRetiredBooksSlug(slug)) {
        return { title: slug.join("/") === "health-check" ? "Pinaka Books — Pricing" : "Pinaka Books — Bookkeeping", robots: { index: false, follow: true },
          alternates: { canonical: productionUrl("books", "/") } };
      }
      if (site !== "group" && slug.length === 1 && slug[0] === "notes") {
        return pageMeta(site, "/notes", { title: `${SITES[site].name} — Notes`, description: NOTES[site].intro });
      }
      const landing = findLanding(site, slug.join("/"));
      if (landing) return pageMeta(site, `/${landing.slug}`, { title: landing.title, description: landing.description });
      const page = find(slug);
      if (!page) return {};
      return site === "group"
        ? pageMeta(site, `/${page.slug}`, page.meta)
        : { title: page.meta.title, robots: { index: false, follow: true },
            alternates: { canonical: productionUrl(site, "/") } };
    },
    Page: async function SlugPage({ params }: SlugParams) {
      const slug = (await params).slug;
      if (isRetiredBooksSlug(slug)) {
        return <LegacySectionRedirect destination={retiredDestination(slug)} />;
      }
      if (site !== "group" && slug.length === 1 && slug[0] === "notes") {
        return <NotesPage site={site as Exclude<SiteKey, "group">} />;
      }
      const landing = findLanding(site, slug.join("/"));
      if (landing) return <ServicePage site={site as Exclude<SiteKey, "group">} page={landing} />;
      const page = find(slug);
      if (!page) notFound();
      if (site !== "group") {
        const destination = href(site, `/${page.slug}`);
        return <LegacySectionRedirect destination={destination} />;
      }
      return <PageTemplate site={site} data={page} index={CONTENT[site].pages.indexOf(page)} />;
    },
  };
}
