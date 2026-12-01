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
  return {
    generateStaticParams: () => CONTENT[site].pages.map((p) => ({ slug: p.slug.split("/") })),
    generateMetadata: async ({ params }: SlugParams): Promise<Metadata> => {
      const page = find((await params).slug);
      if (!page) return {};
      return site === "group"
        ? pageMeta(site, `/${page.slug}`, page.meta)
        : { title: page.meta.title, robots: { index: false, follow: true },
            alternates: { canonical: productionUrl(site, "/") } };
    },
    Page: async function SlugPage({ params }: SlugParams) {
      const page = find((await params).slug);
      if (!page) notFound();
      if (site !== "group") {
        const destination = href(site, `/${page.slug}`);
        return <LegacySectionRedirect destination={destination} />;
      }
      return <PageTemplate site={site} data={page} index={CONTENT[site].pages.indexOf(page)} />;
    },
  };
}
