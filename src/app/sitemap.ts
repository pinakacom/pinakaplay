import type { MetadataRoute } from "next";
import { CONTENT } from "@/content";
import type { SiteKey } from "@/lib/sites";
import { productionUrl } from "@/lib/urls";

export const dynamic = "force-static";

const SITES_IN_ORDER: SiteKey[] = ["group", "labs", "shop", "studio", "books"];

/** The static build sets NEXT_PUBLIC_TRAILING_SLASH; Next then adds it to canonicals too, so match that. */
const TRAILING = process.env.NEXT_PUBLIC_TRAILING_SLASH === "true";
const withSlash = (url: string) => (TRAILING && !url.endsWith("/") ? `${url}/` : url);

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const site of SITES_IN_ORDER) {
    entries.push({
      url: withSlash(productionUrl(site, "/")),
      changeFrequency: "monthly",
      priority: site === "group" ? 1 : 0.8,
    });
    for (const page of CONTENT[site].pages) {
      entries.push({
        url: withSlash(productionUrl(site, `/${page.slug}`)),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
