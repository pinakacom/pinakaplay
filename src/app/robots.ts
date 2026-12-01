import type { MetadataRoute } from "next";
import { BASE_DOMAIN, BASE_PATH } from "@/lib/sites";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // The GitHub Pages build is a preview under a sub-path — keep it out of search results entirely,
  // otherwise it competes with the real domain as duplicate content.
  if (BASE_PATH) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `https://${BASE_DOMAIN}/sitemap.xml`,
    host: `https://${BASE_DOMAIN}`,
  };
}
