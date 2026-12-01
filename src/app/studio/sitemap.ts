import type { MetadataRoute } from "next";
import { siteEntries } from "@/lib/sitemap";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return siteEntries("studio");
}
