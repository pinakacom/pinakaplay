import type { MetadataRoute } from "next";
import { BASE_DOMAIN, BASE_PATH, USE_SUBDOMAINS, type SiteKey } from "@/lib/sites";
import { productionUrl } from "@/lib/urls";

export const dynamic = "force-static";

const SITES: SiteKey[] = ["group", "labs", "shop", "studio", "books"];

export default function robots(): MetadataRoute.Robots {
  // The GitHub Pages build is a preview under a sub-path — keep it out of search results entirely.
  if (BASE_PATH) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  // With subdomains each site publishes its own sitemap; a sitemap may only list URLs on its own host.
  const sitemaps = USE_SUBDOMAINS
    ? SITES.map((site) => productionUrl(site, "/sitemap.xml"))
    : [`https://${BASE_DOMAIN}/sitemap.xml`];

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: sitemaps,
    host: `https://${BASE_DOMAIN}`,
  };
}
