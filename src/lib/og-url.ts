import type { SiteKey } from "./sites";
import { productionUrl } from "./urls";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

/**
 * Absolute URL of a site's social card.
 *
 * Uses productionUrl, not href(): href() applies NEXT_PUBLIC_BASE_PATH on the static build, which
 * produced https://pinakaplay.cloud/pinakaplay/labs/opengraph-image. Every page's canonical already
 * points at the real domain, and the card must live next to it.
 */
export function ogUrl(site: SiteKey): string {
  return productionUrl(site, "/opengraph-image");
}
