import type { PageContent, SiteContent } from "./types";
import { F, TRUST } from "./shared";

const BIZ = { name: "business_type", label: "Business type", type: "select" as const, options: ["D2C brand", "Retail store / chain", "Restaurant / café", "Cloud kitchen", "Other"], required: true };

const solution = (slug: string, title: string, a: string, b: string, intro: string, pains: string[], features: { icon: string; title: string; text: string }[], cta: { label: string; path: string }): PageContent => ({
  slug,
  meta: { title: `${title} — Pinaka Shop`, description: intro },
  hero: { eyebrow: title, titleA: a, titleB: b, intro, primary: cta, secondary: { label: "See all features", path: "/features" } },
  blocks: [
    { type: "checklist", title: "Sound familiar?", items: pains, aside: { title: "One platform fixes the gaps", text: "One catalogue, one stock count and one customer list across every channel." } },
    { type: "features", title: "Features that matter for you", cols: 3, items: features },
    { type: "callout", title: "See a demo store for your business", text: "See the platform set up for a business like yours.", cta: { label: "Book a demo", path: "/demo" } },
  ],
  cta: { title: "Become a founding merchant.", sub: "Launch pricing locked for 12 months, free setup and migration." },
});

export const shop: SiteContent = {
  home: {
    meta: { title: "Ecommerce Platform with POS & Inventory | Pinaka Shop", description: "Launch a D2C store with POS, inventory, payments and AI operations. For retail, F&B and online brands in India, the US and the Middle East. From ₹1,799/mo." },
    hero: {
      eyebrow: "Pinaka Shop",
      titleA: "Sell online, in-store and at the counter —",
      titleB: "from one platform.",
      intro: "Storefront, POS, inventory, payments and F&B tools that share one catalogue, one stock count and one customer list. Built for Indian D2C brands, retailers and restaurants.",
      card: { kind: "orders", title: "Today's orders", rows: [
        { channel: "Website", item: "Cold-brew kit × 2", amount: "₹1,598", status: "Paid · UPI" },
        { channel: "Store", item: "Linen shirt, M", amount: "₹2,190", status: "Billed" },
        { channel: "Table 6", item: "2 × Masala dosa, 1 × filter coffee", amount: "₹540", status: "KOT sent" },
        { channel: "Swiggy", item: "Paneer bowl × 3", amount: "₹897", status: "Accepted" },
      ] },
      secondary: { label: "Apply for early access", path: "/early-access" },
    },
    marquee: { label: "Connects with the tools you already use", items: ["UPI", "Razorpay", "PhonePe", "Shiprocket", "Delhivery", "Swiggy", "Zomato", "Amazon", "Flipkart", "WhatsApp", "Tally", "Zoho Books"] },
    problem: {
      eyebrow: "For D2C founders, retailers and restaurant owners",
      title: "Stop running three systems for one business.",
      intro: "A website platform, a POS and an aggregator tablet — each with its own stock, customers and reports.",
      steps: [
        { title: "Marketplaces take your margin.", text: "Commissions and fees grow while you own less of the customer relationship.", visual: { kind: "chart-down", label: "Margin per order on marketplaces" } },
        { title: "Your stock never matches.", text: "Website, store and warehouse each show a different number.", visual: { kind: "compare", title: "Stock: Linen shirt, M", rows: [{ label: "Website", value: "14", tone: "up" }, { label: "Store POS", value: "9", tone: "watch" }, { label: "Warehouse", value: "11", tone: "down" }] } },
        { title: "Your customers are strangers.", text: "Online buyers, walk-ins and diners live in separate lists, so loyalty is guesswork.", visual: { kind: "list", title: "Customer data today", rows: ["Website: emails only", "Store: phone numbers in a notebook", "Aggregators: no data at all"] } },
        { title: "Reports arrive too late.", text: "By the time sales are reconciled, the week's decisions are made.", visual: { kind: "chat", lines: ["What sold best last weekend?", "Need to merge three exports.", "By when?", "Tuesday, maybe."] } },
      ],
    },
    pillars: {
      titleA: "With Pinaka Shop, every channel",
      highlight: "runs on the same stock and customers.",
      intro: "One platform for the website, the store counter and the kitchen.",
      items: [
        { icon: "store", title: "Sell", text: "Website, POS, QR table ordering and WhatsApp — one catalogue.", path: "/features" },
        { icon: "boxes", title: "Manage", text: "Inventory across locations, orders and fulfilment in one place.", path: "/features" },
        { icon: "credit-card", title: "Get paid", text: "UPI, cards, wallets and COD with daily reconciliation.", path: "/features" },
        { icon: "heart", title: "Grow", text: "Customer profiles, loyalty and offers across every channel.", path: "/features" },
      ],
    },
    tabs: {
      eyebrow: "Built for three kinds of business",
      title: "Set up for how you sell.",
      intro: "The same platform, configured for D2C, retail or food and beverage.",
      items: [
        { label: "Storefront", icon: "layout", title: "A fast store you own.", text: "Themes, fast checkout, COD controls, subscriptions and WhatsApp commerce — no marketplace commission.", link: { label: "For D2C brands", path: "/solutions/d2c" }, rec: { title: "Reduce COD returns", badge: "Suggestion", current: { label: "COD on all orders", value: "On" }, proposed: { label: "Proposed", value: "Verify first-time COD" }, reason: "A one-tap WhatsApp confirmation for first-time COD buyers cuts fake orders." } },
        { label: "POS", icon: "store", title: "Billing that keeps up.", text: "GST billing, offline mode, staff roles and store-wise stock, synced with your website.", link: { label: "For retail", path: "/solutions/retail" }, rec: { title: "Transfer slow stock", badge: "Suggestion", current: { label: "Store A stock (28 days)", value: "36 units" }, proposed: { label: "Move to Store B", value: "20 units" }, reason: "Store B sold out of this size twice this month." } },
        { label: "F&B", icon: "utensils", title: "From table to kitchen.", text: "QR ordering, KOT and kitchen display, recipes and stock, and aggregator orders in one queue.", link: { label: "For food & beverage", path: "/solutions/food-and-beverage" }, rec: { title: "Push direct ordering", badge: "Suggestion", current: { label: "Orders via aggregators", value: "70%" }, proposed: { label: "Target in 90 days", value: "50%" }, reason: "A 10% direct-order offer costs less than the aggregator commission." } },
        { label: "Loyalty", icon: "heart", title: "Know every customer.", text: "One profile across online, store and table — with points, offers and win-back messages.", link: { label: "See all features", path: "/features" }, rec: { title: "Win back lapsed regulars", badge: "Suggestion", current: { label: "Regulars inactive 30+ days", value: "Not tracked" }, proposed: { label: "Proposed", value: "Auto WhatsApp offer" }, reason: "A personal offer on day 30 brings back customers before they forget you." } },
      ],
    },
    diagram: {
      titleA: "Three channels, three stock counts, three customer lists.",
      titleB: "Pinaka Shop makes it one.",
      intro: "Every sale — online, in-store or from an aggregator — updates the same inventory, customer profile and report in real time.",
      center: "One inventory",
      inputs: ["Online", "Store", "Aggregators"],
      cards: [
        { icon: "zap", title: "Real-time stock", text: "Sell the last unit anywhere without overselling.", path: "/features" },
        { icon: "users", title: "One customer view", text: "Every purchase, every channel, one profile.", path: "/features" },
        { icon: "receipt", title: "Clean books", text: "Daily sales flow straight into Pinaka Books or Tally.", path: "/integrations" },
        { icon: "bar-chart", title: "Reports that agree", text: "One number for sales, margin and stock.", path: "/features" },
      ],
      primary: { label: "Book a demo", path: "/demo" },
      secondary: { label: "See integrations", path: "/integrations" },
    },
    steps: {
      titleA: "Go live without",
      highlight: "starting from scratch.",
      intro: "Founding merchants get setup and migration done for them.",
      items: [
        { title: "Add your products.", text: "We import your catalogue from spreadsheets, your old store or your POS." },
        { title: "Set up your channels.", text: "Website, stores, tables and aggregators — configured with you." },
        { title: "Turn on payments.", text: "UPI, cards and COD with daily reconciliation." },
        { title: "Start selling.", text: "Training for your team and a direct line to us in the first month." },
      ],
    },
    proof: {
      eyebrow: "Try it yourself",
      title: "See it running before you switch.",
      intro: "Guided demos on stores set up for each kind of business. Every demo uses sample data.",
      items: [
        { tag: "Guided demo", title: "A D2C coffee brand", text: "Storefront, checkout, subscriptions and COD controls.", path: "/solutions/d2c" },
        { tag: "Guided demo", title: "A two-store apparel retailer", text: "POS, store-wise stock and transfers.", path: "/solutions/retail" },
        { tag: "Guided demo", title: "A South Indian café", text: "QR table ordering, KOT and kitchen display.", path: "/solutions/food-and-beverage" },
      ],
      link: { label: "Book a guided demo", path: "/demo" },
    },
    faq: [
      { q: "Can I move from my current platform?", a: "Yes. Founding merchants get free migration of products, customers and order history." },
      { q: "Does it work offline?", a: "The POS keeps billing when the internet drops and syncs when it's back." },
      { q: "Which payment methods are supported?", a: "UPI, cards, wallets, net banking and cash on delivery, through leading Indian payment gateways." },
      { q: "Is there a contract?", a: "Monthly plans with no long lock-in. Founding-merchant pricing is locked for 12 months." },
    ],
    trust: [
      { icon: "lock", title: "Your customers, your data", text: "Customer and order data belongs to you and can be exported any time." },
      { icon: "shield", title: "Secure payments", text: "Payments are processed by regulated payment gateways; we never store card details." },
      { icon: "clock", title: "Works when the internet doesn't", text: "Offline billing at the counter, synced automatically when you're back online." },
    ],
    cta: { title: "Sell everywhere from one platform.", sub: "Become a founding merchant: launch pricing locked for 12 months, free setup and migration." },
  },
  pages: [
    {
      slug: "features",
      meta: { title: "Features — Pinaka Shop", description: "Storefront, POS, inventory, orders, payments, loyalty, F&B tools, analytics and AI." },
      hero: { eyebrow: "Features", titleA: "Everything you need to sell,", titleB: "in one platform.", intro: "Every module shares one catalogue, one stock count and one customer list.", primary: { label: "Book a demo", path: "/demo" }, secondary: { label: "See pricing", path: "/pricing" } },
      blocks: [
        { type: "features", title: "Modules", cols: 3, items: [
          { icon: "layout", title: "Online storefront", text: "Fast themes, fast checkout, SEO, subscriptions and WhatsApp ordering." },
          { icon: "store", title: "POS", text: "GST billing, offline mode, barcode, staff roles and cash management." },
          { icon: "boxes", title: "Inventory", text: "Multi-location stock, transfers, low-stock alerts and purchase orders." },
          { icon: "truck", title: "Orders and fulfilment", text: "One order queue, shipping labels, tracking and returns." },
          { icon: "credit-card", title: "Payments", text: "UPI, cards, wallets and COD, reconciled daily." },
          { icon: "heart", title: "Customers and loyalty", text: "Unified profiles, points, offers and win-back messages." },
          { icon: "utensils", title: "F&B tools", text: "Menus, modifiers, QR table ordering, KOT and kitchen display." },
          { icon: "bar-chart", title: "Analytics", text: "Sales, margin, stock and customer reports that agree." },
          { icon: "sparkles", title: "AI tools", text: "Product descriptions, demand forecasts and reorder suggestions." },
        ] },
        { type: "callout", title: "Not sure which modules you need?", text: "A 30-minute demo, set up for your type of business.", cta: { label: "Book a demo", path: "/demo" } },
      ],
    },
    {
      slug: "solutions",
      meta: { title: "Solutions — Pinaka Shop", description: "Pinaka Shop for D2C brands, retail chains and food and beverage businesses." },
      hero: { eyebrow: "Solutions", titleA: "One platform,", titleB: "set up for how you sell.", intro: "Choose your business type to see the features that matter most." },
      blocks: [
        { type: "features", title: "Who it's for", cols: 3, items: [
          { icon: "shopping-bag", title: "D2C brands", text: "Own your store and your customers, beyond the marketplaces.", path: "/solutions/d2c" },
          { icon: "store", title: "Retail", text: "Stores and website on one stock count.", path: "/solutions/retail" },
          { icon: "utensils", title: "Food & beverage", text: "Restaurants, cafés and cloud kitchens, from table to kitchen.", path: "/solutions/food-and-beverage" },
        ] },
      ],
    },
    solution("solutions/d2c", "For D2C brands", "Own your store,", "own your customers.", "A fast storefront with checkout, COD controls, subscriptions and WhatsApp commerce — without marketplace commissions.",
      ["Marketplace commissions keep rising", "High customer acquisition cost with little repeat", "COD orders that never get delivered", "Customer data you don't own"],
      [{ icon: "layout", title: "Fast storefront", text: "Mobile-first themes built for speed and SEO." },
       { icon: "zap", title: "Fast checkout", text: "Fewer steps, saved addresses and UPI-first payments." },
       { icon: "shield", title: "COD and RTO controls", text: "Verify risky COD orders and block repeat offenders." },
       { icon: "calendar", title: "Subscriptions", text: "Repeat orders for consumables, billed automatically." },
       { icon: "message", title: "WhatsApp commerce", text: "Catalogue, cart recovery and order updates on WhatsApp." },
       { icon: "plug", title: "Marketplace sync", text: "Keep Amazon and Flipkart stock in line with your store." }],
      { label: "Apply for early access", path: "/early-access" }),
    solution("solutions/retail", "For retail", "Your stores and website", "on one stock count.", "POS, GST billing, multi-store inventory and loyalty — synced with your online store in real time.",
      ["Stock counts that never match", "Billing that stops when the internet drops", "No idea which store needs what", "Loyalty only in one channel"],
      [{ icon: "store", title: "POS and GST billing", text: "Fast billing, barcode, returns and exchanges." },
       { icon: "boxes", title: "Multi-store inventory", text: "Store-wise stock, transfers and reorder alerts." },
       { icon: "clock", title: "Offline mode", text: "Keep billing without internet; sync later." },
       { icon: "users", title: "Staff roles", text: "Permissions, shifts and sales by staff member." },
       { icon: "heart", title: "Loyalty", text: "Points and offers that work in-store and online." },
       { icon: "layout", title: "Omnichannel", text: "Buy online, pick up in store; return anywhere." }],
      { label: "Book a demo", path: "/demo" }),
    solution("solutions/food-and-beverage", "For food & beverage", "From table to kitchen,", "on one system.", "Direct online ordering, QR table ordering, KOT and kitchen display, recipes and stock — plus aggregator orders in one queue.",
      ["Aggregator commissions eat your margin", "Orders from five tablets", "Food cost nobody can explain", "Multi-outlet reports in spreadsheets"],
      [{ icon: "phone", title: "Own online ordering", text: "Your own ordering site with no commission." },
       { icon: "qr-code", title: "QR table ordering", text: "Guests order and pay from the table." },
       { icon: "file", title: "KOT and kitchen display", text: "Orders go straight to the right station." },
       { icon: "calculator", title: "Menu, recipe and stock", text: "Recipe costing and ingredient-level stock." },
       { icon: "plug", title: "Aggregator integration", text: "Swiggy and Zomato orders in the same queue." },
       { icon: "bar-chart", title: "Multi-outlet reports", text: "Outlet-wise sales, food cost and margin." }],
      { label: "Book a demo", path: "/demo" }),
    {
      slug: "pricing",
      meta: { title: "Pricing — Pinaka Shop", description: "Simple monthly plans for D2C, retail and F&B. Founding merchants get launch pricing locked for 12 months." },
      hero: { eyebrow: "Pricing", titleA: "Simple plans.", titleB: "Launch pricing for founding merchants.", intro: "Pick the plan for your size. Founding merchants lock their launch price for 12 months.", primary: { label: "Apply for early access", path: "/early-access" } },
      blocks: [
        { type: "pricing", title: "Plans", intro: "Monthly billing. No long lock-in.", note: "Launch prices are shared on a call with founding merchants. Taxes extra.", plans: [
          { name: "Starter", price: "Launch pricing", note: "For a single store or a new D2C brand", features: ["Online store or 1 POS", "Inventory for 1 location", "UPI, cards and COD", "Standard reports"], cta: { label: "Apply for early access", path: "/early-access" } },
          { name: "Growth", price: "Launch pricing", note: "For growing brands and multi-store retail", features: ["Online store + POS", "Up to 5 locations", "Loyalty and WhatsApp", "Marketplace sync", "Priority support"], cta: { label: "Apply for early access", path: "/early-access" }, featured: true },
          { name: "Scale", price: "Custom", note: "For chains and multi-brand businesses", features: ["Unlimited locations", "F&B kitchen suite", "API access", "Dedicated onboarding manager"], cta: { label: "Book a demo", path: "/demo" } },
        ], addons: [
          { name: "Extra POS terminals", text: "Add billing counters to any plan.", tag: "Add-on" },
          { name: "F&B suite", text: "QR ordering, KOT and kitchen display.", tag: "Included on Scale" },
          { name: "Free migration", text: "Products, customers and order history moved for you.", tag: "Founding merchants" },
        ] },
        { type: "table", title: "Compare plans", columns: ["Feature", "Starter", "Growth", "Scale"], rows: [
          ["Online storefront", "✓", "✓", "✓"], ["POS", "1 terminal", "Up to 5", "Unlimited"], ["Locations", "1", "Up to 5", "Unlimited"],
          ["Loyalty and WhatsApp", "—", "✓", "✓"], ["Marketplace sync", "—", "✓", "✓"], ["F&B kitchen suite", "Add-on", "Add-on", "✓"], ["API access", "—", "—", "✓"],
        ] },
        { type: "faq", items: [
          { q: "Is there a free trial?", a: "Founding merchants get a guided trial on a demo store set up for their business before going live." },
          { q: "Are there transaction fees?", a: "Payment gateway fees apply as charged by the gateway. We'll show you the full cost before you sign." },
          { q: "Can I change plans?", a: "Yes, up or down at the start of any month." },
        ] },
      ],
    },
    {
      slug: "integrations",
      meta: { title: "Integrations — Pinaka Shop", description: "Payments, shipping, marketplaces, accounting, marketing and ERP integrations for Pinaka Shop." },
      hero: { eyebrow: "Integrations", titleA: "Works with", titleB: "the tools you already use.", intro: "Connect payments, shipping, marketplaces, accounting and marketing. Integrations marked \"Coming soon\" are on the roadmap.", secondary: { label: "Ask about an integration", path: "/demo" } },
      blocks: [
        { type: "directory", title: "Integration directory", intro: "Integrations are being rolled out for launch. We confirm what is available for your setup on a demo.", groups: [
          { category: "Payments", items: [{ name: "UPI", status: "soon" }, { name: "Razorpay", status: "soon" }, { name: "PhonePe PG", status: "soon" }, { name: "Cash on delivery", status: "soon" }] },
          { category: "Shipping", items: [{ name: "Shiprocket", status: "soon" }, { name: "Delhivery", status: "soon" }, { name: "Self-delivery", status: "soon" }] },
          { category: "Marketplaces & aggregators", items: [{ name: "Swiggy", status: "soon" }, { name: "Zomato", status: "soon" }, { name: "Amazon", status: "soon" }, { name: "Flipkart", status: "soon" }] },
          { category: "Accounting", items: [{ name: "Pinaka Books", status: "soon", note: "managed" }, { name: "Tally", status: "soon" }, { name: "Zoho Books", status: "soon" }] },
          { category: "Marketing", items: [{ name: "WhatsApp Business", status: "soon" }, { name: "Meta pixel & catalogue", status: "soon" }, { name: "Google Merchant Center", status: "soon" }] },
          { category: "ERP", items: [{ name: "Odoo", status: "soon", note: "via Pinaka Labs" }, { name: "Custom ERP", status: "soon", note: "via API" }] },
        ] },
        { type: "related", title: "Connect the rest of your business", items: [
          { site: "books", title: "Sales straight into your books", text: "Daily sales and payments reconciled by Pinaka Books.", path: "/" },
          { site: "labs", title: "Connect your ERP", text: "Pinaka Labs builds custom integrations.", path: "/erp" },
          { site: "studio", title: "Marketing on real sales", text: "Pinaka Studio reads your store's actual revenue.", path: "/" },
        ] },
      ],
    },
    {
      slug: "early-access",
      meta: { title: "Early access — Pinaka Shop", description: "Become a founding merchant: launch pricing locked for 12 months, free setup and migration." },
      hero: { eyebrow: "Founding merchant programme", titleA: "Be one of our first merchants.", titleB: "Get launch pricing for 12 months.", intro: "We're onboarding a limited number of D2C brands, retailers and restaurants. Founding merchants get our full attention and a say in what we build next." },
      blocks: [
        { type: "features", title: "What founding merchants get", cols: 4, items: [
          { icon: "piggy-bank", title: "Launch price, locked", text: "Your launch price stays the same for 12 months." },
          { icon: "arrow-right-left", title: "Free setup and migration", text: "Products, customers and history moved for you." },
          { icon: "users", title: "Onboarding manager", text: "A named person until you're live and comfortable." },
          { icon: "compass", title: "Roadmap input", text: "Direct say in which features we build next." },
        ] },
        { type: "checklist", title: "What we ask in return", items: ["Honest feedback in a monthly call", "Patience with early rough edges — we fix fast", "Permission for a case study, only if you're happy"] },
        { type: "form", title: "Apply for early access", intro: "Tell us about your business. We reply within one working day.", subject: "Pinaka Shop early access", submit: "Apply", aside: ["Limited founding-merchant slots", "No commitment to apply", "Free migration for founding merchants"], fields: [F.name, F.email, F.company, F.phone, BIZ, { name: "locations", label: "Number of stores / outlets", type: "select", options: ["Online only", "1", "2–5", "6–20", "20+"] }, F.website, F.message] },
      ],
    },
    {
      slug: "demo",
      meta: { title: "Book a demo — Pinaka Shop", description: "See Pinaka Shop set up for your business in 30 minutes." },
      hero: { eyebrow: "Book a demo", titleA: "See it set up", titleB: "for your business.", intro: "A 30-minute walkthrough on a demo store configured for D2C, retail or F&B." },
      blocks: [
        { type: "form", title: "Book your 30-minute demo", intro: "Tell us a little about your business so we can set up the right demo.", subject: "Pinaka Shop demo request", submit: "Book a demo", aside: ["Your channels: website, store, tables, aggregators", "A live demo store for your business type", "Pricing and migration for your setup", "Your questions answered"], fields: [F.name, F.email, F.phone, F.company, BIZ, { name: "volume", label: "Monthly orders (approx.)", type: "select", options: ["Under 500", "500–5,000", "5,000–50,000", "50,000+"] }] },
        { type: "prose", title: "Security and data ownership", paragraphs: ["Your customer and order data belongs to you and can be exported at any time. Payments are processed by regulated payment gateways; we never store card details."] },
      ],
    },
  ],
};
