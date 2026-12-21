export type SiteKey = "group" | "labs" | "shop" | "studio" | "books";

export const BUSINESS_SITES = ["labs", "shop", "studio", "books"] as const;
export type BusinessSite = (typeof BUSINESS_SITES)[number];

export const BASE_DOMAIN = process.env.NEXT_PUBLIC_BASE_DOMAIN || "pinakaplay.cloud";
export const USE_SUBDOMAINS = process.env.NEXT_PUBLIC_SUBDOMAINS === "true";
/** Set when the site is served from a sub-path, e.g. GitHub Pages at /pinakaplay. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Path to a file in /public, with the base path applied. */
export const asset = (p: string) => `${BASE_PATH}${p}`;

/** Static export (GitHub Pages) serves folders, so links end in "/" to avoid a redirect. */
const TRAILING = process.env.NEXT_PUBLIC_TRAILING_SLASH === "true";
const slash = (u: string) => (TRAILING && !u.endsWith("/") && !u.includes("#") ? `${u}/` : u);
export const CONTACT_EMAIL = "rs@pinakaintelligence.com";
export const CALENDLY_URL = "https://calendly.com/rs-pinakaintelligence/30min";
/** Pinaka Books uses its own booking link; other sites keep CALENDLY_URL. */
export const BOOKS_CALENDLY_URL = "https://calendly.com/casujatakochar";
/** Free audit intake form (Baserow). Used by Studio CTAs. */
export const AUDIT_FORM_URL = "https://baserow.io/form/oOiS5prbUC_QeZ2C7idzd33KCTJ8IJJ5ZBSXb4q6muo";

/** Retired business detail routes now live as sections on their respective home pages. */
export const BUSINESS_SECTIONS: Record<BusinessSite, readonly string[]> = {
  labs: ["ai-infrastructure", "erp", "product", "launchpad", "playbooks", "how-we-work", "contact"],
  shop: ["why-switch", "platform", "customer-insights", "who-its-for", "use-cases", "roles", "compare", "pricing", "features", "solutions", "solutions/d2c", "solutions/retail", "solutions/food-and-beverage", "integrations", "early-access", "demo"],
  studio: ["services", "campaign-studio", "content-engine", "pricing", "faq", "growth-audit", "creative-audit"],
  books: ["bookkeeping", "fpa", "virtual-cfo", "pricing", "industries", "sample-reports", "health-check"],
};

export const sectionId = (slug: string) => slug.replaceAll("/", "-");
export function sectionFor(site: SiteKey, path: string): string | undefined {
  if (site === "group") return;
  const slug = path.replace(/^\/|\/$/g, "");
  // Retired F&A offering: keep old links landing at the nearest surviving service.
  if (site === "books" && slug === "finance-accounting") return "bookkeeping";
  if (site === "books" && slug === "health-check") return "pricing";
  if (site === "studio") {
    const legacy: Record<string, string> = {
      "ai-content": "services",
      performance: "services",
      engagement: "services",
      "growth-loop": "services",
      packs: "pricing",
      samples: "services",
      work: "services",
      audit: "growth-audit",
    };
    if (legacy[slug]) return legacy[slug];
  }
  return BUSINESS_SECTIONS[site].includes(slug) ? sectionId(slug) : undefined;
}

/** Parent company details (from pinakaintelligence.com). Fill the address and legal name before launch. */
export const PARENT = {
  name: "Pinaka Intelligence",
  tagline: "Intelligence that moves business forward.",
  site: "https://pinakaintelligence.com",
  whatsapp: "https://wa.me/919664369464",
  legalName: process.env.NEXT_PUBLIC_LEGAL_NAME || "Pinaka Intelligence",
  /**
   * Registered office shown in every footer. Deliberately empty by default: the previous
   * default was a residential address, which must not be published as a registered office.
   * Set NEXT_PUBLIC_REGISTERED_ADDRESS once the real address is confirmed.
   */
  address: process.env.NEXT_PUBLIC_REGISTERED_ADDRESS?.trim() || "",
};

/**
 * Build a link to a page on one of the sites.
 * Business detail paths resolve to their home-page anchors. Other paths (such as
 * group/company pages) keep their original URL in both subdomain and path mode.
 */
export function href(site: SiteKey, path = "/"): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (path.startsWith("http") || path.startsWith("mailto:") || path.startsWith("tel:") || path.startsWith("#")) return path;
  const section = sectionFor(site, p);
  if (section) {
    const root = href(site, "/");
    return `${root.endsWith("/") ? root : `${root}/`}#${section}`;
  }
  if (USE_SUBDOMAINS) {
    const host = site === "group" ? BASE_DOMAIN : `${site}.${BASE_DOMAIN}`;
    return `https://${host}${p === "/" ? "" : p}`;
  }
  if (site === "group") return slash(`${BASE_PATH}${p}`) || "/";
  return slash(`${BASE_PATH}${p === "/" ? `/${site}` : `/${site}${p}`}`);
}

export type SiteMeta = {
  key: SiteKey;
  name: string;
  short: string;
  accent: string;
  /** Lighter pair of the accent, used for the 135° gradient. */
  accentLight: string;
  accentTint: string;
  description: string;
  nav: { label: string; path: string; kind?: "badge" }[];
  primaryCta: { label: string; path: string };
  secondaryCta: { label: string; path: string };
  announcement: { text: string; label: string; site: SiteKey; path: string };
};

export const SITES: Record<SiteKey, SiteMeta> = {
  group: {
    key: "group",
    name: "Pinaka Play",
    short: "Play",
    accent: "#007ABD",
    accentLight: "#3F8FD6",
    accentTint: "#E8FFFF",
    description: "Build. Sell. Grow. Run. One partner for your tech, commerce, marketing and finance.",
    nav: [
      { label: "Labs", path: "labs:/" },
      { label: "Launchpad", path: "labs:/launchpad" },
      { label: "Shop", path: "shop:/" },
      { label: "Studio", path: "studio:/" },
      { label: "Books", path: "books:/" },
      { label: "About", path: "group:/about" },
    ],
    primaryCta: { label: "Talk to us", path: PARENT.whatsapp },
    secondaryCta: { label: "Founding clients", path: "group:/founding-clients" },
    announcement: { text: "Now taking a limited number of founding clients across all four businesses.", label: "See the offer", site: "group", path: "/founding-clients" },
  },
  labs: {
    key: "labs",
    name: "Pinaka Labs",
    short: "Labs",
    accent: "#334155",
    accentLight: "#64748B",
    accentTint: "#E2E8F0",
    description: "AI infrastructure, product consulting and Launchpad — plus an AI-native ERP data platform that is open-source and scalable.",
    nav: [
      { label: "AI Infrastructure", path: "labs:/ai-infrastructure" },
      { label: "Product Consulting", path: "labs:/product" },
      { label: "Launchpad", path: "labs:/launchpad" },
      { label: "ERP", path: "labs:/erp" },
      { label: "Playbooks", path: "labs:/playbooks" },
      { label: "How we work", path: "labs:/how-we-work" },
    ],
    primaryCta: { label: "Talk to an engineer", path: PARENT.whatsapp },
    secondaryCta: { label: "See playbooks", path: "labs:/playbooks" },
    announcement: { text: "Building a delivery team? Launchpad builds your AI team and GCC end to end.", label: "Explore Launchpad", site: "labs", path: "/launchpad" },
  },
  shop: {
    key: "shop",
    name: "Pinaka Shop",
    short: "Shop",
    accent: "#0369A1",
    accentLight: "#3F8FD6",
    accentTint: "#D3ECFF",
    description: "One platform for your storefront, apps, landing pages, POS, inventory, payments and AI operations.",
    nav: [
      { label: "Launch Store", path: "shop:/why-switch" },
      { label: "Platform", path: "shop:/platform" },
      { label: "Customer Insights", path: "shop:/customer-insights" },
      { label: "Compare", path: "shop:/compare" },
      { label: "Pricing", path: "shop:/pricing" },
    ],
    primaryCta: { label: "Book a demo", path: CALENDLY_URL },
    secondaryCta: { label: "See pricing", path: "shop:/pricing" },
    announcement: { text: "No cut of your sales. Free migration.", label: "Book a demo", site: "shop", path: CALENDLY_URL },
  },
  studio: {
    key: "studio",
    name: "Pinaka Studio",
    short: "Studio",
    accent: "#0E7490",
    accentLight: "#22A7C5",
    accentTint: "#CFF7FC",
    description: "AI-native content, social, performance marketing and customer journeys — measured on real revenue.",
    nav: [
      { label: "Services", path: "studio:/services" },
      { label: "Campaign Studio", path: "studio:/campaign-studio" },
      { label: "Pricing", path: "studio:/pricing" },
      { label: "FAQ", path: "studio:/faq" },
      { label: "Content Engine", path: "studio:/content-engine", kind: "badge" },
    ],
    primaryCta: { label: "Free growth audit", path: CALENDLY_URL },
    secondaryCta: { label: "Creative strategy audit", path: "studio:/creative-audit" },
    announcement: { text: "Free growth audit: find where your ad money is leaking.", label: "Book audit", site: "studio", path: CALENDLY_URL },
  },
  books: {
    key: "books",
    name: "Pinaka Books",
    short: "Books",
    accent: "#1D4ED8",
    accentLight: "#5B7FE8",
    accentTint: "#E6EBF5",
    description: "Bookkeeping, compliance, FP&A and CFO advisory — from clean monthly books to a full finance function.",
    nav: [
      { label: "Bookkeeping", path: "books:/bookkeeping" },
      { label: "FP&A", path: "books:/fpa" },
      { label: "Virtual CFO", path: "books:/virtual-cfo" },
      { label: "Pricing", path: "books:/pricing" },
      { label: "Industries", path: "books:/industries" },
    ],
    primaryCta: { label: "Book a free call", path: BOOKS_CALENDLY_URL },
    secondaryCta: { label: "See sample reports", path: "books:/sample-reports" },
    announcement: { text: "See exactly what you get each month before you sign.", label: "See sample reports", site: "books", path: "/sample-reports" },
  },
};

/** Resolve "site:/path" strings used in content files. Plain "/path" stays on the given default site. */
export function resolve(target: string, defaultSite: SiteKey = "group"): string {
  if (/^(?:https?:\/\/|mailto:|tel:|#)/.test(target)) return target;
  const m = target.match(/^(group|labs|shop|studio|books):(.*)$/);
  const site = (m ? m[1] : defaultSite) as SiteKey;
  const path = (m ? m[2] : target) || "/";
  const section = sectionFor(site, path);
  if (section) return site === defaultSite ? `#${section}` : href(site, path);
  // Links within the current site stay relative: same origin, so next/link can navigate client-side.
  // Cross-site links keep the full subdomain URL.
  if (site === defaultSite) return slash(`${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`);
  return href(site, path);
}
