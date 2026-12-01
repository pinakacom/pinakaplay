import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CONTENT } from "@/content";
import { HomeTemplate, PageTemplate } from "@/components/templates";
import { LegacySectionRedirect } from "@/components/LegacySectionRedirect";
import { pageMeta } from "./meta";
import { href, type SiteKey } from "./sites";
import { productionUrl } from "./urls";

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
  // Preserve a static, noindex fallback until the Worker 301 for this retired URL is live.
  const retiredBooksSlug = "finance-accounting";
  const isRetiredBooksSlug = (slug: string[]) => site === "books" && slug.join("/") === retiredBooksSlug;
  return {
    generateStaticParams: () => [
      ...CONTENT[site].pages.map((p) => ({ slug: p.slug.split("/") })),
      ...(site === "books" ? [{ slug: [retiredBooksSlug] }] : []),
    ],
    generateMetadata: async ({ params }: SlugParams): Promise<Metadata> => {
      const slug = (await params).slug;
      if (isRetiredBooksSlug(slug)) {
        return { title: "Pinaka Books — Bookkeeping", robots: { index: false, follow: true },
          alternates: { canonical: productionUrl("books", "/") } };
      }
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
        return <LegacySectionRedirect destination={href("books", `/${retiredBooksSlug}`)} />;
      }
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
