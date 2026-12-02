import { CONTACT_EMAIL, PARENT, SITES, type SiteKey } from "@/lib/sites";
import { productionUrl } from "@/lib/urls";

const SERVICES: Record<SiteKey, string[]> = {
  group: ["Technology consulting", "Commerce platform", "AI content and performance marketing", "Bookkeeping and virtual CFO"],
  labs: [
    "AI infrastructure",
    "AI agents and RAG",
    "ERP selection and implementation",
    "Product consulting",
    "Launchpad AI pods",
    "Nano GCC and GCC setup",
  ],
  shop: [
    "Ecommerce storefront",
    "Point of sale (POS)",
    "Inventory management",
    "Payments and checkout",
    "AI commerce operations",
    "Marketplace integrations",
  ],
  studio: [
    "AI content production",
    "Product and food shoots",
    "Performance marketing",
    "Meta and Google ads",
    "UGC and creator campaigns",
    "Customer journeys",
  ],
  books: [
    "Bookkeeping",
    "GST and TDS compliance",
    "FP&A and MIS reporting",
    "Virtual CFO advisory",
    "Payroll and compliance",
    "International bookkeeping",
  ],
};

const SERVICE_TYPE: Record<SiteKey, string> = {
  group: "Business services",
  labs: "AI infrastructure, ERP and product consulting",
  shop: "Ecommerce platform and POS",
  studio: "AI content and performance marketing",
  books: "Bookkeeping, compliance and virtual CFO",
};

/** Organization, WebSite, Service and FAQ structured data for a site home. */
export function StructuredData({ site, faqs }: { site: SiteKey; faqs: { q: string; a: string }[] }) {
  const baseUrl = productionUrl("group", "/");
  const base = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  const url = productionUrl(site, "/");
  const meta = SITES[site];
  const orgId = `${baseUrl}#organization`;
  const areaServed = ["India", "United States", "United Arab Emirates", "Saudi Arabia", "United Kingdom"];

  const organization = {
    "@type": "Organization",
    "@id": orgId,
    name: "Pinaka Play",
    url: baseUrl,
    logo: { "@type": "ImageObject", url: `${base}brand/pinaka-mark-official.png` },
    description: "Pinaka Play builds and runs technology, commerce, marketing and finance for growing companies.",
    email: CONTACT_EMAIL,
    telephone: PARENT.phone,
    areaServed,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_EMAIL,
        telephone: PARENT.phone,
        areaServed,
        availableLanguage: ["en"],
      },
    ],
  };

  const website = {
    "@type": "WebSite",
    "@id": `${url}#website`,
    url,
    name: meta.name,
    description: meta.description,
    inLanguage: "en",
    publisher: { "@id": orgId },
  };

  const service = {
    "@type": "Service",
    "@id": `${url}#service`,
    name: meta.name,
    serviceType: SERVICE_TYPE[site],
    provider: { "@id": orgId },
    areaServed,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${meta.name} services`,
      itemListElement: SERVICES[site].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
  };

  const faqPage = faqs.length
    ? {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  const graph = [organization, website, service, faqPage].filter(Boolean);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }}
    />
  );
}
