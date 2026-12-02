import type { Metadata } from "next";
import { BASE_DOMAIN, SITES, type SiteKey } from "./sites";
import { OG_CONTENT_TYPE, OG_SIZE, ogUrl } from "./og-url";
import { productionUrl } from "./urls";

export function pageMeta(site: SiteKey, path: string, m: { title: string; description: string }): Metadata {
  const url = productionUrl(site, path);
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    authors: [{ name: "Pinaka Play", url: `https://${BASE_DOMAIN}/` }],
    creator: "Pinaka Play",
    publisher: "Pinaka Play",
    category: "Business services",
    openGraph: {
      type: "website",
      siteName: SITES[site].name,
      locale: "en_IN",
      title: m.title,
      description: m.description,
      url,
      images: [{ url: ogUrl(site), width: OG_SIZE.width, height: OG_SIZE.height, alt: m.title, type: OG_CONTENT_TYPE }],
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
      images: [ogUrl(site)],
    },
  };
}
