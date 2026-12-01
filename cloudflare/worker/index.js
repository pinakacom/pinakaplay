// Cloudflare Worker: serves the four business sites on their own subdomains while the one
// GitHub Pages deployment keeps the path-based layout.
//
// labs.pinakaplay.cloud/erp        -> 301 labs.pinakaplay.cloud/#erp
// labs.pinakaplay.cloud/           -> pinakaplay.cloud/labs/
// labs.pinakaplay.cloud/_next/x.js -> pinakaplay.cloud/_next/x.js   (assets live at the root)
//
// GitHub Pages can only hold one custom domain, so the subdomain has to be resolved here.

const APEX = "pinakaplay.cloud";
const SITES = new Set(["labs", "shop", "studio", "books"]);
const RETIRED = {
  labs: ["ai-infrastructure", "erp", "product", "launchpad", "playbooks", "how-we-work", "contact"],
  shop: ["features", "solutions", "solutions/d2c", "solutions/retail", "solutions/food-and-beverage", "pricing", "integrations", "early-access", "demo"],
  studio: ["ai-content", "performance", "samples", "pricing", "audit"],
  books: ["bookkeeping", "finance-accounting", "fpa", "virtual-cfo", "pricing", "industries", "sample-reports", "health-check"],
};

export function retiredSection(site, pathname) {
  const slug = pathname.replace(/^\/|\/$/g, "");
  if (site === "books" && slug === "finance-accounting") return "bookkeeping";
  return RETIRED[site]?.includes(slug) ? slug.replaceAll("/", "-") : null;
}

/** Served from the apex root, never under a site prefix. */
const ROOT_PREFIXES = ["/_next/", "/media/", "/brand/"];
// /sitemap.xml is per site (labs.pinakaplay.cloud/sitemap.xml -> pinakaplay.cloud/labs/sitemap.xml),
// because a sitemap may only list URLs on its own host.
const ROOT_FILES = new Set(["/icon.png", "/favicon.ico", "/robots.txt"]);

/** Routes that are files, so they must not gain a trailing slash. */
const NO_TRAILING_SLASH = new Set(["/opengraph-image"]);

function ensureSlash(path) {
  if (path.endsWith("/")) return path;
  const last = path.slice(path.lastIndexOf("/") + 1);
  // "x.js" is a file; "erp" is a route that the static export stores as erp/index.html
  return last.includes(".") ? path : `${path}/`;
}

/**
 * Pure mapping, exported so it can be unit-tested without Cloudflare.
 * Returns the site whose subdomain was matched, and the path to request from the apex.
 */
export function mapPath(hostname, pathname) {
  const sub = hostname.endsWith(`.${APEX}`) ? hostname.slice(0, -(APEX.length + 1)) : "";
  if (!SITES.has(sub)) return { site: null, path: pathname };

  if (ROOT_PREFIXES.some((p) => pathname.startsWith(p)) || ROOT_FILES.has(pathname)) {
    return { site: sub, path: pathname };
  }

  if (NO_TRAILING_SLASH.has(pathname)) {
    return { site: sub, path: `/${sub}${pathname}` };
  }

  // Already carrying the prefix — GitHub bounced us to /labs/erp/. Don't prefix twice.
  if (pathname === `/${sub}` || pathname.startsWith(`/${sub}/`)) {
    return { site: sub, path: ensureSlash(pathname) };
  }

  if (pathname === "/") return { site: sub, path: `/${sub}/` };

  return { site: sub, path: ensureSlash(`/${sub}${pathname}`) };
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const { site, path } = mapPath(url.hostname, url.pathname);

    // Apex, www, or anything unrecognised: pass straight through.
    if (!site) return fetch(request);

    const section = retiredSection(site, url.pathname);
    if (section) return Response.redirect(`https://${url.host}/${url.search}#${section}`, 301);

    const target = `https://${APEX}${path}${url.search}`;

    const headers = new Headers(request.headers);
    // Marks this as the Worker's own subrequest. Without it the apex redirect rules
    // (pinakaplay.cloud/labs -> labs.pinakaplay.cloud) catch this fetch and loop.
    headers.set("x-pinaka-origin", "1");

    const init = {
      method: request.method,
      headers,
      redirect: "manual",
    };
    if (request.method !== "GET" && request.method !== "HEAD") init.body = request.body;

    const res = await fetch(target, init);

    // Keep redirects on the subdomain: GitHub answers with absolute URLs on the apex.
    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("Location");
      if (location) {
        const resolved = new URL(location, `https://${APEX}`);
        if (resolved.origin === `https://${APEX}`) {
          const mapped = mapPath(url.hostname, resolved.pathname);
          return Response.redirect(
            `https://${url.host}${mapped.path}${resolved.search}`,
            res.status,
          );
        }
      }
    }

    return res;
  },
};
