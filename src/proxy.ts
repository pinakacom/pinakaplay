import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { sectionFor } from "./lib/sites";

const BASE = process.env.NEXT_PUBLIC_BASE_DOMAIN || "pinakaplay.cloud";
const SITES = ["labs", "shop", "studio", "books"];

/** Short addresses for ads, cards and sales emails → their real pages. */
const SHORT_HOSTS: Record<string, string> = {
  gcc: `https://labs.${BASE}/#launchpad`,
  launchpad: `https://labs.${BASE}/#launchpad`,
  tech: `https://labs.${BASE}`,
  commerce: `https://shop.${BASE}`,
  marketing: `https://studio.${BASE}`,
  cfo: `https://books.${BASE}/#virtual-cfo`,
};

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
  const url = request.nextUrl.clone();

  // Only act on the production domain; localhost and preview URLs use /labs, /shop… paths directly.
  if (!host.endsWith(BASE)) return NextResponse.next();

  const sub = host === BASE ? "" : host.slice(0, -(BASE.length + 1));

  if (sub === "www") return NextResponse.redirect(`https://${BASE}${url.pathname}${url.search}`, 301);

  if (SHORT_HOSTS[sub]) return NextResponse.redirect(SHORT_HOSTS[sub], 301);

  if (SITES.includes(sub)) {
    const section = sectionFor(sub as "labs" | "shop" | "studio" | "books", url.pathname);
    if (section) return NextResponse.redirect(`https://${sub}.${BASE}/#${section}`, 301);
    // Old Launchpad addresses.
    if (url.pathname === "/gcc" || url.pathname === "/ai-team") {
      return NextResponse.redirect(`https://${sub}.${BASE}/#launchpad`, 301);
    }
    // Serve labs.pinakaplay.cloud/erp from /labs/erp.
    url.pathname = `/${sub}${url.pathname === "/" ? "" : url.pathname}`;
    return NextResponse.rewrite(url);
  }

  // On the apex domain, send /labs/... to the canonical subdomain.
  const first = url.pathname.split("/")[1];
  if (!sub && SITES.includes(first)) {
    const rest = url.pathname.slice(first.length + 1) || "/";
    return NextResponse.redirect(`https://${first}.${BASE}${rest}${url.search}`, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|brand/|favicon|icon|robots.txt|sitemap.xml).*)"],
};
