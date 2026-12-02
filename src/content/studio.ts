import type { SiteContent } from "./types";
import { F, TRUST } from "./shared";

export const studio: SiteContent = {
  home: {
    meta: { title: "AI Content & Performance Marketing Studio | Pinaka Studio", description: "AI-native creative and performance marketing for D2C, retail and F&B brands. More ad variants, better ROAS. Teams in India, the US and the Middle East." },
    hero: {
      eyebrow: "Pinaka Studio",
      titleA: "More creatives, better ROAS.",
      titleB: "AI-native marketing, managed weekly.",
      intro: "We produce ad creatives at AI speed with human review, then run and optimise your campaigns on Meta, Google and marketplaces — week after week.",
      card: { kind: "creatives", title: "This week's creative test", variants: [
        { name: "Hook: before / after", ctr: 2.4 },
        { name: "Hook: founder story", ctr: 1.6 },
        { name: "Hook: price drop", ctr: 1.9 },
        { name: "Hook: UGC review", ctr: 3.1 },
      ] },
      secondary: { label: "See concept work", path: "/samples" },
    },
    marquee: { label: "Channels and tools we work with", items: ["Meta Ads", "Google Ads", "YouTube", "Amazon Ads", "Flipkart Ads", "Quick-commerce ads", "Google Analytics 4", "Pinaka Shop", "Figma", "CapCut"] },
    problem: {
      eyebrow: "For D2C brands, marketing heads and founders",
      title: "Stop paying more for the same results.",
      intro: "Ad costs rise, creatives tire and reports disagree. Most brands react weeks too late.",
      steps: [
        { title: "Your ROAS drops.", text: "Results slide while the same ads keep running.", visual: { kind: "chart-down", label: "Return on ad spend" } },
        { title: "Your creatives are tired.", text: "The audience has seen your four ads too many times.", visual: { kind: "compare", title: "Creative frequency (7 days)", rows: [{ label: "Ad 1", value: "6.8×", tone: "down" }, { label: "Ad 2", value: "5.9×", tone: "down" }, { label: "Ad 3", value: "4.1×", tone: "watch" }] } },
        { title: "New creative takes weeks.", text: "Briefs, shoots and revisions mean tests start a month late.", visual: { kind: "chat", lines: ["Can we test five new hooks this week?", "Shoot is booked for the 24th.", "And edits?", "Another week after that."] } },
        { title: "Reports don't match the bank.", text: "Ad platforms claim more sales than your store actually made.", visual: { kind: "compare", title: "Last month's sales", rows: [{ label: "Meta reports", value: "₹9.2L", tone: "up" }, { label: "Google reports", value: "₹6.1L", tone: "up" }, { label: "Your store", value: "₹11.4L", tone: "watch" }] } },
      ],
    },
    pillars: {
      titleA: "With Pinaka Studio, creative and media",
      highlight: "run as one loop.",
      intro: "Every week: new creatives, fresh tests and budget moved to what actually sells.",
      items: [
        { icon: "sparkles", title: "Create", text: "AI-produced statics, reels and UGC-style ads, reviewed by people.", path: "/ai-content" },
        { icon: "megaphone", title: "Launch", text: "Structured tests across Meta, Google and marketplaces.", path: "/performance" },
        { icon: "bar-chart", title: "Measure", text: "Results checked against real store revenue, not platform claims.", path: "/performance" },
        { icon: "trending-up", title: "Scale", text: "Budget moved to winners; losers retired fast.", path: "/performance" },
      ],
    },
    tabs: {
      eyebrow: "What we do",
      title: "Creative volume and media discipline.",
      intro: "Use both, or start with one.",
      items: [
        { label: "AI Content", icon: "image", title: "Creatives at AI speed.", text: "Statics, reels, UGC-style AI ads, product shoots and copy — on brand, with human review.", link: { label: "AI content", path: "/ai-content" }, rec: { title: "Add five new hooks", badge: "This week", current: { label: "Live hooks", value: "2" }, proposed: { label: "Proposed", value: "7" }, reason: "The UGC review hook is winning. Test five variations of it before scaling." } },
        { label: "Performance", icon: "target", title: "Better ROAS, not just more spend.", text: "Account audit, tracking, testing, scaling and weekly reporting across every paid channel.", link: { label: "Performance marketing", path: "/performance" }, rec: { title: "Increase prospecting budget", badge: "Action pending", current: { label: "Current daily budget", value: "₹24,000" }, proposed: { label: "Proposed daily budget", value: "₹28,000" }, reason: "Return held above target for 7 days with room to scale. Sample data." } },
        { label: "Reporting", icon: "line-chart", title: "One report you can trust.", text: "Weekly results reconciled against your store's real revenue, with clear next actions.", link: { label: "See pricing", path: "/pricing" }, rec: { title: "Pause underperforming campaign", badge: "Suggestion", current: { label: "Campaign return (14 days)", value: "0.9×" }, proposed: { label: "Proposed", value: "Pause" }, reason: "Below break-even for two weeks. Move its budget to the winning ad set." } },
        { label: "Audit", icon: "search", title: "Start with a free audit.", text: "We review your ad accounts, tracking and creatives and send a written report with fixes.", link: { label: "Get a free audit", path: "/audit" }, rec: { title: "Fix purchase tracking", badge: "Audit finding", current: { label: "Purchases tracked", value: "Partial" }, proposed: { label: "Proposed", value: "Server-side events" }, reason: "Missing events make the platforms optimise for the wrong customers." } },
      ],
    },
    diagram: {
      titleA: "Ad platforms grade their own homework.",
      titleB: "We check it against your real sales.",
      intro: "Creative, spend and store revenue in one view — so budget follows what actually sells.",
      center: "One ROAS view",
      inputs: ["Creative", "Spend", "Sales"],
      cards: [
        { icon: "image", title: "Measure creative", text: "Which hook, format and offer drives sales — not just clicks.", path: "/ai-content" },
        { icon: "target", title: "Prove what works", text: "Structured tests with holdouts, not guesses.", path: "/performance" },
        { icon: "wallet", title: "Allocate budget", text: "A weekly plan of where to increase, decrease or hold.", path: "/performance" },
        { icon: "trending-up", title: "Optimise weekly", text: "Small, steady moves instead of monthly panics.", path: "/performance" },
      ],
      primary: { label: "Get a free growth audit", path: "/audit" },
      secondary: { label: "See how we report", path: "/performance" },
    },
    steps: {
      titleA: "A weekly loop,",
      highlight: "not a monthly report.",
      intro: "The same rhythm every week, so results compound.",
      items: [
        { title: "Audit.", text: "We review accounts, tracking and creatives, and agree targets." },
        { title: "Creative sprint.", text: "A batch of new variants on the hooks most likely to win." },
        { title: "Launch tests.", text: "Structured tests with clear budgets and stop rules." },
        { title: "Optimise weekly.", text: "Budget moves to winners; a short report shows what changed and why." },
      ],
    },
    proof: {
      eyebrow: "Concept work",
      title: "See what we'd make for you.",
      intro: "We're new, so here's concept work for sample brands — clearly labelled. Or send us one product and get free samples.",
      items: [
        { tag: "Concept", title: "D2C skincare: 30-day creative sprint", text: "20 variants across 4 hooks, with the test plan.", path: "/samples" },
        { tag: "Concept", title: "Café chain: weekend footfall campaign", text: "Local reels and offers for three outlets.", path: "/samples" },
        { tag: "Concept", title: "Apparel retailer: festive catalogue", text: "AI product shoots for 40 SKUs.", path: "/samples" },
      ],
      link: { label: "Get free sample creatives", path: "/audit" },
    },
    faq: [
      { q: "Are AI creatives on brand?", a: "Yes. We build a brand kit first, and a person reviews every creative before it goes live." },
      { q: "Who owns the creatives?", a: "You do, including the source files." },
      { q: "Do you need a minimum ad spend?", a: "No hard minimum. We'll tell you honestly if your budget is too small to test properly." },
      { q: "How fast can you start?", a: "Audits start within a week. Creative sprints start once the brand kit is approved." },
    ],
    trust: TRUST,
    cta: { title: "Get more creatives and better returns.", sub: "Start with a free growth audit — or send one product for free sample creatives." },
  },
  pages: [
    {
      slug: "ai-content",
      meta: { title: "AI Content — Pinaka Studio", description: "AI-produced statics, reels, UGC-style ads, product shoots and ad copy — on brand, with human review." },
      hero: { eyebrow: "AI Content", titleA: "More creatives, every month,", titleB: "on brand.", intro: "AI production with human review means more variants, faster tests and a lower cost per creative.", primary: { label: "Get free sample creatives", path: "/audit" }, secondary: { label: "See concept work", path: "/samples" } },
      blocks: [
        { type: "features", title: "What we make", cols: 3, items: [
          { icon: "image", title: "Static ads", text: "Feed and story formats for every placement." },
          { icon: "clapperboard", title: "Reels and short video", text: "Hook-first edits built for the first three seconds." },
          { icon: "users", title: "UGC-style AI ads", text: "Review and demo-style ads, disclosed where required." },
          { icon: "sparkles", title: "AI product shoots", text: "Lifestyle scenes from a single product photo." },
          { icon: "layers", title: "Catalogue images", text: "Consistent product images for store and marketplaces." },
          { icon: "file", title: "Ad copy", text: "Headlines and captions in English and Indian languages." },
        ] },
        { type: "chevrons", title: "How it works", items: [
          { title: "Brand kit", text: "Colours, fonts, tone, dos and don'ts." },
          { title: "AI production", text: "Variants generated against the brief." },
          { title: "Human review", text: "Every creative checked before delivery." },
          { title: "Delivery", text: "Organised by hook and format, ready to launch." },
        ] },
        { type: "checklist", title: "Brand safety and rights", items: ["A person reviews every creative", "No real people's likeness without permission", "AI-generated people disclosed where platforms require", "You own all final files and sources"], aside: { title: "Free samples", text: "Send us one product. We'll send back 3–5 creatives before you sign anything." } },
      ],
    },
    {
      slug: "performance",
      meta: { title: "Performance Marketing — Pinaka Studio", description: "Meta, Google, Amazon, Flipkart and quick-commerce ads managed for return on ad spend." },
      hero: { eyebrow: "Performance", titleA: "Better ROAS,", titleB: "not just more spend.", intro: "We run your paid media week by week — testing, scaling and reporting against your real store revenue.", primary: { label: "Get a free growth audit", path: "/audit" } },
      blocks: [
        { type: "features", title: "Channels", cols: 4, items: [
          { icon: "megaphone", title: "Meta", text: "Facebook and Instagram, prospecting and retargeting." },
          { icon: "search", title: "Google", text: "Search, Shopping, Performance Max and YouTube." },
          { icon: "shopping-bag", title: "Marketplaces", text: "Amazon and Flipkart sponsored ads." },
          { icon: "zap", title: "Quick commerce", text: "Ads on quick-commerce apps where you sell." },
        ] },
        { type: "pillars", title: "What we do each week", items: [
          { icon: "search", title: "Audit", text: "Account structure, tracking and wasted spend." },
          { icon: "wrench", title: "Set up tracking", text: "Server-side events and clean conversion data." },
          { icon: "target", title: "Test creatives", text: "Structured tests with stop rules." },
          { icon: "trending-up", title: "Scale and report", text: "Budget to winners, a weekly report to you." },
        ] },
        { type: "table", title: "Metrics we own", columns: ["Metric", "What it tells you"], rows: [
          ["ROAS", "Revenue per rupee of ad spend, checked against your store"],
          ["CAC", "What it costs to win a new customer"],
          ["MER", "Total revenue divided by total marketing spend"],
          ["Creative hit rate", "Share of new creatives that beat the current best"],
        ] },
      ],
    },
    {
      slug: "samples",
      meta: { title: "Samples — Pinaka Studio", description: "Concept campaigns for sample brands across D2C, F&B and retail." },
      hero: { eyebrow: "Concept work", titleA: "What we'd make", titleB: "for a brand like yours.", intro: "Concept campaigns for sample brands. Every item here is labelled as a concept — not client work." },
      blocks: [
        { type: "samples", title: "Concept campaigns", items: [
          { tag: "D2C skincare", title: "30-day creative sprint", text: "4 hooks × 5 variants, with the test plan and budget split.", lines: ["Hooks tested|4", "Variants|20", "Formats|Static, reel", "Test length|7 days each"] },
          { tag: "Café chain", title: "Weekend footfall campaign", text: "Local reels and offers for three outlets.", lines: ["Outlets|3", "Reels|9", "Offer|Weekday breakfast", "Channel|Instagram"] },
          { tag: "Apparel retail", title: "Festive catalogue", text: "AI product shoots for a festive collection.", lines: ["SKUs|40", "Scenes|3 per SKU", "Use|Store + ads", "Turnaround|1 week"] },
          { tag: "D2C coffee", title: "Subscription launch", text: "Hooks and landing copy for a new subscription.", lines: ["Hooks|3", "Variants|12", "Landing copy|2 versions", "Goal|Trial starts"] },
          { tag: "Cloud kitchen", title: "Direct-order push", text: "Ads that move regulars from aggregators to direct ordering.", lines: ["Audience|Past customers", "Offer|10% direct", "Creatives|8", "Channel|WhatsApp + Meta"] },
          { tag: "Home décor", title: "Catalogue to video", text: "Short videos generated from existing product photos.", lines: ["Products|25", "Videos|25", "Length|8–12 sec", "Placement|Reels"] },
        ] },
        { type: "callout", title: "Get free sample creatives for your brand", text: "Send one product. We'll send back 3–5 creatives before you sign anything.", cta: { label: "Get free samples", path: "/audit" } },
      ],
    },
    {
      slug: "pricing",
      meta: { title: "Pricing — Pinaka Studio", description: "Starter, Growth and Scale packages for AI content and performance marketing." },
      hero: { eyebrow: "Pricing", titleA: "Plans that fit", titleB: "how much you spend.", intro: "A fixed monthly fee plus a share of ad spend managed. Founding clients get launch pricing and a 30-day pilot.", primary: { label: "Get a free growth audit", path: "/audit" } },
      blocks: [
        { type: "pricing", title: "Packages", intro: "Every plan includes a brand kit, weekly reporting and a named strategist.", note: "Exact pricing depends on monthly ad spend and is shared after the free audit. Taxes extra.", plans: [
          { name: "Starter", price: "Custom quote", note: "For brands starting paid media", features: ["Creatives every month", "1 paid channel", "Monthly ad spend managed: smaller budgets", "Weekly report"], cta: { label: "Get a free audit", path: "/audit" } },
          { name: "Growth", price: "Custom quote", note: "Everything in Starter, plus:", features: ["More creatives each month", "Up to 3 channels", "Creative testing programme", "Weekly strategy call"], cta: { label: "Get a free audit", path: "/audit" }, featured: true },
          { name: "Scale", price: "Custom quote", note: "Everything in Growth, plus:", features: ["High creative volume", "All channels incl. marketplaces", "Incrementality tests", "Dedicated creative pod"], cta: { label: "Talk to us", path: "/audit" } },
        ], addons: [
          { name: "AI product shoots", text: "Lifestyle images for catalogue and ads.", tag: "Add-on" },
          { name: "Landing pages", text: "Conversion pages for campaigns.", tag: "Add-on" },
          { name: "30-day pilot", text: "Try a full month before committing.", tag: "Founding clients" },
        ] },
        { type: "table", title: "Compare packages", columns: ["Feature", "Starter", "Growth", "Scale"], rows: [
          ["Brand kit", "✓", "✓", "✓"], ["Paid channels", "1", "Up to 3", "All"], ["Weekly report", "✓", "✓", "✓"],
          ["Strategy call", "Monthly", "Weekly", "Weekly"], ["Incrementality tests", "—", "—", "✓"], ["Dedicated creative pod", "—", "—", "✓"],
        ] },
        { type: "faq", items: [
          { q: "How is the fee calculated?", a: "A fixed monthly fee for creative and strategy, plus a percentage of the ad spend we manage." },
          { q: "Monthly or annual?", a: "Monthly by default. Annual plans include two months free." },
          { q: "Is there a lock-in?", a: "No. Plans run month to month after the pilot." },
        ] },
      ],
    },
    {
      slug: "audit",
      meta: { title: "Free growth audit — Pinaka Studio", description: "A free written audit of your ad accounts, tracking and creatives." },
      hero: { eyebrow: "Free growth audit", titleA: "Find out where your ad spend", titleB: "is leaking.", intro: "We review your ad accounts, tracking and creatives and send a written report with the fixes, in priority order." },
      blocks: [
        { type: "form", title: "Request your free audit", intro: "Share a few details. We'll ask for read-only access once we've spoken.", subject: "Pinaka Studio growth audit", submit: "Request my audit", aside: ["Written report with prioritised fixes", "Tracking and attribution check", "Creative fatigue review", "Optional: 3–5 free sample creatives"], fields: [F.name, F.email, F.company, F.website, { name: "spend", label: "Monthly ad spend", type: "select", options: ["Under ₹1L", "₹1L–₹5L", "₹5L–₹25L", "₹25L+"], required: true }, { name: "channels", label: "Channels you use", type: "text" }, { name: "message", label: "Main goal", type: "textarea" }] },
        { type: "samples", title: "What the audit looks like", intro: "A sample audit for a dummy brand.", items: [
          { tag: "Tracking", title: "Conversion tracking", text: "Are purchases recorded correctly on every platform?", lines: ["Pixel events|Partial", "Server events|Missing", "Duplicate events|Found", "Priority|High"] },
          { tag: "Creative", title: "Creative fatigue", text: "Which ads are past their best?", lines: ["Live creatives|6", "Fatigued|4", "New hooks needed|5", "Priority|High"] },
          { tag: "Budget", title: "Budget split", text: "Where spend should move next.", lines: ["Prospecting|Increase", "Retargeting|Hold", "Brand search|Reduce", "Priority|Medium"] },
        ] },
      ],
    },
  ],
};
