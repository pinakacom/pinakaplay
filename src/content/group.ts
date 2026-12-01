import type { SiteContent } from "./types";
import { BUSINESS_OPTIONS, F, TRUST } from "./shared";

export const group: SiteContent = {
  home: {
    meta: {
      title: "Pinaka Play — Build. Sell. Grow. Run.",
      description: "One partner for your tech, commerce, marketing and finance. Pinaka Labs, Launchpad, Shop, Studio and Books.",
    },
    hero: {
      eyebrow: "Pinaka Play",
      titleA: "Build. Sell. Grow. Run.",
      titleB: "One partner for your whole business.",
      intro: "Tech and AI, a commerce platform, AI-native marketing and finance — four businesses, one team that already knows how the pieces fit together.",
      card: {
        kind: "tiles",
        title: "Where do you want to start?",
        items: [
          { name: "Pinaka Labs", text: "AI infrastructure, ERP and product engineering", site: "labs" },
          { name: "Launchpad", text: "Your AI team and GCC in India", site: "labs" },
          { name: "Pinaka Shop", text: "Commerce for D2C, retail and F&B", site: "shop" },
          { name: "Pinaka Studio", text: "AI content and performance marketing", site: "studio" },
          { name: "Pinaka Books", text: "Bookkeeping to virtual CFO", site: "books" },
        ],
      },
      secondary: { label: "Become a founding client", path: "/founding-clients" },
    },
    marquee: {
      label: "Tools and platforms our teams work with",
      items: ["AWS", "Microsoft Azure", "Google Cloud", "Odoo", "Zoho", "Tally", "Meta Ads", "Google Ads", "Razorpay", "Shiprocket", "QuickBooks", "Xero"],
    },
    problem: {
      eyebrow: "For founders and operators",
      title: "Stop stitching your business together.",
      intro: "Most growing companies hire four vendors who never talk to each other. The gaps between them are where money and time leak out.",
      steps: [
        { title: "Your tech team builds in a silo.", text: "The ERP, the store and the reports don't share data, so every number needs a spreadsheet.", visual: { kind: "list", title: "This week's workarounds", rows: ["Export orders to Excel", "Re-key invoices into Tally", "Merge ad reports by hand"] } },
        { title: "Your platforms disagree.", text: "Your store, your ad account and your books each tell a different story about last month.", visual: { kind: "compare", title: "Last month's revenue", rows: [{ label: "Store dashboard", value: "₹18.4L", tone: "up" }, { label: "Ad platform", value: "₹21.0L", tone: "watch" }, { label: "Books", value: "₹16.9L", tone: "down" }] } },
        { title: "Marketing spends without the full picture.", text: "Budgets move on platform-reported results, not on what actually reached your bank account.", visual: { kind: "chart-down", label: "Blended return on ad spend" } },
        { title: "Finance finds out last.", text: "By the time the books close, the decisions that needed those numbers have already been made.", visual: { kind: "chat", lines: ["Can we afford to double ad spend?", "Books for last month aren't closed yet.", "When will they be?", "Maybe by the 20th."] } },
      ],
    },
    pillars: {
      titleA: "With Pinaka, every part of your business",
      highlight: "works from the same numbers.",
      intro: "Four businesses designed to plug into each other — so the store feeds the books, the books inform the marketing, and the tech holds it all together.",
      items: [
        { icon: "cpu", title: "Build", text: "Pinaka Labs: AI infrastructure, ERP and products — plus Launchpad for AI teams and GCCs.", path: "labs:/" },
        { icon: "shopping-bag", title: "Sell", text: "Pinaka Shop: one platform for online, in-store and at the counter.", path: "shop:/" },
        { icon: "trending-up", title: "Grow", text: "Pinaka Studio: AI-native creative and performance marketing.", path: "studio:/" },
        { icon: "calculator", title: "Run", text: "Pinaka Books: bookkeeping, F&A, FP&A and a virtual CFO.", path: "books:/" },
      ],
    },
    tabs: {
      eyebrow: "Five ways in",
      title: "Start with the business you need today.",
      intro: "Each business stands on its own. Together, they share data, people and a single point of contact.",
      items: [
        { label: "Labs", icon: "cpu", title: "Take AI and ERP from pilot to production.", text: "Architecture, build and support for AI infrastructure, ERP rollouts and new products.", link: { label: "Explore Pinaka Labs", path: "labs:/" }, rec: { title: "Move AI pilot to production", badge: "Plan ready", current: { label: "Current state", value: "Pilot only" }, proposed: { label: "Proposed", value: "Live in 8 weeks" }, reason: "Data pipeline and evaluation are the blockers. Fix both before scaling users." } },
        { label: "Launchpad", icon: "rocket", title: "Your AI team and GCC in India.", text: "Start with a 3–5 person AI pod, grow into a team, then into your own Global Capability Centre.", link: { label: "Explore Launchpad", path: "labs:/launchpad" }, rec: { title: "Start with an AI pod", badge: "Recommended", current: { label: "Hiring alone", value: "6+ months" }, proposed: { label: "With Launchpad", value: "Pod in weeks" }, reason: "Prove two use cases with a pod, then scale into a team without re-hiring." } },
        { label: "Shop", icon: "shopping-bag", title: "Sell online, in-store and at the counter.", text: "Storefront, POS, inventory, payments and F&B tools in one platform built for India.", link: { label: "Explore Pinaka Shop", path: "shop:/" }, rec: { title: "Unify three sales channels", badge: "Setup plan", current: { label: "Today", value: "3 systems" }, proposed: { label: "With Pinaka Shop", value: "1 platform" }, reason: "One catalogue and stock count across website, stores and aggregators." } },
        { label: "Studio", icon: "sparkles", title: "More creatives, better return on spend.", text: "AI-native content production and performance marketing managed week by week.", link: { label: "Explore Pinaka Studio", path: "studio:/" }, rec: { title: "Refresh fatigued creatives", badge: "Action needed", current: { label: "Live creatives", value: "4" }, proposed: { label: "Proposed", value: "20 variants" }, reason: "Frequency is rising on the same ads. Test new hooks before raising budget." } },
        { label: "Books", icon: "calculator", title: "Clean books, clear numbers.", text: "Monthly books, compliance, MIS and a virtual CFO when you need one.", link: { label: "Explore Pinaka Books", path: "books:/" }, rec: { title: "Close books by the 5th", badge: "Monthly plan", current: { label: "Today", value: "Day 20+" }, proposed: { label: "With Pinaka Books", value: "Day 5" }, reason: "Bank feeds and a fixed document calendar remove most of the delay." } },
      ],
    },
    diagram: {
      titleA: "Four vendors give you four versions of the truth.",
      titleB: "Pinaka gives you one.",
      intro: "Your store, your marketing and your books feed one set of numbers. Every team — and every AI tool you use — works from the same source.",
      center: "One source of truth",
      inputs: ["Sales", "Marketing", "Finance"],
      cards: [
        { icon: "workflow", title: "Connected by design", text: "Shop orders flow into Books; Studio reads real revenue, not platform estimates." },
        { icon: "users", title: "One point of contact", text: "A single partner lead who sees across all the work you do with us." },
        { icon: "zap", title: "AI-native teams", text: "Every business uses AI to move faster — with people accountable for the output." },
        { icon: "handshake", title: "No lock-in", text: "Use one business or all four. Leave any time with your data and documents." },
      ],
      primary: { label: "Talk to us", path: "/contact" },
      secondary: { label: "About Pinaka", path: "/about" },
    },
    steps: {
      titleA: "Start small.",
      highlight: "Scale when it works.",
      intro: "Every engagement starts with a fixed-scope first step, so you see the work before you commit to more.",
      items: [
        { title: "Tell us what's not working.", text: "A 30-minute call with a founder. We'll tell you honestly if we're the right fit." },
        { title: "Get a fixed-scope first step.", text: "An assessment, a pilot or a trial month — with a clear price and a clear deliverable." },
        { title: "See the work.", text: "Weekly updates and real outputs, not slide decks." },
        { title: "Scale what works.", text: "Add more of one business, or bring in another. Same team, same data." },
      ],
    },
    proof: {
      eyebrow: "How we'd solve it",
      title: "Playbooks, not promises.",
      intro: "We're new, so instead of case studies we show you exactly how we'd approach common problems. Each one is a sample plan.",
      items: [
        { tag: "Labs playbook", title: "From AI pilot to production in 8 weeks", text: "Data pipeline, evaluation, guardrails and rollout — step by step.", path: "labs:/playbooks" },
        { tag: "Books sample", title: "A monthly MIS pack for a multi-outlet F&B brand", text: "Outlet-wise P&L, food cost and cash runway on one page.", path: "books:/sample-reports" },
        { tag: "Studio concept", title: "A 30-day creative sprint for a D2C skincare brand", text: "20 ad variants, the test plan and how budget moves each week.", path: "studio:/samples" },
      ],
      link: { label: "Become a founding client", path: "/founding-clients" },
    },
    faq: [
      { q: "Do I have to use all four businesses?", a: "No. Most clients start with one. The others are there when you need them, and they plug in without re-explaining your business." },
      { q: "Who will I work with?", a: "A named partner lead plus the specialist team for each business. Founders are directly involved with every founding client." },
      { q: "Why should we trust a new company?", a: "Because every engagement starts with a fixed-scope, low-risk first step under an NDA. You judge us on real work before committing to more." },
      { q: "Where are you based?", a: "Bengaluru, India. Our registered office is off Kanakapura Road, and we work with clients across India and abroad." },
    ],
    trust: TRUST,
    cta: { title: "Ready to build, sell, grow and run with one partner?", sub: "Tell us where it hurts. A founder replies within one working day." },
  },
  pages: [
    {
      slug: "about",
      meta: { title: "About — Pinaka Play", description: "Pinaka Play runs four businesses — Labs, Shop, Studio and Books — as one partner for growing companies." },
      hero: { eyebrow: "About us", titleA: "We're building the partner", titleB: "we wished we'd had.", intro: "Pinaka Play brings tech, commerce, marketing and finance under one roof — so growing companies stop managing four vendors and start running one business. Pinaka Play is a brand of Pinaka Intelligence." },
      blocks: [
        { type: "pillars", title: "Four businesses. One way of working.", intro: "Each business is run by specialists. All four share data, standards and one point of contact.", items: [
          { icon: "cpu", title: "Pinaka Labs", text: "AI infrastructure, ERP, product engineering and Launchpad.", path: "labs:/" },
          { icon: "shopping-bag", title: "Pinaka Shop", text: "The commerce platform for D2C, retail and F&B.", path: "shop:/" },
          { icon: "trending-up", title: "Pinaka Studio", text: "AI-native content and performance marketing.", path: "studio:/" },
          { icon: "calculator", title: "Pinaka Books", text: "Bookkeeping, F&A, FP&A and virtual CFO.", path: "books:/" },
        ] },
        { type: "features", title: "What we believe", cols: 3, items: [
          { icon: "sparkles", title: "AI-native, human-accountable", text: "AI does the heavy lifting. A named person signs off on every output." },
          { icon: "workflow", title: "One team, one set of numbers", text: "Your store, your marketing and your books should agree. We make sure they do." },
          { icon: "handshake", title: "No lock-in", text: "Start small, leave any time, take everything with you." },
        ] },
        { type: "features", eyebrow: "Leadership", title: "The people behind Pinaka Play", intro: "More leadership profiles will be added as the team grows.", cols: 3, items: [
          { icon: "users", title: "Rahul Soni — Founder", text: "Founder of Pinaka Intelligence, the parent company of Pinaka Play.", path: "https://www.linkedin.com/in/rsoni001" },
          { icon: "building", title: "Pinaka Intelligence", text: "AI-native decision intelligence and automation. Intelligence that moves business forward.", path: "https://pinakaintelligence.com" },
          { icon: "message", title: "Talk to us", text: "Call or WhatsApp +91 96643 69464.", path: "https://wa.me/919664369464" },
        ] },
      ],
    },
    {
      slug: "careers",
      meta: { title: "Careers — Pinaka Play", description: "Join Pinaka Play across Labs, Shop, Studio and Books." },
      hero: { eyebrow: "Careers", titleA: "Do your best work", titleB: "with AI as your teammate.", intro: "We hire engineers, marketers, finance professionals and operators who want to work AI-native — and stay accountable for the result." },
      blocks: [
        { type: "features", title: "Teams we hire for", cols: 4, items: [
          { icon: "cpu", title: "Labs", text: "AI, data, cloud, ERP and product engineers." },
          { icon: "shopping-bag", title: "Shop", text: "Platform engineers, product and merchant success." },
          { icon: "sparkles", title: "Studio", text: "Creative strategists, AI content producers, media buyers." },
          { icon: "calculator", title: "Books", text: "Accountants, FP&A analysts and finance leads." },
        ] },
        { type: "form", title: "No open roles listed yet", intro: "We're building our founding teams. Tell us about yourself and the team you'd like to join.", subject: "Careers enquiry", submit: "Send application", aside: ["We read every application", "A reply within two weeks", "Remote-friendly, India-based"], fields: [F.name, F.email, { name: "team", label: "Team", type: "select", options: ["Labs", "Shop", "Studio", "Books", "Operations"], required: true }, { name: "linkedin", label: "LinkedIn or portfolio", type: "url" }, { name: "message", label: "Why Pinaka?", type: "textarea" }] },
      ],
    },
    {
      slug: "founding-clients",
      meta: { title: "Founding clients — Pinaka Play", description: "Launch pricing, a fixed-scope pilot and direct founder access for our first clients." },
      hero: { eyebrow: "Founding client programme", titleA: "Be one of our first clients.", titleB: "Get our best people and launch pricing.", intro: "We're taking a limited number of founding clients in each business. You get more of our attention than anyone ever will again — in return for honest feedback." },
      blocks: [
        { type: "features", title: "What founding clients get", cols: 4, items: [
          { icon: "piggy-bank", title: "Launch pricing", text: "Founding-client rates, locked for 12 months." },
          { icon: "target", title: "A fixed-scope pilot", text: "A first step with a clear price and deliverable." },
          { icon: "users", title: "Direct founder access", text: "A founder on your account, not just on the sales call." },
          { icon: "zap", title: "Priority support", text: "Faster responses and first say on new features." },
        ] },
        { type: "checklist", title: "What we ask in return", items: ["Honest feedback every month", "A short call at the end of the pilot", "Permission to write a case study — only if you're happy with the results", "A reference call for a future client, if you're willing"], aside: { title: "Limited slots", text: "We keep the programme small so every founding client gets real attention. Slots are released per business." } },
        { type: "form", title: "Apply to be a founding client", intro: "Tell us about your business and which part you'd like help with first.", subject: "Founding client application", submit: "Apply", aside: ["Reply within one working day", "No commitment to apply", "NDA available before any detail is shared"], fields: [F.name, F.email, F.company, F.phone, { name: "business", label: "Where do you want to start?", type: "select", options: BUSINESS_OPTIONS, required: true }, F.message] },
      ],
    },
    {
      slug: "blog",
      meta: { title: "Blog — Pinaka Play", description: "Guides and playbooks on AI, commerce, marketing and finance for growing companies." },
      hero: { eyebrow: "Blog", titleA: "Guides and playbooks", titleB: "for growing companies.", intro: "Practical writing on AI, commerce, marketing and finance from the teams at Pinaka. First posts are on the way." },
      blocks: [
        { type: "features", title: "Coming soon", intro: "Topics we're writing about first.", cols: 4, items: [
          { icon: "cpu", title: "Labs", text: "Taking AI from pilot to production.", path: "labs:/playbooks" },
          { icon: "shopping-bag", title: "Shop", text: "Running online, store and F&B on one stock count.", path: "shop:/features" },
          { icon: "sparkles", title: "Studio", text: "How many creatives you actually need each month.", path: "studio:/ai-content" },
          { icon: "calculator", title: "Books", text: "What a good monthly MIS pack looks like.", path: "books:/sample-reports" },
        ] },
        { type: "form", title: "Get new posts by email", intro: "One email when something new is published. No spam.", subject: "Newsletter signup", submit: "Subscribe", aside: ["Roughly twice a month", "Unsubscribe any time"], fields: [F.email, { name: "interest", label: "Most interested in", type: "select", options: ["AI and tech", "Commerce", "Marketing", "Finance", "All of it"] }] },
      ],
    },
    {
      slug: "contact",
      meta: { title: "Contact — Pinaka Play", description: "Talk to Pinaka Play about tech, commerce, marketing or finance." },
      hero: { eyebrow: "Contact", titleA: "Tell us what you need.", titleB: "We'll point you to the right team.", intro: "A founder reads every message and replies within one working day." },
      blocks: [
        { type: "form", title: "Send us a message", intro: "Pick the business you're interested in, or choose \"Not sure yet\" and we'll help.", subject: "Website enquiry", submit: "Send message", aside: ["Reply within one working day", "NDA available on request", "Prefer to talk? Call or WhatsApp +91 96643 69464"], fields: [F.name, F.email, F.company, F.phone, { name: "business", label: "What do you need?", type: "select", options: BUSINESS_OPTIONS, required: true }, F.message] },
        { type: "features", title: "Other ways to reach us", cols: 3, items: [
          { icon: "phone", title: "Call us", text: "+91 96643 69464", path: "tel:+919664369464" },
          { icon: "message", title: "WhatsApp", text: "Start a conversation on WhatsApp.", path: "https://wa.me/919664369464" },
          { icon: "pin", title: "Registered office", text: "10135, Prestige Primrose Hills, off Kanakapura Road, Bengaluru, Karnataka 560108" },
        ] },
      ],
    },
    {
      slug: "privacy",
      meta: { title: "Privacy — Pinaka Play", description: "How Pinaka Play and Pinaka Intelligence handle personal data." },
      hero: { eyebrow: "Legal", titleA: "Privacy policy", titleB: "(draft)", intro: "This page is a placeholder. The final policy must be reviewed by a lawyer before launch." },
      blocks: [
        { type: "prose", title: "Summary", paragraphs: ["Pinaka Play is a brand of Pinaka Intelligence, which is responsible for personal data collected on these websites. We collect the details you share through our forms — such as your name, work email, company and message — only to reply to you and provide our services.", "We do not sell personal data. We share it only with service providers who help us run our business, under contract.", "You can ask us to see, correct or delete your data at any time by writing to us."] },
      ],
    },
    {
      slug: "terms",
      meta: { title: "Terms — Pinaka Play", description: "Terms of use for Pinaka Play websites." },
      hero: { eyebrow: "Legal", titleA: "Terms of use", titleB: "(draft)", intro: "This page is a placeholder. The final terms must be reviewed by a lawyer before launch." },
      blocks: [
        { type: "prose", title: "Summary", paragraphs: ["Pinaka Play is a brand of Pinaka Intelligence. These websites describe the services of Pinaka Play and its businesses. Content is for information and is not an offer.", "Sample reports, plans and concept creatives on this site use dummy data and are labelled as samples.", "Engagements are governed by a separate written agreement."] },
      ],
    },
  ],
};
