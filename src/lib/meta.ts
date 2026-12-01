import type { Metadata } from "next";
import { href, SITES, type SiteKey } from "./sites";

export function pageMeta(site: SiteKey, path: string, m: { title: string; description: string }): Metadata {
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: href(site, path).startsWith("http") ? href(site, path) : undefined },
    openGraph: { title: m.title, description: m.description, siteName: SITES[site].name },
  };
}
