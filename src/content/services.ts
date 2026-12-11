import type { BusinessSite, SiteKey } from "@/lib/sites";

export type ServicePageContent = {
  slug: string;
  kind?: "service" | "market";
  linkLabel: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  points: { icon: string; title: string; text: string }[];
  steps: { title: string; text: string }[];
  why: string[];
  faqs: { q: string; a: string }[];
  related: string[];
  partner?: { text: string; cta: string; href: string };
};

export const SERVICES: Record<BusinessSite, ServicePageContent[]> = {
  shop: [
    {
      slug: "ecommerce-platform",
      linkLabel: "Ecommerce platform",
      title: "Ecommerce Platform for D2C & Retail | Pinaka Shop",
      description:
        "One ecommerce platform for your storefront, POS, inventory, payments and AI operations. Launch in weeks with 0% platform fee. From ₹1,799/mo.",
      eyebrow: "Ecommerce platform",
      h1: "An ecommerce platform that runs online and in-store.",
      intro:
        "Sell on your own store, at the counter and on marketplaces from one system, with stock, orders and customers staying in sync.",
      points: [
        { icon: "store", title: "Your own storefront", text: "A fast, branded website and app you control, not a marketplace listing." },
        { icon: "credit-card", title: "POS and inventory", text: "Billing, barcode, returns and live stock across every location." },
        { icon: "wallet", title: "Payments and COD", text: "UPI, cards, wallets, COD and international payments without extra platform fees." },
        { icon: "sparkles", title: "AI operations", text: "Segments, demand forecasts and reorder suggestions built into the admin." },
      ],
      steps: [
        { title: "Launch", text: "Catalogue, payments, shipping and tax set up on a guided build." },
        { title: "Connect", text: "POS, warehouse and marketplaces linked to one stock pool." },
        { title: "Grow", text: "Segments, offers and AI operations once the basics are stable." },
      ],
      why: ["0% platform fee on every plan", "Free migration of products, customers and orders", "Offline POS that syncs when you reconnect"],
      faqs: [
        { q: "Is Pinaka Shop a Shopify alternative?", a: "It can be. Pinaka Shop gives D2C, retail and F&B brands their own storefront, POS and inventory in one platform, with 0% platform fee. Compare the full stack on a demo." },
        { q: "Can you migrate our current store?", a: "Yes. Products, customers and order history are moved for you, free, before you go live." },
        { q: "Does it work outside India?", a: "Yes. The platform supports multi-store and multi-currency operations, and we work with teams in India, the US and the Middle East." },
      ],
      related: ["pos-software", "shopify-alternative"],
    },
    {
      slug: "pos-software",
      linkLabel: "POS software",
      title: "Retail POS Software with Inventory | Pinaka Shop",
      description:
        "Billing, barcode, returns, offline mode and live stock for retail and F&B. Works with your storefront and warehouse. From ₹1,799/mo.",
      eyebrow: "POS software",
      h1: "POS software that keeps billing when the internet doesn't.",
      intro:
        "A counter that stays fast at the busiest hour, syncs stock across stores and shares one catalogue with your website.",
      points: [
        { icon: "receipt", title: "Fast billing", text: "Barcode, search, split payments and returns in a few taps." },
        { icon: "wifi-off", title: "Offline mode", text: "Keep billing when the connection drops; sync automatically when it returns." },
        { icon: "boxes", title: "One stock pool", text: "Store, warehouse and online orders draw from the same inventory." },
        { icon: "scale", title: "GST and reports", text: "Tax-ready bills, store-wise sales and day-close reports." },
      ],
      steps: [
        { title: "Set up", text: "Load the catalogue, taxes and store details." },
        { title: "Train", text: "Onboard the counter team on billing, returns and day close." },
        { title: "Go live", text: "Run the first week with support on call." },
      ],
      why: ["Works with the Pinaka storefront", "Multi-store inventory and transfers", "Hardware from receipt printers to kitchen screens"],
      faqs: [
        { q: "Does the POS work offline?", a: "Yes. Billing continues offline and syncs automatically when the connection returns." },
        { q: "Which hardware does it support?", a: "Receipt printers, barcode scanners, cash drawers and kitchen displays. We help you choose the right set." },
        { q: "Can I run more than one store?", a: "Yes. Each store gets its own counter, stock and reports, with central purchasing and transfers." },
      ],
      related: ["ecommerce-platform", "shopify-alternative"],
    },
    {
      slug: "shopify-alternative",
      linkLabel: "Shopify alternative",
      title: "A Shopify Alternative with POS & 0% Fees | Pinaka Shop",
      description:
        "Compare Pinaka Shop with Shopify: own storefront, built-in POS, inventory, free migration and 0% platform fee. For D2C, retail and F&B.",
      eyebrow: "Shopify alternative",
      h1: "Looking for a Shopify alternative with POS built in?",
      intro:
        "Most platforms stop at the website. Pinaka Shop runs the website, the counter and the warehouse on one system, without a cut of your sales.",
      points: [
        { icon: "percent", title: "0% platform fee", text: "Pay for the plan, not a share of every order." },
        { icon: "store", title: "POS included", text: "Counter billing and store stock are part of the platform." },
        { icon: "arrow-right-left", title: "Free migration", text: "Products, customers and order history moved for you." },
        { icon: "wallet", title: "Local payments", text: "UPI, cards, COD and international payments, with your own gateway." },
      ],
      steps: [
        { title: "Compare", text: "Bring your current stack and costs to a 30-minute call." },
        { title: "Migrate", text: "We move the catalogue, customers and orders." },
        { title: "Launch", text: "Storefront, POS and marketplace sync go live together." },
      ],
      why: ["No transaction fee from Pinaka", "One system for online and in-store", "Built for D2C, retail and F&B"],
      faqs: [
        { q: "Is Pinaka Shop cheaper than Shopify?", a: "It depends on your stack. If you also pay for a POS, inventory and marketplace tools, one platform usually costs less. We compare the full cost on a call." },
        { q: "Can I keep my current domain?", a: "Yes. Your domain, brand and payment gateway stay yours." },
        { q: "Do you support marketplaces?", a: "Yes. Amazon, Flipkart and other marketplace orders can draw from the same stock pool." },
      ],
      related: ["ecommerce-platform", "pos-software"],
    },
  ],
  studio: [
    {
      slug: "ai-content-production",
      linkLabel: "AI content production",
      title: "AI Content Production for D2C Brands | Pinaka Studio",
      description:
        "More ad variants, product shoots and UGC-style reels with human review. AI content production for D2C, retail and F&B brands.",
      eyebrow: "AI content production",
      h1: "More creatives, every month, on brand.",
      intro:
        "AI produces the volume; people protect the taste. Get the stills, reels and variants your tests need without doubling the studio budget.",
      points: [
        { icon: "sparkles", title: "Volume", text: "20+ ad variants a week from one brief and one product set." },
        { icon: "camera", title: "Shoots", text: "Product, food and store shoots that feed the AI pipeline." },
        { icon: "palette", title: "Brand guardrails", text: "A brand kit and human review on every asset before it ships." },
        { icon: "image", title: "Every format", text: "4:5, 9:16 and 1:1 for Meta, YouTube, marketplaces and web." },
      ],
      steps: [
        { title: "Brand kit", text: "We capture your product, tone and approved examples." },
        { title: "Produce", text: "Shoots and AI variants built around your hooks." },
        { title: "Test", text: "Fresh creatives every month, measured on revenue." },
      ],
      why: ["Human review on every creative", "You own the files and source assets", "No expiry on packs"],
      faqs: [
        { q: "Will the AI content look like our brand?", a: "Yes. We build from your real shoots, brand kit and approved examples, and a person reviews every asset." },
        { q: "Who owns the creatives?", a: "You do, including raw footage, source files and ad accounts." },
        { q: "Do you work with brands outside India?", a: "Yes. We run creative and performance for brands in India, the US and the Middle East." },
      ],
      related: ["ugc-ads", "performance-marketing"],
      partner: { text: "We use Runware for AI media generation.", cta: "Explore Runware", href: "https://runware.ai/" },
    },
    {
      slug: "ugc-ads",
      linkLabel: "UGC ads",
      title: "UGC Ads That Convert | Pinaka Studio",
      description:
        "Creator-style UGC ads, hooks and variants tested across Meta, YouTube and marketplaces. Human-reviewed and ready to launch.",
      eyebrow: "UGC ads",
      h1: "UGC ads built around hooks that hold.",
      intro:
        "Creator-style ads for brands that need to look native in the feed, with the first three seconds tested before the budget scales.",
      points: [
        { icon: "magnet", title: "Hook map", text: "12 opening hooks ranked before a single ad is shot." },
        { icon: "users", title: "Creators", text: "Creator-style delivery matched to your category and audience." },
        { icon: "panels", title: "Formats", text: "Reels, stories and carousel cuts from the same shoot." },
        { icon: "target", title: "Test plan", text: "Small bets, clear stop rules, winners scaled." },
      ],
      steps: [
        { title: "Brief", text: "Product, audience and the offer to test." },
        { title: "Shoot", text: "Creator-style footage and multiple hook openings." },
        { title: "Launch", text: "Test across Meta, YouTube and marketplaces." },
      ],
      why: ["Native-looking ads, not polished brand films", "Hooks tested before scale", "One team for creative and media"],
      faqs: [
        { q: "How many UGC variants do we get?", a: "It depends on the pack. A typical month gives 8–12 edits from one shoot, with several hooks per concept." },
        { q: "Do you use real creators?", a: "Yes, creator-style talent or your own customers with permission. AI is used for edits and variants, not fake testimonials." },
        { q: "Can you run the ads too?", a: "Yes. Growth and Scale packs include Meta, Google and marketplace management." },
      ],
      related: ["ai-content-production", "performance-marketing"],
    },
    {
      slug: "performance-marketing",
      linkLabel: "Performance marketing",
      title: "Performance Marketing for D2C & Retail | Pinaka Studio",
      description:
        "Meta, Google and marketplace ads measured on store revenue, not platform numbers. Weekly tests, clear stop rules and human review.",
      eyebrow: "Performance marketing",
      h1: "Performance marketing measured on revenue, not likes.",
      intro:
        "One plan across creative and media: the right message, the right buyer, the right channel, measured in your store.",
      points: [
        { icon: "target", title: "Full funnel", text: "Prospecting, retargeting and retention in one plan." },
        { icon: "bar-chart", title: "Real measurement", text: "GA4 plus store revenue, not only platform-reported ROAS." },
        { icon: "wallet", title: "Budget control", text: "Daily shifts to winners and stop rules on losers." },
        { icon: "users", title: "Human sign-off", text: "Every ad is reviewed before it goes live." },
      ],
      steps: [
        { title: "Audit", text: "Account, tracking, creative and wasted spend." },
        { title: "Test", text: "Small budgets, clear hypotheses, weekly readouts." },
        { title: "Scale", text: "Double down on winners and protect the margin." },
      ],
      why: ["No mark-up on ad spend", "You own the ad accounts", "Creative and media in one team"],
      faqs: [
        { q: "Is there a minimum ad spend?", a: "No. We recommend a sensible test budget and work with what you have." },
        { q: "Do you charge a percentage of spend?", a: "No mark-up on ad spend. You pay the platform directly and us for the work." },
        { q: "Which channels do you run?", a: "Meta, Google, YouTube, Amazon, Flipkart and quick-commerce platforms such as Blinkit and Zepto." },
      ],
      related: ["ai-content-production", "ugc-ads"],
    },
  ],
  books: [
    {
      slug: "bookkeeping-services",
      linkLabel: "Bookkeeping services",
      title: "Bookkeeping Services for Startups | Pinaka Books",
      description:
        "Monthly bookkeeping, reconciliation and clean P&L for startups and small businesses. From ₹7,999/mo. For teams in India, the US and the Middle East.",
      eyebrow: "Bookkeeping services",
      h1: "Clean books, closed on time, every month.",
      intro:
        "A dedicated bookkeeper, a monthly close and reports you can actually use, without hiring a finance team.",
      points: [
        { icon: "file", title: "Monthly close", text: "Books closed on a calendar, not at tax time." },
        { icon: "landmark", title: "Reconciliation", text: "Bank, gateway and marketplace settlements matched." },
        { icon: "bar-chart", title: "P&L and balance sheet", text: "A clean monthly pack, ready for investors or lenders." },
        { icon: "users", title: "Named bookkeeper", text: "One person who knows your account, backed by a reviewer." },
      ],
      steps: [
        { title: "Clean up", text: "We review the current books and fix the backlog." },
        { title: "Close monthly", text: "A fixed close calendar and a review before reports go out." },
        { title: "Report", text: "P&L, balance sheet and the numbers that need attention." },
      ],
      why: ["Fixed monthly plans from ₹7,999", "NDA and named access only", "INR or USD billing"],
      faqs: [
        { q: "Can you fix our backlog?", a: "Yes. We start with a clean-up and then move to a monthly close." },
        { q: "Which software do you use?", a: "Yours. We work in Tally, Zoho Books, QuickBooks and Xero." },
        { q: "Do you work with US and UAE companies?", a: "Yes. Our network includes CA, CPA, ACCA, EA and UAE tax specialists." },
      ],
      related: ["virtual-cfo-services", "bookkeeping-uae"],
    },
    {
      slug: "virtual-cfo-services",
      linkLabel: "Virtual CFO",
      title: "Virtual CFO & FP&A Services | Pinaka Books",
      description:
        "Budgeting, MIS, cash forecasts and a monthly CFO call for growing companies. Custom pricing in INR or USD.",
      eyebrow: "Virtual CFO",
      h1: "A senior finance view, without a full-time hire.",
      intro:
        "Budgeting, cash and board reporting from a finance lead who knows your business, backed by a team that closes the books.",
      points: [
        { icon: "trending-up", title: "Budget and forecast", text: "A rolling plan tied to hiring, spend and cash." },
        { icon: "chart-combined", title: "MIS and KPIs", text: "A monthly pack with the few numbers that drive decisions." },
        { icon: "wallet", title: "Cash and runway", text: "A live view of burn, collections and runway." },
        { icon: "users", title: "Monthly CFO call", text: "A working session with decisions, not a status update." },
      ],
      steps: [
        { title: "Baseline", text: "Current numbers, unit economics and cash." },
        { title: "Plan", text: "Budget, scenarios and the decisions that matter." },
        { title: "Review", text: "Monthly MIS and a CFO call to adjust." },
      ],
      why: ["Works with your existing accountant", "Board-ready reporting", "Custom scale pricing"],
      faqs: [
        { q: "Do we need bookkeeping too?", a: "Not necessarily. We can work with your bookkeeper or take the close as well." },
        { q: "How is it priced?", a: "The Scale plan is scoped after a free consultation, in INR or USD." },
        { q: "Can you join board meetings?", a: "Yes. We can prepare the pack and join the finance section of the meeting." },
      ],
      related: ["bookkeeping-services", "bookkeeping-uae"],
    },
  ],
  labs: [
    {
      slug: "ai-consulting",
      linkLabel: "AI consulting",
      title: "AI Consulting & AI Infrastructure | Pinaka Labs",
      description:
        "Move AI from pilot to production: data, RAG, evaluation, guardrails and cloud. Fixed-price assessment, then build in sprints.",
      eyebrow: "AI consulting",
      h1: "Take AI from pilot to production.",
      intro:
        "Most pilots stall on data, evaluation and security. We fix the platform underneath the model and ship a use case that runs.",
      points: [
        { icon: "database", title: "Data and RAG", text: "Pipelines and retrieval that give the model the right context." },
        { icon: "scan-search", title: "Evaluation", text: "Automated tests on real questions before launch." },
        { icon: "shield", title: "Guardrails", text: "Access, audit logs and safety checks in your cloud." },
        { icon: "server-cog", title: "Cloud and GPU", text: "Right-sized infrastructure with cost controls." },
      ],
      steps: [
        { title: "Assess", text: "Two-week fixed-price review of data, use cases and risk." },
        { title: "Build", text: "Two-week sprints with a working demo each time." },
        { title: "Run", text: "Monitoring, evaluation and handover to your team." },
      ],
      why: ["Fixed-price first step", "Your cloud, your data", "Code and documentation you own"],
      faqs: [
        { q: "Do you work with companies in the US and the Middle East?", a: "Yes. We deliver AI and ERP programmes for teams in India, the US and the Middle East, with overlap hours agreed up front." },
        { q: "Can you fix a pilot that stalled?", a: "Yes. We start with the data and evaluation gaps that usually cause the stall." },
        { q: "Do you use open models?", a: "Both. We compare hosted and open models on quality, cost and data requirements." },
      ],
      related: ["erp-implementation", "ai-pod"],
    },
    {
      slug: "erp-implementation",
      linkLabel: "ERP implementation",
      title: "ERP Implementation Partner | Pinaka Labs",
      description:
        "ERP selection, rollout, data migration and integrations on open-source or enterprise platforms. Fixed scope, phased delivery.",
      eyebrow: "ERP implementation",
      h1: "An ERP your team actually uses.",
      intro:
        "Selection, rollout and integrations around your process, with data cleaned before go-live and a team trained on the new system.",
      points: [
        { icon: "search-check", title: "Selection", text: "Open-source or enterprise, compared on fit, cost and risk." },
        { icon: "rocket", title: "Rollout", text: "Phased go-live with training and adoption support." },
        { icon: "arrow-right-left", title: "Migration", text: "Masters cleaned, reconciled and moved." },
        { icon: "plug-zap", title: "Integrations", text: "Store, POS, payments, shipping and Books." },
      ],
      steps: [
        { title: "Fit check", text: "Process, data and platform comparison." },
        { title: "Build", text: "Core setup, migration and integrations." },
        { title: "Go live", text: "Outlets, training and post-launch support." },
      ],
      why: ["Open-source or enterprise", "Phased, fixed-scope delivery", "No vendor lock-in"],
      faqs: [
        { q: "Which ERP do you recommend?", a: "It depends on size, industry and budget. The fit check compares realistic options before you commit." },
        { q: "Can you migrate our data?", a: "Yes. Masters are cleaned, reconciled and moved before go-live." },
        { q: "Do you support multi-outlet businesses?", a: "Yes. Central kitchen, outlets, purchase and recipe costing are common scopes." },
      ],
      related: ["ai-consulting", "ai-pod"],
    },
    {
      slug: "ai-pod",
      linkLabel: "AI pod",
      title: "90-Day AI Pod for Production AI | Pinaka Labs",
      description:
        "A 4-person AI pod takes two use cases from audit to production in 90 days, then hands over. Build, operate, transfer.",
      eyebrow: "AI pod",
      h1: "Two AI use cases in production in 90 days.",
      intro:
        "A small, senior pod with the engineers, data and product lead needed to ship, then transfer the capability to your team.",
      points: [
        { icon: "users-round", title: "4-person pod", text: "ML/LLM engineers, data and a product lead." },
        { icon: "target", title: "Two use cases", text: "Audit, choose and ship the two with the clearest payoff." },
        { icon: "server-cog", title: "Platform included", text: "Data, evaluation and monitoring set up as part of the work." },
        { icon: "handshake", title: "Clean handover", text: "Documentation, training and no lock-in." },
      ],
      steps: [
        { title: "Audit", text: "Days 1–15: use cases, data and risk." },
        { title: "Pilot", text: "Days 15–75: two pilots in production." },
        { title: "Transfer", text: "Days 75–90: documentation and handover." },
      ],
      why: ["Fixed 90-day scope", "Senior team, not juniors", "Build-operate-transfer"],
      faqs: [
        { q: "How quickly can a pod start?", a: "A pod can start in a few weeks, and the first use case is usually in production within 90 days." },
        { q: "What happens after 90 days?", a: "You can run it with your team, keep the pod on a retainer, or scale into a nano GCC." },
        { q: "Do we need our own data team?", a: "No. The pod covers data engineering and MLOps, and documents everything for handover." },
      ],
      related: ["ai-consulting", "erp-implementation"],
    },
  ],
};

export const MARKETS: Record<BusinessSite, ServicePageContent[]> = {
  shop: [
    {
      slug: "ecommerce-usa",
      kind: "market",
      linkLabel: "Ecommerce in the US",
      title: "US Ecommerce Platform with POS & Inventory | Pinaka Shop",
      description:
        "Sell online and in-store in the US with USD pricing, US payments, sales tax and one inventory pool. Free migration and 0% platform fee.",
      eyebrow: "United States",
      h1: "Sell online and in-store in the US.",
      intro:
        "USD pricing, US payment gateways and one stock pool across your website, retail counter and 3PL.",
      points: [
        { icon: "credit-card", title: "USD and US payments", text: "Stripe, cards and wallets with prices shown in dollars." },
        { icon: "scale", title: "Sales tax ready", text: "Tax rates and invoices your accountant can file." },
        { icon: "boxes", title: "3PL and marketplaces", text: "Website, retail and marketplace orders draw from one stock pool." },
      ],
      steps: [
        { title: "Launch", text: "US payments, shipping and tax set up." },
        { title: "Connect", text: "POS, 3PL and marketplaces linked." },
        { title: "Grow", text: "Segments and offers once the base is stable." },
      ],
      why: ["USD plans from $29/mo", "Free migration", "Support with US overlap hours"],
      faqs: [
        { q: "Which US payments are supported?", a: "Stripe, cards, wallets and buy-now-pay-later options, with your own gateway account." },
        { q: "Do you handle US sales tax?", a: "The platform calculates and records tax; we help set the rules, and your accountant files." },
        { q: "Do you support US 3PLs?", a: "Yes. Stock and orders sync with common 3PLs and marketplaces." },
      ],
      related: ["ecommerce-platform", "pos-software"],
    },
    {
      slug: "ecommerce-uae",
      kind: "market",
      linkLabel: "Ecommerce in the UAE",
      title: "Ecommerce Platform for the UAE | Pinaka Shop",
      description:
        "Sell in the UAE with AED pricing, VAT-ready invoices, cash on delivery, Arabic and English storefronts and one inventory pool.",
      eyebrow: "United Arab Emirates",
      h1: "Sell in the UAE, in Arabic and English.",
      intro:
        "AED pricing, VAT-ready records, COD and a storefront that works for both Arabic and English buyers.",
      points: [
        { icon: "wallet", title: "AED and VAT", text: "Prices and invoices in dirhams, ready for VAT filing." },
        { icon: "truck", title: "COD and delivery", text: "Cash on delivery and local delivery partners." },
        { icon: "globe", title: "Arabic and English", text: "A storefront that reads naturally in both languages." },
      ],
      steps: [
        { title: "Set up", text: "AED, VAT and delivery rules." },
        { title: "Translate", text: "Arabic and English catalogue and checkout." },
        { title: "Launch", text: "Local payments, COD and delivery live." },
      ],
      why: ["AED and USD billing", "VAT-ready records", "Built for GCC delivery and COD"],
      faqs: [
        { q: "Is the storefront available in Arabic?", a: "Yes. Catalogue, checkout and emails can run in Arabic and English." },
        { q: "Do you support cash on delivery?", a: "Yes, with COD reconciliation and RTO controls." },
        { q: "Can you work with our UAE tax adviser?", a: "Yes. We prepare the records your adviser needs for VAT." },
      ],
      related: ["ecommerce-platform", "shopify-alternative"],
    },
    {
      slug: "ecommerce-india",
      kind: "market",
      linkLabel: "Ecommerce in India",
      title: "Ecommerce Platform for India | Pinaka Shop",
      description:
        "UPI, COD, GST invoices, marketplace sync and quick-commerce for Indian D2C, retail and F&B brands. From ₹1,799/mo.",
      eyebrow: "India",
      h1: "Sell online, in-store and on quick-commerce in India.",
      intro:
        "UPI-first checkout, COD controls, GST invoices and one stock pool across your store, marketplaces and quick-commerce.",
      points: [
        { icon: "wallet", title: "UPI and COD", text: "One-tap UPI, cards and COD with RTO controls." },
        { icon: "receipt", title: "GST invoices", text: "Tax-ready bills for every channel and store." },
        { icon: "store", title: "Marketplaces", text: "Amazon, Flipkart and quick-commerce orders in one pool." },
      ],
      steps: [
        { title: "Launch", text: "UPI, COD, GST and shipping set up." },
        { title: "Connect", text: "Marketplaces and quick-commerce linked." },
        { title: "Grow", text: "Festive offers and repeat-buyer journeys." },
      ],
      why: ["0% platform fee", "Free migration", "Offline POS for retail and F&B"],
      faqs: [
        { q: "Do you support COD and RTO controls?", a: "Yes. Verify risky first-time buyers and reconcile COD automatically." },
        { q: "Are GST invoices included?", a: "Yes. Store, online and marketplace sales produce tax-ready invoices." },
        { q: "Does it sync with quick-commerce?", a: "Yes. Blinkit, Zepto and Instamart stock can draw from the same pool." },
      ],
      related: ["ecommerce-platform", "pos-software"],
    },
  ],
  studio: [
    {
      slug: "ai-marketing-usa",
      kind: "market",
      linkLabel: "AI marketing in the US",
      title: "AI Content & Performance Marketing in the US | Pinaka Studio",
      description:
        "US brands: AI content, UGC ads and Meta/Google performance measured on store revenue. USD packs from $199.",
      eyebrow: "United States",
      h1: "AI content and performance for US brands.",
      intro:
        "USD packs, US platform expertise and a team that overlaps your working day for creative and media.",
      points: [
        { icon: "sparkles", title: "US creative volume", text: "20+ variants a week for Meta, YouTube and web." },
        { icon: "target", title: "US channels", text: "Meta, Google, YouTube and marketplaces, measured on revenue." },
        { icon: "users", title: "Overlap hours", text: "Calls and reviews in your time zone." },
      ],
      steps: [
        { title: "Audit", text: "Account, creative and measurement gaps." },
        { title: "Produce", text: "Shoots and AI variants for US audiences." },
        { title: "Scale", text: "Weekly tests with clear stop rules." },
      ],
      why: ["USD pricing from $199", "Human review on every ad", "No mark-up on spend"],
      faqs: [
        { q: "Do you work in US time zones?", a: "Yes. We agree overlap hours for calls and reviews before we start." },
        { q: "Is pricing in USD?", a: "Yes. US clients are billed in USD, with INR available for Indian entities." },
        { q: "Which platforms do you run?", a: "Meta, Google, YouTube, Amazon and the marketplaces your buyers use." },
      ],
      related: ["ai-content-production", "performance-marketing"],
    },
    {
      slug: "ai-marketing-uae",
      kind: "market",
      linkLabel: "AI marketing in the UAE",
      title: "AI Marketing Studio for UAE Brands | Pinaka Studio",
      description:
        "Arabic and English creative, UGC ads and performance for UAE brands. AED or USD billing, Meta and Google.",
      eyebrow: "United Arab Emirates",
      h1: "Arabic and English creative for UAE brands.",
      intro:
        "Bilingual content, GCC buying moments and performance measured in your store, with AED or USD billing.",
      points: [
        { icon: "globe", title: "Bilingual creative", text: "Arabic and English hooks, copy and edits." },
        { icon: "calendar", title: "GCC moments", text: "Ramadan, Eid and DSF campaigns planned early." },
        { icon: "target", title: "Local channels", text: "Meta, Google, TikTok and local marketplaces." },
      ],
      steps: [
        { title: "Audit", text: "Creative, audience and offer review." },
        { title: "Produce", text: "Bilingual shoots and variants." },
        { title: "Scale", text: "Winning angles across the GCC." },
      ],
      why: ["AED or USD billing", "Bilingual by default", "Human review on every ad"],
      faqs: [
        { q: "Do you produce Arabic creative?", a: "Yes. Hooks, copy and edits in Arabic and English, reviewed by native speakers." },
        { q: "Can you bill in AED?", a: "Yes. UAE clients can be billed in AED or USD." },
        { q: "Do you cover Ramadan and Eid?", a: "Yes. Festive calendars are planned at least six weeks ahead." },
      ],
      related: ["ai-content-production", "ugc-ads"],
    },
    {
      slug: "ai-marketing-india",
      kind: "market",
      linkLabel: "AI marketing in India",
      title: "AI Content & Performance Marketing in India | Pinaka Studio",
      description:
        "Reels, UGC and performance for Indian D2C, retail and F&B brands. INR packs from ₹9,999, measured on sales.",
      eyebrow: "India",
      h1: "Reels, UGC and performance for Indian brands.",
      intro:
        "INR packs, marketplace-ready creative and festive campaigns measured on sales, not likes.",
      points: [
        { icon: "sparkles", title: "Reels and UGC", text: "Creator-style ads for Meta, YouTube and marketplaces." },
        { icon: "calendar", title: "Festive planning", text: "Diwali, Raksha Bandhan and end-of-season sales." },
        { icon: "bar-chart", title: "Sales measurement", text: "Store and marketplace revenue, not platform ROAS alone." },
      ],
      steps: [
        { title: "Audit", text: "Account, creative and offer review." },
        { title: "Produce", text: "Shoots and variants for Indian buyers." },
        { title: "Scale", text: "Winning hooks across channels." },
      ],
      why: ["INR packs from ₹9,999", "Marketplace creative included", "No mark-up on spend"],
      faqs: [
        { q: "Do you make marketplace creative?", a: "Yes. Amazon, Flipkart and quick-commerce assets are part of the plan." },
        { q: "Can you handle festive campaigns?", a: "Yes. Festive calendars are planned weeks ahead with creative and offers." },
        { q: "Do you work in Indian languages?", a: "Yes. Hindi and regional-language variants are available on request." },
      ],
      related: ["ai-content-production", "ugc-ads"],
    },
  ],
  books: [
    {
      slug: "bookkeeping-usa",
      kind: "market",
      linkLabel: "Bookkeeping in the US",
      title: "Bookkeeping for US Startups | Pinaka Books",
      description:
        "US bookkeeping, reconciliation and monthly P&L with CPA/EA review. USD plans from $249/mo.",
      eyebrow: "United States",
      h1: "US bookkeeping with a qualified review.",
      intro:
        "Monthly books, clean P&L and a CPA/EA review before reports go out, billed in USD.",
      points: [
        { icon: "file", title: "Monthly close", text: "Reconciled books on a fixed calendar." },
        { icon: "shield", title: "CPA/EA review", text: "A qualified check before reports are shared." },
        { icon: "bar-chart", title: "Investor-ready", text: "P&L, balance sheet and cash reports." },
      ],
      steps: [
        { title: "Clean up", text: "Review and fix the current books." },
        { title: "Close", text: "A monthly close with review." },
        { title: "Report", text: "Reports your accountant or investor can use." },
      ],
      why: ["USD plans from $249", "CPA/EA review", "NDA and named access"],
      faqs: [
        { q: "Do you work with US CPAs?", a: "Yes. Reports are reviewed by a CPA or EA before they go out." },
        { q: "Can you handle sales tax records?", a: "We keep the records; filing stays with your tax adviser." },
        { q: "Is billing in USD?", a: "Yes. US clients are billed in USD." },
      ],
      related: ["bookkeeping-services", "virtual-cfo-services"],
    },
    {
      slug: "bookkeeping-uae",
      kind: "market",
      linkLabel: "Bookkeeping in the UAE",
      title: "Bookkeeping in the UAE | Pinaka Books",
      description:
        "VAT-ready bookkeeping, corporate tax support and monthly MIS for UAE businesses, reviewed by qualified accountants.",
      eyebrow: "United Arab Emirates",
      h1: "UAE bookkeeping ready for VAT and corporate tax.",
      intro:
        "Monthly books, VAT-ready records and a qualified review for businesses filing in the UAE.",
      points: [
        { icon: "scale", title: "VAT-ready", text: "Clean input and output tax records every month." },
        { icon: "shield", title: "Corporate tax", text: "Schedules your filing adviser can use." },
        { icon: "file", title: "Monthly close", text: "P&L, balance sheet and reconciliations." },
      ],
      steps: [
        { title: "Review", text: "Current books, VAT treatment and gaps." },
        { title: "Set up", text: "Chart of accounts and close calendar." },
        { title: "Close", text: "Monthly books with a qualified review." },
      ],
      why: ["Qualified reviewers", "Works with your tax adviser", "AED or USD billing"],
      faqs: [
        { q: "Do you file UAE VAT returns?", a: "We prepare and review the records. Where a licensed agent must file, we coordinate with your adviser." },
        { q: "Can you work with our accountant?", a: "Yes. We can take the books or work alongside your team." },
        { q: "Which software do you support?", a: "Zoho Books, QuickBooks, Xero, Tally and spreadsheets." },
      ],
      related: ["bookkeeping-services", "virtual-cfo-services"],
    },
    {
      slug: "bookkeeping-india",
      kind: "market",
      linkLabel: "Bookkeeping in India",
      title: "Bookkeeping & GST Compliance in India | Pinaka Books",
      description:
        "GST-ready bookkeeping, TDS support and monthly MIS for Indian startups and SMEs. INR plans from ₹7,999/mo.",
      eyebrow: "India",
      h1: "GST-ready books for Indian businesses.",
      intro:
        "Monthly bookkeeping, GST and TDS records and a clean P&L, with a CA review where it matters.",
      points: [
        { icon: "receipt", title: "GST and TDS", text: "Records prepared for filing and review." },
        { icon: "file", title: "Monthly close", text: "Books closed on a calendar, not at deadline." },
        { icon: "bar-chart", title: "MIS", text: "A short monthly pack with the numbers that matter." },
      ],
      steps: [
        { title: "Clean up", text: "Backlog and reconciliation fixed." },
        { title: "Close", text: "A fixed monthly close." },
        { title: "Report", text: "P&L, tax records and MIS." },
      ],
      why: ["INR plans from ₹7,999", "CA review", "NDA and named access"],
      faqs: [
        { q: "Do you file GST returns?", a: "We prepare and check the records; filing is coordinated with your CA or ours." },
        { q: "Do you handle TDS?", a: "Yes. TDS records and reconciliations are part of the monthly close." },
        { q: "Can you fix our backlog?", a: "Yes. We start with a clean-up and then move to the monthly close." },
      ],
      related: ["bookkeeping-services", "virtual-cfo-services"],
    },
  ],
  labs: [
    {
      slug: "ai-consulting-usa",
      kind: "market",
      linkLabel: "AI consulting in the US",
      title: "AI Consulting for US Companies | Pinaka Labs",
      description:
        "US AI programmes: data, RAG, evaluation and production rollout with overlap hours. Fixed-price assessment, then sprints.",
      eyebrow: "United States",
      h1: "AI programmes built for US teams.",
      intro:
        "A fixed-price assessment, production sprints and overlap hours that match your working day.",
      points: [
        { icon: "bot", title: "Production first", text: "Data, evaluation and guardrails before scale." },
        { icon: "clock", title: "US overlap", text: "Calls and reviews in your time zone." },
        { icon: "shield", title: "Your cloud", text: "Data stays in your account and region." },
      ],
      steps: [
        { title: "Assess", text: "Two-week fixed-price review." },
        { title: "Build", text: "Two-week sprints with live demos." },
        { title: "Run", text: "Monitoring and handover." },
      ],
      why: ["USD or INR billing", "Fixed-price first step", "Code and docs you own"],
      faqs: [
        { q: "Do you overlap US hours?", a: "Yes. Overlap hours are agreed before the engagement starts." },
        { q: "Can the work run in our cloud?", a: "Yes. We deploy into your AWS, Azure or GCP account." },
        { q: "Do you support US security reviews?", a: "Yes. We provide architecture, data-flow and access documentation." },
      ],
      related: ["ai-consulting", "ai-pod"],
    },
    {
      slug: "ai-consulting-uae",
      kind: "market",
      linkLabel: "AI and ERP in the UAE",
      title: "AI & ERP Consulting in the UAE | Pinaka Labs",
      description:
        "AI and ERP programmes for UAE teams, with Arabic and English delivery, data residency and local ERP fit checks.",
      eyebrow: "United Arab Emirates",
      h1: "AI and ERP for UAE teams.",
      intro:
        "Local fit checks, data residency and Arabic/English delivery for AI and ERP programmes.",
      points: [
        { icon: "globe", title: "Arabic and English", text: "Delivery and documentation in both languages." },
        { icon: "shield", title: "Data residency", text: "Deploy in your region and cloud account." },
        { icon: "search-check", title: "ERP fit", text: "Open-source or enterprise, compared locally." },
      ],
      steps: [
        { title: "Fit check", text: "AI and ERP options for your process." },
        { title: "Build", text: "Phased delivery with local overlap." },
        { title: "Run", text: "Support and handover." },
      ],
      why: ["GCC overlap hours", "Arabic and English delivery", "No vendor lock-in"],
      faqs: [
        { q: "Can data stay in the UAE?", a: "Yes. We deploy into your cloud region and account." },
        { q: "Do you support Arabic?", a: "Yes. Delivery, documentation and user training can be in Arabic and English." },
        { q: "Do you implement ERP locally?", a: "Yes. Fit check, rollout, migration and integrations for UAE operations." },
      ],
      related: ["ai-consulting", "erp-implementation"],
    },
    {
      slug: "ai-consulting-india",
      kind: "market",
      linkLabel: "AI and ERP in India",
      title: "AI & ERP Consulting in India | Pinaka Labs",
      description:
        "AI infrastructure, ERP implementation and product consulting for Indian teams, with GST-ready ERP and fixed-price starts.",
      eyebrow: "India",
      h1: "AI and ERP for Indian teams.",
      intro:
        "GST-ready ERP, AI infrastructure and product consulting, with a fixed-price first step and teams in your time zone.",
      points: [
        { icon: "receipt", title: "GST-ready ERP", text: "Billing, stock and compliance across outlets." },
        { icon: "server-cog", title: "AI infrastructure", text: "Data, RAG and evaluation in your cloud." },
        { icon: "rocket", title: "Launchpad", text: "AI pods that grow into a nano GCC or GCC." },
      ],
      steps: [
        { title: "Assess", text: "Systems, data and use cases." },
        { title: "Build", text: "Two-week sprints with demos." },
        { title: "Run", text: "Support or handover." },
      ],
      why: ["Fixed-price first step", "GST-ready ERP", "Launchpad pods in India"],
      faqs: [
        { q: "Do you implement GST-ready ERP?", a: "Yes. Billing, stock, purchase and compliance for multi-outlet businesses." },
        { q: "Can you build AI in our cloud?", a: "Yes. We deploy into your AWS, Azure or GCP account." },
        { q: "How does Launchpad work?", a: "Start with an AI pod, scale into a nano GCC, then your own GCC." },
      ],
      related: ["ai-consulting", "erp-implementation"],
    },
  ],
};


export const servicesFor = (site: SiteKey): ServicePageContent[] =>
  site === "group" ? [] : SERVICES[site];

export const marketsFor = (site: SiteKey): ServicePageContent[] =>
  site === "group" ? [] : MARKETS[site];

export const findLanding = (site: SiteKey, slug: string): ServicePageContent | undefined =>
  [...servicesFor(site), ...marketsFor(site)].find((s) => s.slug === slug);

export const findService = (site: SiteKey, slug: string): ServicePageContent | undefined =>
  servicesFor(site).find((s) => s.slug === slug);
