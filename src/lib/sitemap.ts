import type { MetadataRoute } from "next";
import { CONTENT } from "@/content";
import { marketsFor, servicesFor } from "@/content/services";
import { USE_SUBDOMAINS, type SiteKey } from "./sites";
import { productionUrl } from "./urls";

/**
 * Trailing slashes only exist in path mode: Next redirects /labs/erp to /labs/erp/ because the
 * export stores folders. On a subdomain the Worker serves /erp directly, and the canonical Next
 * emits is slash-free — so match that instead of adding one.
 */
const TRAILING = process.env.NEXT_PUBLIC_TRAILING_SLASH === "true" && !USE_SUBDOMAINS;
const withSlash = (url: string) => (TRAILING && !url.endsWith("/") ? `${url}/` : url);

/**
 * URLs for one site only.
 *
 * The sitemap protocol requires every URL in a sitemap to be on the same host as the sitemap,
 * so each site publishes its own file at its own root rather than one apex sitemap listing
 * five hosts.
 */
export function siteEntries(site: SiteKey): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    {
      url: withSlash(productionUrl(site, "/")),
      changeFrequency: "monthly",
      priority: site === "group" ? 1 : 0.8,
    },
  ];

  for (const page of site === "group" ? CONTENT[site].pages : []) {
    entries.push({
      url: withSlash(productionUrl(site, `/${page.slug}`)),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const page of [...servicesFor(site), ...marketsFor(site)]) {
    entries.push({
      url: withSlash(productionUrl(site, `/${page.slug}`)),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  if (site !== "group") {
    entries.push({
      url: withSlash(productionUrl(site, "/notes")),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return entries;
}
