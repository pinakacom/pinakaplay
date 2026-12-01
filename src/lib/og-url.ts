import { href, type SiteKey } from "./sites";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

/**
 * Absolute URL of a site's social card, built with the same link helper as the rest of the site
 * so it follows subdomains and the static-export base path. Trailing slash removed — this is a file route.
 */
export function ogUrl(site: SiteKey): string {
  return href(site, "/opengraph-image").replace(/\/$/, "");
}
