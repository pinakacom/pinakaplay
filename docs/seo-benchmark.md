# SEO benchmark and plan — Shop, Studio, Books, Labs

_Last updated: 2 December 2026._

## 1. What the sites had

| Item | Before |
|---|---|
| Indexable URLs | One per business (the home page). Service routes redirect to home anchors. |
| Titles | Brand-first, e.g. “Pinaka Shop: Store, Apps, POS & AI Commerce”. |
| Descriptions | Product summary, no clear market signal. |
| Structured data | None. |
| Internal links | Nav, footer and on-page anchors. |
| Sitemaps | One URL per site, which matches the indexable set. |
| Open Graph | Present, locale `en_IN` on every site. |

The one-page model keeps the build simple, but it caps how many queries a business can rank for.

## 2. Competitor benchmark

Observed on the home pages (titles, descriptions, H1, structured data, internal links) in December 2026. Some sites blocked automated fetching; those rows are marked “blocked”.

### Shop — commerce platform

| Market | Competitor | Title pattern | Notes |
|---|---|---|---|
| US | Shopify | “All-in-One Commerce Platform for Businesses” | Category + benefit. Huge resource/blog library, partner directory, app store. |
| US | BigCommerce / WooCommerce | Category + audience | Deep documentation and comparison pages. |
| Middle East | Salla (blocked) | — | Saudi commerce platform; Arabic-first, local payment and shipping pages. |
| Middle East | Zid | Category + local proof | Saudi-focused landing pages and app marketplace. |
| India | Dukaan | “Your Online Store in Seconds” | Speed and no-code promise; UPI/COD proof in the description. |

**Gap:** we have strong pricing and comparison content but only one URL. Shopify and Dukaan rank with hundreds of service, template, integration and help pages.

### Studio — AI content and performance

| Market | Competitor | Title pattern | Notes |
|---|---|---|---|
| US | Jasper | “Put AI agents to work for marketing” | Outcome-first; agent/workflow pages, enterprise proof. |
| US | AdCreative.ai | “AI Ad Creative Generator for High-Converting Ads” | Keyword-first + proof (“#1 most used”). |
| India/US | Writesonic | “AI Search Visibility Platform for GEO & AEO” | Category keyword first; Organization, WebSite and SoftwareApplication schema. |

**Gap:** no service pages for “AI content agency”, “UGC ads”, “performance marketing for D2C”, or location intent.

### Books — bookkeeping and CFO

| Market | Competitor | Title pattern | Notes |
|---|---|---|---|
| US | Bench | “Online Bookkeeping Done for You” | Done-for-you promise + “35,000+ U.S. businesses” proof. |
| US | Pilot | “Bookkeeping & Accounting Services for Startups & Small Businesses” | Category + audience; Organization schema. |
| Middle East | Wafeq | “Accounting software for modern businesses” | e-invoicing and local compliance; SoftwareApplication schema. |
| India | Vakilsearch | “India’s Leading Legal Services Platform Since 2010” | Authority + longevity; very large service catalogue. |

**Gap:** the experts section is strong proof, but there are no country service pages (“UAE bookkeeping”, “US bookkeeping for Indian founders”) or case studies.

### Labs — AI, ERP and product consulting

| Market | Competitor | Title pattern | Notes |
|---|---|---|---|
| US/global | Thoughtworks | “A leading technology consultancy” | Organization, WebSite and BreadcrumbList schema; industry and service pages. |
| India | Fractal | “Enterprise AI Solutions & AI Consulting Services” | Keyword-first title; Corporation/Organization schema. |
| Middle East | G42 (blocked) | — | Sovereign-AI positioning and local case studies. |

**Gap:** no indexable pages for “AI consulting”, “RAG development”, “ERP implementation partner” or “AI pod / GCC setup”.

### What the leaders have in common

1. **Category keyword in the title**, brand second.
2. **Proof in the description**: customer count, geography, years, price or a concrete outcome.
3. **Many indexable pages**: services, industries, locations, comparisons, resources, case studies.
4. **Structured data** on most SaaS/service sites.
5. **Local signals**: country pages, local payments/tax, local case studies.
6. **Pricing transparency** or a clear “book a call” path.

## 3. What changed now (foundation)

- **Titles and descriptions** rewritten around the primary category + market: commerce platform/POS, AI content/performance, bookkeeping/virtual CFO, AI infrastructure/ERP.
- **Structured data** on every home: `Organization`, `WebSite`, `Service` with an offer catalogue, and `FAQPage` from the visible FAQs. `areaServed` covers India, the US, the UAE, Saudi Arabia and the UK.
- **High-intent FAQs** added per business (comparison, geography, compliance, pod start).
- **Geo line** in the footer: “Built for teams in India, the US and the Middle East.”
- **Robots and social metadata** strengthened: max image preview, author/publisher, Twitter image.
- **Navigation checks** keep the new copy and schema classes from regressing.

## 4. The next 90 days

### Priority 1 — indexable service pages (biggest lever)

Create 5–6 pages per business, each with a unique title, H1, 500–800 words, FAQ, schema and internal links. Suggested slugs:

- **Shop:** `/shop/ecommerce-platform`, `/shop/pos`, `/shop/inventory`, `/shop/shopify-alternative`, `/shop/ecommerce-saudi-arabia`, `/shop/ecommerce-india`.
- **Studio:** `/studio/ai-content`, `/studio/ugc-ads`, `/studio/performance-marketing`, `/studio/ai-ad-creative`, `/studio/agency-dubai`.
- **Books:** `/books/bookkeeping`, `/books/compliance`, `/books/virtual-cfo`, `/books/bookkeeping-uae`, `/books/bookkeeping-usa`, `/books/bookkeeping-india`.
- **Labs:** `/labs/ai-consulting`, `/labs/ai-infrastructure`, `/labs/erp-implementation`, `/labs/rag-development`, `/labs/ai-pod`, `/labs/gcc-setup`.

Each page should include: problem, approach, deliverables, timeline, pricing range or “from”, 3–5 FAQs, proof, and links to two sibling pages and the contact CTA. Add them to the sitemap and the footer.

### Priority 2 — proof

- 2–3 case studies per business with numbers, industry and geography.
- `Article` or `CaseStudy` schema and a named author.
- Reviews on Google/Clutch/GoodFirms; add `Review`/`AggregateRating` only when genuine.

### Priority 3 — market pages (only with unique content)

- US, UAE/Saudi and India pages for each business, with local payment/tax/compliance details.
- Do **not** create thin duplicates or hreflang for identical English content. Add hreflang only after real localization (ar, hi).

### Priority 4 — content engine

- 1–2 resources a month per business: playbooks, comparisons, cost guides, teardowns.
- Internal links from each article to the matching service page and one case study.
- Repurpose the existing playbooks and sample reports.

### Priority 5 — technical and off-page

- Google Search Console and Bing Webmaster for each subdomain; submit sitemaps.
- Core Web Vitals: verify LCP on mobile for each home and service page.
- Partner listings: Shopify/WooCommerce app directories where relevant, Salla/Zid, Odoo partners, Clutch, GoodFirms, DesignRush.
- Consistent NAP and a Google Business Profile for the India office; add local pages for other markets when there is a real presence.

## 5. Measurement

- Indexed pages and impressions per business in Search Console.
- Non-brand clicks and average position for the keyword clusters above.
- Demo/consultation form starts from organic landings.
- Core Web Vitals pass rate.
- Referring domains from partner and directory listings.
