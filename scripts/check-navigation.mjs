import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const sections = {
  labs: ["ai-infrastructure", "product", "launchpad", "erp", "playbooks", "how-we-work"],
  shop: ["why-switch", "platform", "customer-insights", "compare", "pricing"],
  studio: ["services", "campaign-studio", "pricing", "faq"],
  books: ["bookkeeping", "fpa", "virtual-cfo", "pricing", "industries"],
};

for (const [site, menu] of Object.entries(sections)) {
  const html = readFileSync(`out/${site}/index.html`, "utf8");
  const sitemap = readFileSync(`out/${site}/sitemap.xml`, "utf8");

  for (const id of menu) {
    assert.ok(html.includes(`id="${id}"`), `${site}: missing #${id} content`);
    assert.ok(html.includes(`href="#${id}"`), `${site}: missing #${id} navigation`);
    assert.ok(html.includes(`data-nav-section="${id}"`), `${site}: missing #${id} scroll marker`);
  }
  const unlisted = site === "labs" ? ["pricing", "trust", "questions", "contact"] : site === "shop" ? ["who-its-for", "switching", "trust", "faq", "demo"] : site === "studio" ? ["growth-audit", "creative-audit", "trust"] : site === "books" ? ["overview", "trust", "questions"] : ["overview", "process", "proof", "trust", "questions"];
  for (const id of unlisted) {
    assert.ok(html.includes(`id="${id}"`), `${site}: missing unlisted #${id} content`);
  }
  assert.ok(html.includes("data-nav-section=\"\""), `${site}: no unlisted scroll markers`);
  assert.ok(html.includes("https://wa.me/") && html.includes("calendly.com/"), `${site}: missing WhatsApp or Calendly CTA`);
  assert.ok(html.includes("rs@pinakaintelligence.com"), `${site}: missing contact email`);
  assert.ok(!html.includes("+91") && !html.includes("tel:") && !html.includes("<form"), `${site}: phone number or form still present`);
  assert.ok(html.includes('aria-label="Main"'), `${site}: missing header section menu`);
  assert.ok(html.includes('application/ld+json') && html.includes('"@type":"Organization"'), `${site}: missing organization structured data`);
  assert.ok(html.includes('"@type":"FAQPage"'), `${site}: missing FAQ structured data`);
  assert.ok(!html.includes('aria-label="On this page"'), `${site}: floating section menu still present`);
  if (site === "books") {
    assert.ok(html.includes("data-scene-band"), `${site}: missing subtle image band`);
  }
  assert.ok(!html.includes("City and work photography"), `${site}: captioned photo gallery still present`);
  const expectedSitemapUrls = { labs: 8, shop: 8, studio: 8, books: 7 };
  assert.equal((sitemap.match(/<loc>/g) ?? []).length, expectedSitemapUrls[site], `${site}: unexpected sitemap size`);
}

const labsHtml = readFileSync("out/labs/index.html", "utf8");
const labOrder = ["ai-infrastructure", "product", "erp", "launchpad", "playbooks", "how-we-work"].map((id) => labsHtml.indexOf(`id="${id}"`));
assert.ok(labOrder.every((at, i) => at > -1 && (i === 0 || at > labOrder[i - 1])), "labs: services out of order");
assert.ok(labsHtml.includes('href="#ai-infrastructure"') && labsHtml.includes('href="#erp"'), "labs: menu order missing services");
assert.ok(labsHtml.indexOf('href="#erp"') > labsHtml.indexOf('href="#launchpad"'), "labs: ERP must be the last service in the menu");
assert.ok(labsHtml.includes('href="#contact"') && labsHtml.includes('id="contact"'), "labs: contact CTA has no target");
assert.ok(!labsHtml.includes('id="overview"') && !labsHtml.includes('id="proof"'), "labs: redundant overview or playbooks block still rendered");
for (const text of ["Four ways in. Start with one.", "Agents, RAG and LLMs running in production.", "From strategy and UX to MVP and scale-up.", "Open-source ERP for six industries.", "Pod → Nano GCC → GCC", "8 services", "6 workstreams"]) {
  assert.ok(labsHtml.includes(text), `labs: missing overview content: ${text}`);
}
assert.ok(labsHtml.includes("Product Consulting"), "labs: Product Consulting label missing");
assert.ok(labsHtml.includes("Start small. Scale when it works."), "labs: pricing heading missing");
assert.ok(labsHtml.includes("Build-Operate-Transfer"), "labs: Build-Operate-Transfer plan missing");
assert.ok(labsHtml.includes("labs-hero-in") && labsHtml.includes("labs-underline") && labsHtml.includes("tl-seg") && labsHtml.includes("pricing-badge"), "labs: homepage motion classes missing");
for (const image of ["packing-", "grocery-", "kitchen-", "factory-floor-", "laptop-work-"]) {
  assert.ok(!labsHtml.includes(`media/pexels/${image}`), `labs: human industry photo still present: ${image}`);
}
for (const vendor of ["Odoo", "NetSuite", "SAP Business One", "Zoho", "Dynamics"]) {
  assert.ok(!labsHtml.includes(vendor), `labs: ERP vendor name still present: ${vendor}`);
}
assert.ok(!labsHtml.includes("Industries and what matters to them"), "labs: ERP industry table still present");

for (const page of [
  "shop/ecommerce-platform",
  "shop/ecommerce-usa",
  "studio/ai-content-production",
  "studio/ai-marketing-usa",
  "books/bookkeeping-services",
  "books/bookkeeping-usa",
  "labs/ai-consulting",
  "labs/ai-consulting-usa",
]) {
  const html = readFileSync(`out/${page}/index.html`, "utf8");
  assert.ok(html.includes("application/ld+json"), `${page}: missing structured data`);
  assert.ok(!html.includes("noindex"), `${page}: service page must be indexable`);
  assert.ok(html.includes('rel="canonical"'), `${page}: missing canonical`);
}

for (const site of ["shop", "studio", "books", "labs"]) {
  const html = readFileSync(`out/${site}/notes/index.html`, "utf8");
  assert.ok(html.includes('"@type":"Blog"'), `${site}: notes page missing Blog schema`);
  assert.ok(!html.includes("noindex"), `${site}: notes page must be indexable`);
  assert.ok(html.includes("Source:"), `${site}: notes page missing source links`);
}

const shopHtml = readFileSync("out/shop/index.html", "utf8");
for (const text of ["One platform.", "Every way", "you sell.", "Store, apps, POS and operations, all connected.", "Stop paying extra to sell.", "Launch Store", "Customer Insights", "₹1,799", "₹4,999", "Custom pricing", "Get started", "Talk to us", "Included in every plan", "Compare all features", "$ USD", "₹499/mo", "$9/mo", "Book a free demo", "Questions merchants ask us", "Book a 30-minute demo", "Book a meeting", "rs@pinakaintelligence.com", "0% platform fee", "AI: restock 24 units", "Order paid", "Know who buys.", "Target who will.", "A playbook for every market", "Only opted-in customers", "Grow with Pinaka Shop.", "Become a partner"]) {
  assert.ok(shopHtml.includes(text), `shop: missing page content: ${text}`);
}
assert.ok(shopHtml.includes("calendly.com/rs-pinakaintelligence/30min"), "shop: Calendly CTA missing");
assert.ok(shopHtml.includes("ci-donut") && shopHtml.includes("ci-swap") && shopHtml.includes("ci-flow-y"), "shop: insights motion classes missing");
for (const city of ["New York", "Riyadh", "Kuala Lumpur", "/media/cities/new-york.webp", "/media/cities/riyadh.webp", "/media/cities/kuala-lumpur.webp"]) {
  assert.ok(shopHtml.includes(city), `shop: missing insights market content: ${city}`);
}
assert.ok(!shopHtml.includes("media/pexels/singapore") && !shopHtml.includes("media/pexels/dubai"), "shop: old insights city images still present");
for (const id of ["features", "solutions", "solutions-d2c", "solutions-retail", "solutions-food-and-beverage", "integrations", "early-access", "demo"]) {
  assert.ok(shopHtml.includes(`id="${id}"`), `shop: missing legacy anchor #${id}`);
}
const shopNavOrder = ["why-switch", "platform", "customer-insights", "compare", "pricing"].map((id) => shopHtml.indexOf(`href="#${id}"`));
assert.ok(shopNavOrder.every((at, i) => at > -1 && (i === 0 || at > shopNavOrder[i - 1])), "shop: header sections out of order");

const studioHtml = readFileSync("out/studio/index.html", "utf8");
for (const text of ["Content that stops the scroll.", "Campaigns that pay back.", "Built for brands that sell.", "Growth Pack: creative and performance, monthly.", "Where is your ad money leaking?", "Are your ads boring buyers?", "₹49,999", "₹19,999", "INR", "USD", "Free growth audit", "Campaign Studio", "Data-driven campaigns.", "A/B tests at scale", "Create with Pinaka Studio.", "Join as a partner"]) {
  assert.ok(studioHtml.includes(text), `studio: missing page content: ${text}`);
}
for (const id of ["growth-audit", "creative-audit", "pricing", "campaign-studio"]) {
  assert.ok(studioHtml.includes(`id="${id}"`), `studio: missing section #${id}`);
}
assert.ok(studioHtml.includes("calendly.com/rs-pinakaintelligence/30min"), "studio: Calendly CTA missing");
assert.ok(!studioHtml.includes("See what we make.") && !studioHtml.includes('id="work"'), "studio: Work section still present");
assert.ok(studioHtml.includes("ci-stage") && studioHtml.includes("ab-t") && studioHtml.includes("ab-blink"), "studio: campaign motion classes missing");
assert.ok(studioHtml.includes("ps-in") && studioHtml.includes("ps-float") && studioHtml.includes("ci-flow"), "studio: hero or flow motion classes missing");
assert.ok(studioHtml.includes("ps-hero-in") && studioHtml.includes("ps-sweep-text") && studioHtml.includes("ps-panel"), "studio: hero entrance classes missing");
const studioNavOrder = ["services", "campaign-studio", "pricing", "faq"].map((id) => studioHtml.indexOf(`href="#${id}"`));
assert.ok(studioNavOrder.every((at, i) => at > -1 && (i === 0 || at > studioNavOrder[i - 1])), "studio: header sections out of order");

const booksHtml = readFileSync("out/books/index.html", "utf8");
assert.ok(!booksHtml.includes('id="finance-accounting"'), "books: removed F&A section still present");
assert.ok(!booksHtml.includes("Finance operations, handled."), "books: removed F&A offering copy still present");
for (const text of ["Free consultation", "₹7,999", "₹14,999", "INR", "USD", "Scale", "priced to your scope", "Most Popular", "Book a free call", "Custom pack", "shared finance pod", "dedicated team", "Qualified people behind your numbers.", "Join Pinaka Books.", "Talk to us"]) {
  assert.ok(booksHtml.includes(text), `books: missing pricing content: ${text}`);
}
assert.ok(!booksHtml.includes("39,999") && !booksHtml.includes("1,299"), "books: old Scale price still present");
assert.ok(booksHtml.includes("18% GST"), "books: GST note missing");
assert.ok(booksHtml.includes("calendly.com/casujatakochar"), "books: Calendly CTA missing");
assert.ok(!booksHtml.includes("calendly.com/rs-pinakaintelligence"), "books: legacy Calendly CTA still present");
assert.ok(!booksHtml.includes("Custom quote"), "books: old custom-quote pricing still present");

const groupHtml = readFileSync("out/index.html", "utf8");
for (const id of ["overview", "services", "trust", "questions"]) {
  assert.ok(groupHtml.includes(`id="${id}"`), `group: missing #${id}`);
}
for (const removed of [
  "Five ways to start. One partner behind all of them.",
  "Every sale flows through your whole business.",
  "Your AI team in India",
  "Start with the business you need today.",
  "Be one of our first clients",
  "Four vendors give you four versions of the truth.",
  "Start small.",
  "Playbooks, not promises.",
  "Become a founding client",
]) {
  assert.ok(!groupHtml.includes(removed), `group: removed section still rendered: ${removed}`);
}
for (const name of ["Labs", "Launchpad", "Shop", "Studio", "Books"]) {
  assert.ok(groupHtml.includes(name), `group hero: missing ${name} tile`);
}
assert.ok(groupHtml.includes("One team behind all five"), "group hero: missing connected hub bar");
assert.ok(groupHtml.includes("One partner for your whole business."), "group hero: missing concept A headline");
assert.ok(groupHtml.includes('"@type":"Organization"') && groupHtml.includes('"@type":"FAQPage"'), "group: missing structured data");
assert.match(groupHtml, /href="(?:https:\/\/labs\.pinakaplay\.cloud\/|\/labs\/?)#launchpad"/, "group hero: Launchpad link should reach its section");

const oldPage = readFileSync("out/labs/erp/index.html", "utf8");
assert.ok(oldPage.includes("noindex"), "legacy page must not be indexed");
assert.ok(oldPage.includes("http-equiv=\"refresh\""), "legacy page must redirect without JavaScript");
const oldBooksPage = readFileSync("out/books/finance-accounting/index.html", "utf8");
assert.ok(oldBooksPage.includes("noindex") && oldBooksPage.includes("#bookkeeping"), "retired Books URL needs a noindex bookkeeping fallback");
console.log("Navigation, supplemental content, forms, sitemap and legacy redirects: passed.");
