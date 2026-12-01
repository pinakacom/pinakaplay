import type { SiteKey } from "@/lib/sites";
import type { SiteExtras } from "./types";

/** Images, objects and supporting graphics for each site. */
export const EXTRAS: Record<SiteKey, SiteExtras> = {
  group: {
    heroImage: "teamStanding",
    heroChips: [
      { icon: "shopping-bag", label: "Order paid · UPI", sub: "Pinaka Shop" },
      { icon: "check", label: "Books closed · Day 5", sub: "Pinaka Books" },
      { icon: "rocket", label: "AI pod live", sub: "Launchpad" },
    ],
    showcase: {
      eyebrow: "The Pinaka Play family",
      title: "Five ways to start. One partner behind all of them.",
      intro: "Each business stands on its own. Together they share data, people and a single point of contact.",
      items: [
        { site: "labs", img: "devTeam", icon: "cpu", title: "Pinaka Labs", text: "AI infrastructure, AI agents, ERP and product engineering — built to run.", path: "/" },
        { site: "labs", img: "leader", icon: "rocket", title: "Launchpad", text: "Your AI team and Global Capability Centre in India: pod → team → GCC.", path: "/launchpad" },
        { site: "shop", img: "shopkeeper", icon: "shopping-bag", title: "Pinaka Shop", text: "Commerce for D2C, retail and F&B — online, in-store and at the counter.", path: "/" },
        { site: "studio", img: "creator", icon: "sparkles", title: "Pinaka Studio", text: "AI-native content and performance marketing.", path: "/" },
        { site: "books", img: "financeDocs", icon: "calculator", title: "Pinaka Books", text: "Bookkeeping, F&A, FP&A and a virtual CFO.", path: "/" },
      ],
    },
    flow: {
      eyebrow: "How it connects",
      title: "Every sale flows through your whole business.",
      intro: "One order touches four teams. With Pinaka Play they share the same data — automatically.",
      nodes: [
        { icon: "shopping-bag", label: "A customer buys", sub: "Online, in-store or at the table — Pinaka Shop records it once." },
        { icon: "receipt", label: "Books update", sub: "Sales, payments and GST land in Pinaka Books the same day." },
        { icon: "trending-up", label: "Marketing learns", sub: "Pinaka Studio sees real revenue, not platform estimates." },
        { icon: "cpu", label: "AI acts", sub: "Pinaka Labs' agents forecast, reorder and flag what needs you." },
      ],
    },
    industries: {
      eyebrow: "Industries",
      title: "Built for the businesses we know best.",
      intro: "The same industries Pinaka Intelligence serves — with tools and teams set up for each.",
      items: [
        { img: "packing", title: "D2C & e-commerce", text: "Own your store, your customers and your margins.", path: "shop:/solutions/d2c" },
        { img: "grocery", title: "Retail & FMCG", text: "Stores, distributors and stock on one system.", path: "shop:/solutions/retail" },
        { img: "kitchen", title: "Food & beverage", text: "From table to kitchen to books.", path: "shop:/solutions/food-and-beverage" },
        { img: "factory", title: "Manufacturing", text: "ERP, planning and AI on the factory floor.", path: "labs:/erp" },
        { img: "mobilePay", title: "Fintech", text: "Data, intelligence and AI agents with governance built in.", path: "labs:/ai-infrastructure" },
        { img: "officeFloor", title: "Global companies", text: "AI teams and GCCs in India with Launchpad.", path: "labs:/launchpad" },
      ],
    },
    spotlights: [
      { eyebrow: "Launchpad", title: "Your AI team in India — from a pod to a GCC.", text: "Start with 3–5 engineers, prove the use cases, then grow into your own Global Capability Centre. We build, run and transfer.", points: ["AI pod in weeks, not months", "Hiring, infrastructure, payroll and compliance handled", "Build-Operate-Transfer with no lock-in"], img: "leader", chip: { icon: "users", label: "AI pod · 4 people", sub: "Use cases in production" }, cta: { label: "Explore Launchpad", path: "labs:/launchpad" } },
      { eyebrow: "Founding clients", title: "Be one of our first clients — and get our best people.", text: "We're taking a limited number of founding clients in each business, with launch pricing and direct founder access.", points: ["Launch pricing locked for 12 months", "A fixed-scope pilot before any bigger commitment", "A founder on your account"], img: "teamMeeting", chip: { icon: "handshake", label: "Founding client", sub: "Limited slots" }, cta: { label: "See the offer", path: "/founding-clients" } },
      { eyebrow: "AI-native, human-accountable", title: "AI does the heavy lifting. People sign off.", text: "Every business uses AI to move faster — and a named person is accountable for every output.", points: ["AI agents with governed actions", "Human review on every deliverable", "Your data stays yours"], img: "teamDesk", chip: { icon: "shield", label: "Approved by your lead", sub: "Every AI action reviewed" }, cta: { label: "About Pinaka Play", path: "/about" } },
    ],
    pageImages: ["teamMeeting", "leader", "teamDesk", "officeFloor", "laptopWork", "teamStanding"],
  },
  labs: {
    heroImage: "devTeam",
    heroChips: [
      { icon: "server", label: "Model deployed", sub: "Your cloud · eval passed" },
      { icon: "workflow", label: "ERP sync on", sub: "Orders → stock → books" },
      { icon: "rocket", label: "AI pod live", sub: "Launchpad" },
    ],
    flow: {
      eyebrow: "How we deliver",
      title: "From first call to running in production.",
      intro: "The same four steps for AI, ERP and products — with a demo at every one.",
      nodes: [
        { icon: "search", label: "Discover", sub: "Map systems, data and the few changes that matter." },
        { icon: "layers", label: "Architect", sub: "Design for production: data, security, cost." },
        { icon: "code", label: "Build", sub: "Two-week sprints with live demos." },
        { icon: "server", label: "Run", sub: "Monitor and improve — or hand over to your team." },
      ],
    },
    industries: {
      eyebrow: "Where we work",
      title: "Systems for real operations.",
      intro: "AI-native ERP, data and intelligence, and autonomous agents for the industries we know.",
      items: [
        { img: "factoryFloor", title: "Manufacturing", text: "Planning, quality and production on one ERP.", path: "/erp" },
        { img: "warehouse", title: "Distribution & FMCG", text: "Stock, pricing and routes in real time.", path: "/erp" },
        { img: "packing", title: "D2C & e-commerce", text: "Order, stock and customer data that agree.", path: "/ai-infrastructure" },
        { img: "mobilePay", title: "Fintech", text: "Governed AI agents and data platforms.", path: "/ai-infrastructure" },
        { img: "kitchen", title: "Food & beverage", text: "Central kitchens, outlets and recipe costing.", path: "/erp" },
        { img: "officeFloor", title: "Global companies", text: "AI teams and GCCs in India.", path: "/launchpad" },
      ],
    },
    spotlights: [
      { eyebrow: "AI agents", title: "Agents that act — with guardrails.", text: "Autonomous AI agents that reason over your data and take governed actions across your systems, with a person approving what matters.", points: ["Connected to ERP, store and finance data", "Approval rules for every action", "Full audit trail"], img: "code", chip: { icon: "sparkles", label: "Agent suggested reorder", sub: "Waiting for approval" }, cta: { label: "AI infrastructure", path: "/ai-infrastructure" } },
      { eyebrow: "ERP", title: "An ERP your team actually uses.", text: "Phased rollouts on Odoo, NetSuite, SAP Business One, Zoho or Dynamics — connected to everything else.", points: ["Fit check before you buy licences", "Training and adoption tracking", "Integrations with store, POS and books"], img: "factoryFloor", chip: { icon: "boxes", label: "Purchase approved", sub: "In-ERP workflow" }, cta: { label: "ERP services", path: "/erp" } },
      { eyebrow: "Infrastructure", title: "Secure, observable, affordable.", text: "Cloud and GPU setup in your own account with evaluation, monitoring and cost controls from day one.", points: ["Data stays in your cloud", "Automated evaluation before launch", "Weekly cost and quality reports"], img: "servers", chip: { icon: "gauge", label: "Eval score 94%", sub: "Sample" }, cta: { label: "Book an assessment", path: "/contact" } },
    ],
    pageImages: ["servers", "code", "devTeam", "officeFloor", "leader", "teamDesk", "serverAisle"],
  },
  shop: {
    heroImage: "shopkeeper",
    heroChips: [
      { icon: "credit-card", label: "₹1,598 paid · UPI", sub: "Website order" },
      { icon: "boxes", label: "Stock synced", sub: "3 locations" },
      { icon: "utensils", label: "KOT sent", sub: "Table 6" },
    ],
    flow: {
      eyebrow: "One order, every channel",
      title: "Sell anywhere. Count once.",
      intro: "Every sale updates the same stock, customer and report — instantly.",
      nodes: [
        { icon: "phone", label: "Customer orders", sub: "Website, WhatsApp, store or table QR." },
        { icon: "credit-card", label: "Payment captured", sub: "UPI, card, wallet or COD." },
        { icon: "boxes", label: "Stock updates", sub: "Every location, in real time." },
        { icon: "truck", label: "Order fulfilled", sub: "Shipped, picked up or served." },
      ],
    },
    industries: {
      eyebrow: "Who it's for",
      title: "Built for every kind of store.",
      intro: "D2C brands, retail stores and food businesses run on the same platform.",
      items: [
        { img: "packing", title: "D2C brands", text: "Your own store, checkout and customer list.", path: "/solutions/d2c" },
        { img: "grocery", title: "Retail & FMCG", text: "Multi-store stock and fast GST billing.", path: "/solutions/retail" },
        { img: "cafeCounter", title: "Cafés", text: "Counter billing, loyalty and QR ordering.", path: "/solutions/food-and-beverage" },
        { img: "kitchen", title: "Restaurants & cloud kitchens", text: "KOT, kitchen display and aggregator orders.", path: "/solutions/food-and-beverage" },
        { img: "market", title: "Local stores", text: "Simple billing and WhatsApp ordering.", path: "/solutions/retail" },
        { img: "warehouse", title: "Brands with warehouses", text: "Stock across warehouses and marketplaces.", path: "/features" },
      ],
    },
    spotlights: [
      { eyebrow: "Point of sale", title: "Billing that keeps up — even offline.", text: "Fast GST billing, barcode, returns and staff roles. When the internet drops, billing keeps going.", points: ["Offline mode with automatic sync", "Store-wise stock and transfers", "Loyalty at the counter"], img: "checkout", chip: { icon: "receipt", label: "Bill #2041 · ₹2,190", sub: "Synced to website stock" }, cta: { label: "For retail", path: "/solutions/retail" } },
      { eyebrow: "Food & beverage", title: "From table to kitchen on one system.", text: "QR ordering, KOT and kitchen display, recipes and stock — with aggregator orders in the same queue.", points: ["Direct ordering without commission", "Ingredient-level stock", "Outlet-wise reports"], img: "kitchen", chip: { icon: "utensils", label: "KOT → Grill station", sub: "2 × Paneer tikka" }, cta: { label: "For F&B", path: "/solutions/food-and-beverage" } },
      { eyebrow: "Payments", title: "Get paid every way your customers pay.", text: "UPI, cards, wallets and COD — reconciled daily and sent straight to your books.", points: ["UPI-first checkout", "COD verification", "Daily settlement reports"], img: "mobilePay", chip: { icon: "credit-card", label: "Settlement matched", sub: "Today · 142 payments" }, cta: { label: "See features", path: "/features" } },
    ],
    pageImages: ["grocery", "cafeCounter", "packing", "kitchen", "checkout", "mobilePay", "warehouse", "market"],
  },
  studio: {
    heroImage: "ringLight",
    heroChips: [
      { icon: "image", label: "20 new variants", sub: "Ready for review" },
      { icon: "trending-up", label: "Winner found", sub: "UGC hook · test 3" },
      { icon: "wallet", label: "Budget moved", sub: "To best ad set" },
    ],
    flow: {
      eyebrow: "The weekly loop",
      title: "Create, launch, measure, scale — every week.",
      intro: "Small, steady moves instead of monthly panics.",
      nodes: [
        { icon: "sparkles", label: "Create", sub: "AI-produced variants, human-reviewed." },
        { icon: "megaphone", label: "Launch", sub: "Structured tests with stop rules." },
        { icon: "bar-chart", label: "Measure", sub: "Against real store revenue." },
        { icon: "trending-up", label: "Scale", sub: "Budget to winners; losers retired." },
      ],
    },
    industries: {
      eyebrow: "Who we market for",
      title: "Brands that sell to people.",
      intro: "D2C, retail and food brands that need more creative and better returns.",
      items: [
        { img: "packing", title: "D2C brands", text: "Creative volume and paid social that scales." },
        { img: "cafeCounter", title: "Cafés & restaurants", text: "Local reels, offers and direct ordering." },
        { img: "grocery", title: "Retail & FMCG", text: "Catalogue images and marketplace ads." },
        { img: "cameraShoot", title: "Product launches", text: "AI product shoots and launch campaigns." },
        { img: "creator", title: "Creator-led brands", text: "UGC-style ads and creator content." },
        { img: "market", title: "Regional brands", text: "Ads in English and Indian languages." },
      ],
    },
    spotlights: [
      { eyebrow: "AI content", title: "More creatives, on brand, every week.", text: "Statics, reels, UGC-style ads and product shoots — produced with AI and reviewed by people.", points: ["Brand kit first", "Human review on every creative", "You own every file"], img: "cameraShoot", chip: { icon: "image", label: "Batch #12 delivered", sub: "20 variants · 4 hooks" }, cta: { label: "AI content", path: "/ai-content" } },
      { eyebrow: "Performance", title: "Budget follows what actually sells.", text: "We check platform results against your store's real revenue before moving a rupee.", points: ["Meta, Google and marketplaces", "Server-side tracking", "Weekly report with next actions"], img: "laptopWork", chip: { icon: "bar-chart", label: "ROAS checked vs store", sub: "Weekly report" }, cta: { label: "Performance", path: "/performance" } },
      { eyebrow: "Free samples", title: "See your creatives before you sign.", text: "Send one product. We'll send back 3–5 creatives, free.", points: ["No commitment", "Ready in days", "Yours to keep"], img: "creator", chip: { icon: "sparkles", label: "3 free creatives", sub: "For your product" }, cta: { label: "Get free samples", path: "/audit" } },
    ],
    pageImages: ["creator", "cameraShoot", "ringLight", "laptopWork", "teamDesk", "packing"],
  },
  books: {
    heroImage: "financeDocs",
    heroChips: [
      { icon: "check", label: "Books closed · Day 5", sub: "November" },
      { icon: "shield", label: "GSTR-1 ready", sub: "Matched to books" },
      { icon: "file-bar-chart", label: "MIS delivered", sub: "Day 7" },
    ],
    flow: {
      eyebrow: "The monthly calendar",
      title: "Numbers on time, every month.",
      intro: "A fixed rhythm so nothing is a surprise.",
      nodes: [
        { icon: "receipt", label: "Record", sub: "Bank feeds and documents in by day 2." },
        { icon: "check", label: "Close", sub: "Reconciled and closed by day 5." },
        { icon: "file-bar-chart", label: "Report", sub: "MIS pack by day 7." },
        { icon: "compass", label: "Advise", sub: "A review call on what to do next." },
      ],
    },
    industries: {
      eyebrow: "Industries",
      title: "Finance that speaks your industry's language.",
      intro: "The reconciliations and reports each kind of business actually needs.",
      items: [
        { img: "packing", title: "D2C", text: "Marketplace and gateway reconciliation.", path: "/industries" },
        { img: "grocery", title: "Retail", text: "Store-wise P&L and stock valuation.", path: "/industries" },
        { img: "kitchen", title: "Food & beverage", text: "Outlet-wise P&L and food cost.", path: "/industries" },
        { img: "teamMeeting", title: "Startups", text: "Investor-ready books and runway.", path: "/industries" },
        { img: "officeFloor", title: "GCCs & subsidiaries", text: "Statutory compliance and payroll.", path: "/industries" },
        { img: "factory", title: "Manufacturing", text: "Costing, inventory and working capital.", path: "/industries" },
      ],
    },
    spotlights: [
      { eyebrow: "Bookkeeping", title: "Books closed by a fixed date.", text: "Every transaction recorded and every account reconciled — in Tally, Zoho Books, QuickBooks or Xero.", points: ["Bank and gateway reconciliation", "Payables and receivables", "P&L, balance sheet and cash flow"], img: "calculator", chip: { icon: "check", label: "142 entries reconciled", sub: "Today" }, cta: { label: "Bookkeeping", path: "/bookkeeping" } },
      { eyebrow: "FP&A", title: "Know which product, store or outlet makes money.", text: "Budgets, forecasts and unit economics that turn numbers into decisions.", points: ["Monthly MIS pack", "Contribution by channel or outlet", "Investor reporting"], img: "financeDocs", chip: { icon: "line-chart", label: "Outlet 3 below target", sub: "Rent is 22% of sales" }, cta: { label: "FP&A", path: "/fpa" } },
      { eyebrow: "Virtual CFO", title: "CFO judgement before you need a full-time CFO.", text: "Strategy, cash, fundraising and board decks — a few days a month.", points: ["13-week cash forecast", "Fundraising readiness", "Board reporting"], img: "teamMeeting", chip: { icon: "wallet", label: "Runway: 14 months", sub: "Sample" }, cta: { label: "Virtual CFO", path: "/virtual-cfo" } },
    ],
    pageImages: ["calculator", "financeDocs", "laptopWork", "teamMeeting", "teamDesk"],
  },
};
