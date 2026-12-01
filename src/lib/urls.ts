import { BASE_DOMAIN, USE_SUBDOMAINS, type SiteKey } from "./sites";

/**
 * Absolute canonical URL for a page. Deliberately independent of NEXT_PUBLIC_BASE_PATH:
 * the GitHub Pages preview should point search engines at the real domain, not at itself.
 */
export function productionUrl(site: SiteKey, path = "/"): string {
  const suffix = path === "/" ? "" : path;
  if (USE_SUBDOMAINS) {
    const host = site === "group" ? BASE_DOMAIN : `${site}.${BASE_DOMAIN}`;
    return `https://${host}${suffix}`;
  }
  const prefix = site === "group" ? "" : `/${site}`;
  return `https://${BASE_DOMAIN}${prefix}${suffix}`;
}
