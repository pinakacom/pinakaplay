import type { SiteContent } from "./types";
import { F, TRUST } from "./shared";

const contactForm = (title: string, subject: string, submit: string) => ({
  type: "form" as const,
  title,
  intro: "Tell us about your systems and what you want to change. An engineer — not a salesperson — replies within one working day.",
  subject,
  submit,
  aside: ["Reply within one working day", "NDA before any detail is shared", "Fixed-price first step", "Prefer to talk? Call or WhatsApp +91 96643 69464"],
  fields: [F.name, F.email, F.company, F.phone, { name: "service", label: "Service", type: "select" as const, options: ["AI infrastructure", "ERP", "Product Consulting", "Launchpad — AI pod / team / GCC", "Not sure yet"], required: true }, { name: "timeline", label: "Timeline", type: "select" as const, options: ["Now", "Next 3 months", "Exploring"] }, F.message],
});

export const labs: SiteContent = {
  home: {
    meta: { title: "AI Infrastructure, ERP & Product Consulting | Pinaka Labs", description: "AI infrastructure, ERP implementation and product consulting, plus Launchpad AI pods and GCCs. For teams in India, the US and the Middle East." },
    hero: {
      eyebrow: "Pinakaplay Labs",
      titleA: "Put AI to work.",
      titleB: "With the crew that builds and runs it.",
      intro: "AI infrastructure, product consulting and open-source ERP — one team, fixed-price first step.",
      card: { kind: "chat", prompt: "Why is our AI pilot still not in production?", title: "Here's the shortest path to production.", items: ["Fix the data pipeline feeding the model", "Add evaluation and guardrails before launch", "Roll out to one team, then scale"] },
    },
    marquee: { label: "Platforms our engineers work with", items: ["AWS", "Microsoft Azure", "Google Cloud", "Kubernetes", "PostgreSQL", "Python", "TypeScript", "Open-source ERP", "Enterprise ERP", "Cloud ERP", "Data platforms"] },
    problem: {
      eyebrow: "For CTOs, founders and operations heads",
      title: "Stop running the business on workarounds.",
      intro: "Most systems problems aren't one big failure. They're small gaps that compound until every decision waits on a spreadsheet.",
      steps: [
        { title: "Your AI pilot never ships.", text: "The demo worked. Production needs data, evaluation and security nobody planned for.", visual: { kind: "chart-down", label: "AI pilot usage after launch" } },
        { title: "Your data lives everywhere.", text: "Sales in one tool, stock in another, finance in a third — none of them agree.", visual: { kind: "compare", title: "Stock on hand: SKU 1042", rows: [{ label: "Warehouse system", value: "412", tone: "up" }, { label: "ERP", value: "388", tone: "watch" }, { label: "Website", value: "450", tone: "down" }] } },
        { title: "Your ERP is a very expensive spreadsheet.", text: "It went live, but the team still exports everything to Excel to get work done.", visual: { kind: "list", title: "Done outside the ERP", rows: ["Purchase approvals on WhatsApp", "Stock counts in Excel", "Reports rebuilt every month"] } },
        { title: "Your team waits on engineering.", text: "Every report, integration and fix sits in a queue behind product work.", visual: { kind: "chat", lines: ["Can we get the new report by Friday?", "Earliest is next sprint.", "And the payment integration?", "After that."] } },
      ],
    },
    pillars: {
      titleA: "From idea to running system.",
      highlight: "One crew. No hand-offs.",
      intro: "Discover, architect, build and run — one accountable team across AI, ERP and product consulting.",
      items: [
        { icon: "search", title: "Discover", text: "Map your systems, data and goals. Find the few changes that matter most." },
        { icon: "layers", title: "Architect", text: "Design for production from day one: data, security, cost and scale." },
        { icon: "code", title: "Build", text: "Ship in small, working increments with weekly demos." },
        { icon: "server", title: "Run", text: "Monitor, support and improve what we built — or hand it to your team." },
      ],
    },
    tabs: {
      eyebrow: "What we do",
      title: "Four ways we help you build.",
      intro: "Start with one. They share the same team, standards and support.",
      items: [
        { label: "AI Infrastructure", icon: "cpu", title: "Take AI from pilot to production.", text: "LLM and GenAI deployment, data pipelines, MLOps, cloud and GPU setup, security and governance.", link: { label: "AI infrastructure", path: "/ai-infrastructure" }, rec: { title: "Add evaluation before launch", badge: "Recommended", current: { label: "Answer quality checked", value: "Manually" }, proposed: { label: "Proposed", value: "Automated evals" }, reason: "Automated tests on 200 real questions catch regressions before users do." } },
        { label: "ERP", icon: "boxes", title: "An ERP your team actually uses.", text: "Selection, implementation, data migration, integrations and AI add-ons on open-source or enterprise platforms.", link: { label: "ERP services", path: "/erp" }, rec: { title: "Automate purchase approvals", badge: "Quick win", current: { label: "Approval route", value: "WhatsApp" }, proposed: { label: "Proposed", value: "In-ERP workflow" }, reason: "Approvals in the ERP keep an audit trail and update stock commitments instantly." } },
        { label: "Product Consulting", icon: "layout", title: "From idea to shipped product.", text: "Product strategy, UX and UI, MVP builds, AI features and scale-up engineering.", link: { label: "Product consulting", path: "/product" }, rec: { title: "Cut MVP scope", badge: "Discovery output", current: { label: "Planned features", value: "24" }, proposed: { label: "Launch with", value: "7" }, reason: "Seven features cover the core job. Ship them, then let usage decide the rest." } },
        { label: "Launchpad", icon: "rocket", title: "AI pods, nano GCCs and GCCs.", text: "Start with AI pods, grow into a nano GCC, then into your own GCC. We build, run and transfer.", link: { label: "Explore Launchpad", path: "/launchpad" }, rec: { title: "Start with an AI pod", badge: "Recommended", current: { label: "Hiring alone", value: "6+ months" }, proposed: { label: "With Launchpad", value: "Pod in weeks" }, reason: "Prove two use cases with a pod, then scale into a team without re-hiring." } },
      ],
    },
    diagram: {
      titleA: "AI is only as good as the systems underneath it.",
      titleB: "We build those systems.",
      intro: "Models, data and cloud need to work as one platform — secure, observable and affordable — before AI can help anyone.",
      center: "One AI platform",
      inputs: ["Data", "Models", "Cloud"],
      cards: [
        { icon: "database", title: "Data you can trust", text: "Pipelines, quality checks and one source for every team.", path: "/ai-infrastructure" },
        { icon: "shield", title: "Secure by default", text: "Access control, audit logs and data kept in your cloud.", path: "/ai-infrastructure" },
        { icon: "gauge", title: "Observable", text: "Evaluation, monitoring and cost tracking from day one.", path: "/ai-infrastructure" },
        { icon: "users", title: "Owned by your team", text: "Documentation and handover so you're never dependent on us.", path: "/how-we-work" },
      ],
      primary: { label: "Book an AI assessment", path: "/contact" },
      secondary: { label: "See the playbook", path: "/playbooks" },
    },
    steps: {
      titleA: "Start with a fixed-price step,",
      highlight: "then build in sprints.",
      intro: "You always know what you're paying for and what you'll get.",
      items: [
        { title: "Assessment or discovery sprint.", text: "Two weeks, fixed price. You get an architecture, a plan and an estimate you can use with or without us." },
        { title: "Build in two-week sprints.", text: "Working software every sprint, demoed live. You can change priorities at each one." },
        { title: "Launch with a plan.", text: "Rollout, training and monitoring are part of the build, not an afterthought." },
        { title: "Run, or hand over.", text: "We support it on a retainer, or document and transfer it to your team." },
      ],
    },
    proof: {
      eyebrow: "Playbooks",
      title: "How we'd solve it.",
      intro: "Sample plans for problems we see often. Each shows the approach, timeline and team — clearly marked as a sample.",
      items: [
        { tag: "Sample plan", title: "From AI pilot to production in 8 weeks", text: "Data, evaluation, guardrails, rollout and monitoring.", path: "/playbooks" },
        { tag: "Sample plan", title: "ERP rollout for a multi-outlet F&B brand", text: "Central kitchen, outlets, purchase and recipe costing.", path: "/playbooks" },
        { tag: "Sample plan", title: "A 90-day AI pod for a US SaaS company", text: "Two use cases from audit to production with a 4-person pod.", path: "/launchpad" },
      ],
      link: { label: "All playbooks", path: "/playbooks" },
    },
    faq: [
      { q: "Do you work with our existing team?", a: "Yes. Most projects are joint: we bring the specialists you don't have and leave your team stronger." },
      { q: "Which ERP should we choose?", a: "It depends on your size, industry and budget. Our ERP fit check compares open-source and enterprise options for your business before you commit." },
      { q: "Where does our data live?", a: "In your cloud account, under your control. We work with access you grant and can revoke." },
      { q: "How do you price?", a: "A fixed price for the first step, then sprint-based or retainer pricing. No open-ended time-and-materials surprises." },
      { q: "Do you work with companies in the US and the Middle East?", a: "Yes. We deliver AI and ERP programmes for teams in India, the US and the Middle East, with overlap hours agreed up front." },
      { q: "How quickly can an AI pod start?", a: "A pod can start in a few weeks, and the first use case is usually in production within 90 days." },
    ],
    trust: TRUST,
    cta: { title: "Let's build something that runs.", sub: "Tell us what you're working on. An engineer replies within one working day." },
  },
  pages: [
    {
      slug: "ai-infrastructure",
      meta: { title: "AI Infrastructure — Pinaka Labs", description: "LLM deployment, RAG and data pipelines, MLOps, cloud and GPU setup, AI security and governance." },
      hero: { eyebrow: "AI Infrastructure", titleA: "Take AI from pilot", titleB: "to production.", intro: "Data, models and cloud, built to run in production.", primary: { label: "Book an AI infra assessment", path: "/contact" }, secondary: { label: "See the 8-week playbook", path: "/playbooks" } },
      blocks: [
        { type: "features", title: "What we build", cols: 4, items: [
          { icon: "bot", title: "Autonomous AI agents", text: "Agents that act across your systems, with approvals." },
          { icon: "brain-circuit", title: "Data and intelligence", text: "Your data, turned into forecasts and recommendations." },
          { icon: "wand-sparkles", title: "LLM and GenAI deployment", text: "Hosted or open models, running in your cloud." },
          { icon: "database-zap", title: "RAG and data pipelines", text: "Accurate retrieval from your documents and systems." },
          { icon: "git-branch", title: "MLOps", text: "Version, evaluate, deploy and monitor every model." },
          { icon: "server-cog", title: "GPU and cloud setup", text: "Right-sized cloud and GPU, with cost controls." },
          { icon: "shield", title: "Security and governance", text: "Access, audit logs, residency and usage policies." },
          { icon: "scan-search", title: "Evaluation and guardrails", text: "Automated tests and safety checks before launch." },
        ] },
        { type: "faq", items: [
          { q: "Hosted models or open models?", a: "Both have a place. We compare quality, cost and data requirements for your use case and often combine them." },
          { q: "Can it run in our own cloud?", a: "Yes. We deploy into your account so data never leaves your control." },
          { q: "What does the assessment cost?", a: "It's a fixed price agreed upfront, and you keep the architecture and plan whether or not you build with us." },
        ] },
      ],
      cta: { title: "Get an AI infrastructure assessment.", sub: "Two weeks. A fixed price. An architecture and plan you keep." },
    },
    {
      slug: "erp",
      meta: { title: "AI-Native ERP Data Platform — Pinaka Labs", description: "ERP selection, implementation, data migration, integrations and AI add-ons on open-source or enterprise platforms — scalable to your processes and budget." },
      hero: { eyebrow: "AI-Native ERP Data Platform", titleA: "AI-Native ERP Data Platform.", titleB: "Open-source. Scalable.", intro: "ERP selection and rollout around your processes, with AI built in.", primary: { label: "Get an ERP fit check", path: "/contact" }, secondary: { label: "See the F&B rollout playbook", path: "/playbooks" } },
      blocks: [
        { type: "features", eyebrow: "Platform choices", title: "Open-source or enterprise.", intro: "We compare the realistic options, then implement the one that fits.", cols: 4, items: [
          { icon: "blocks", title: "Open-source core", text: "Own the licence, data and code." },
          { icon: "building", title: "Enterprise suite", text: "For complex, multi-entity operations." },
          { icon: "cloud-cog", title: "Cloud or on-premise", text: "Run where your security requires." },
          { icon: "trending-up", title: "Scales with you", text: "From one company to a group." },
        ] },
        { type: "features", title: "What we do", intro: "Six workstreams, one team, a fixed scope.", cols: 3, items: [
          { icon: "search-check", title: "Selection", text: "Compare options against your process and budget." },
          { icon: "rocket", title: "Implementation", text: "Phased rollout, training and adoption." },
          { icon: "arrow-right-left", title: "Data migration", text: "Clean, reconcile and move your masters." },
          { icon: "plug-zap", title: "Integrations", text: "Store, POS, payments, shipping and Books." },
          { icon: "sparkles", title: "AI add-ons", text: "Forecasting, document capture and assistants." },
          { icon: "wrench", title: "Support", text: "Fixes, changes and upgrades, monthly." },
        ] },
        { type: "industries", title: "Industries we know", intro: "One ERP, shaped to how your business runs.", items: [
          { icon: "package", title: "D2C & e-commerce", text: "Marketplace orders, returns and multi-warehouse stock." },
          { icon: "store", title: "Retail & FMCG", text: "Store-wise stock, POS and GST billing." },
          { icon: "utensils", title: "Food & beverage", text: "Central kitchen, recipes and outlet P&L." },
          { icon: "boxes", title: "Manufacturing", text: "BOMs, production planning and quality." },
          { icon: "truck", title: "Distribution", text: "Purchase, pricing tiers and credit control." },
          { icon: "briefcase", title: "Professional services", text: "Project costing, timesheets and billing." },
        ] },
      ],
      cta: { title: "Get an ERP fit check.", sub: "Find the right platform and plan before you spend on licences." },
    },
    {
      slug: "product",
      meta: { title: "Product Consulting — Pinaka Labs", description: "Product strategy, UX/UI, MVP builds, AI features and scale-up engineering." },
      hero: { eyebrow: "Product Consulting", titleA: "From idea", titleB: "to shipped product.", intro: "Strategy, design and engineering in one team.", primary: { label: "Book a discovery sprint", path: "/contact" } },
      blocks: [
        { type: "features", title: "Product consulting services", cols: 3, items: [
          { icon: "compass", title: "Product strategy", text: "Who it's for, what job it does and what to build first." },
          { icon: "panels", title: "UX and UI", text: "Flows, prototypes and a design system your team can extend." },
          { icon: "rocket", title: "MVP build", text: "Web and mobile apps, shipped in two-week sprints." },
          { icon: "bot", title: "AI features", text: "Assistants, search, summarisation and automation — evaluated properly." },
          { icon: "trending-up", title: "Scale-up engineering", text: "Performance, reliability and architecture for growth." },
          { icon: "users-round", title: "Dedicated squad", text: "A product team that works as part of yours." },
        ] },
        { type: "checklist", title: "What a discovery sprint delivers", items: ["Problem and user interviews summary", "Prioritised feature list", "Clickable prototype of core flows", "Architecture and tech choices", "Phased plan and estimate", "Risks and open questions"] },
      ],
      cta: { title: "Book a discovery sprint.", sub: "Two weeks to a clear scope, a prototype and an estimate." },
    },
    {
      slug: "launchpad",
      meta: { title: "Launchpad: AI Team & GCC Setup — Pinaka Labs", description: "AI pods, nano GCCs and GCCs. Build, operate, transfer." },
      hero: { eyebrow: "Pinaka Launchpad", titleA: "Your AI capability —", titleB: "pods, nano GCCs, GCCs.", intro: "We hire, run and transfer your team — from one AI pod to a full Global Capability Centre.", primary: { label: "Find your starting point", path: "/contact" }, secondary: { label: "How the handover works", path: "/how-we-work" } },
      blocks: [
        { type: "stages", title: "Pick your stage", intro: "Most companies start small and grow. You can move up a stage without re-hiring.", items: [
          { name: "AI Pods", size: "3–5 people", time: "A few weeks", message: "Test it", who: "For companies trying their first AI use cases.", includes: ["ML / LLM engineers", "Use-case audit", "First pilot in production"] },
          { name: "Nano GCCs", size: "10–30 people", time: "A few months", message: "Scale it", who: "For companies with proven use cases to scale.", includes: ["Engineers, data, MLOps, AI PM", "Platform and tooling", "Delivery management"] },
          { name: "GCCs", size: "50+ people, own entity", time: "Half a year", message: "Own it", who: "For global companies building a delivery centre.", includes: ["Entity, office, IT and security", "Leadership and team hiring", "Build-Operate-Transfer"] },
        ] },
        { type: "features", title: "What we handle at every stage", cols: 3, items: [
          { icon: "user-check", title: "Hiring and assessment", text: "ML, LLM, data and MLOps engineers and AI product managers — technically assessed." },
          { icon: "server-cog", title: "AI infrastructure", text: "Models, cloud, data pipelines and MLOps, set up by Pinaka Labs.", path: "/ai-infrastructure" },
          { icon: "building", title: "GCC setup", text: "City choice, legal entity, tax and compliance, office, IT and security." },
          { icon: "calculator", title: "Payroll, HR and compliance", text: "Accounting, payroll and statutory compliance through Pinaka Books.", path: "books:/" },
          { icon: "chart-combined", title: "Delivery management", text: "Weekly reporting on output, quality and cost." },
          { icon: "globe", title: "Time-zone coverage", text: "Overlap hours agreed with your teams in the US, UK, EU or APAC." },
        ] },
        { type: "table", title: "Engagement models", columns: ["Model", "How it works", "Best for"], rows: [
          ["Build-Operate-Transfer", "We build and run it, then hand it over to you. No lock-in.", "Companies that want to own the centre"],
          ["Managed", "We run the team or centre on an ongoing basis.", "Companies that want output, not operations"],
          ["Advisory", "Strategy and setup guidance only.", "Companies with their own delivery team"],
        ] },
      ],
      cta: { title: "Find your starting point.", sub: "A 30-minute call to choose between a pod, a team or a GCC." },
    },
    {
      slug: "playbooks",
      meta: { title: "Playbooks — Pinaka Labs", description: "Sample plans showing how Pinaka Labs approaches AI, ERP, product consulting and GCC projects." },
      hero: { eyebrow: "Playbooks", titleA: "Week by week.", titleB: "No guesswork.", intro: "Sample plans with the stages, timeline and team — each clearly marked as a sample." },
      blocks: [
        { type: "timeline", cta: { label: "Get a custom plan", path: "/contact" }, items: [
          { name: "Marketplace MVP", meta: "13 weeks", stages: [{ label: "Discovery", start: 0, end: 2 }, { label: "Design", start: 2, end: 5, tone: "mint" }, { label: "Build", start: 5, end: 13, tone: "night" }] },
          { name: "90-day AI pod", meta: "13 weeks", stages: [{ label: "Use-case audit", start: 0, end: 2 }, { label: "Pilot 1", start: 2, end: 6, tone: "mint" }, { label: "Pilot 2", start: 6, end: 11, tone: "night" }, { label: "Production", start: 11, end: 13, tone: "night" }] },
          { name: "F&B ERP rollout", meta: "~12 weeks", stages: [{ label: "Fit check", start: 0, end: 2 }, { label: "Outlets live", start: 6, end: 10, tone: "night" }, { label: "Recipe costing", start: 10, end: 12, tone: "mint" }] },
          { name: "AI pilot → production", meta: "~8 weeks", stages: [{ label: "Evaluation", start: 0, end: 2 }, { label: "Guardrails", start: 2, end: 5, tone: "mint" }, { label: "Rollout", start: 5, end: 8, tone: "night" }] },
          { name: "One source of truth: sales", meta: "~6 weeks", stages: [{ label: "Connectors", start: 0, end: 2 }, { label: "Models", start: 2, end: 4, tone: "mint" }, { label: "Reports", start: 4, end: 5, tone: "night" }, { label: "Handoff", start: 5, end: 6, tone: "night" }] },
        ] },
      ],
    },
    {
      slug: "how-we-work",
      meta: { title: "How we work — Pinaka Labs", description: "Engagement models, team structure, reporting, security and pricing at Pinaka Labs." },
      hero: { eyebrow: "How we work", titleA: "Clear scope, weekly demos,", titleB: "no lock-in.", intro: "How we price, staff, report and protect your work — so there are no surprises." },
      blocks: [
        { type: "engagements", title: "Engagement models", intro: "Pick the model that matches the work.", note: "Every engagement starts with a fixed-price assessment or pilot.", items: [
          { name: "Project", price: "Fixed price per phase", bestFor: "Clear scope with a defined end", text: "A defined outcome, quoted phase by phase.", icon: "target" },
          { name: "Dedicated team", price: "Monthly, per team member", bestFor: "Ongoing roadmaps", text: "A squad that plugs into your roadmap.", icon: "users" },
          { name: "Retainer", price: "Monthly hours for support and changes", bestFor: "Systems already live", text: "Support and changes on a monthly rhythm.", icon: "calendar" },
          { name: "Build-Operate-Transfer", price: "Setup, monthly run and transfer fees", bestFor: "AI teams and GCCs via Launchpad", text: "We build and run it, then hand it over.", icon: "repeat", tag: "Launchpad", featured: true },
        ] },
        { type: "features", title: "What to expect", cols: 3, items: [
          { icon: "users", title: "A named lead", text: "One person accountable for delivery, plus the specialists you need." },
          { icon: "calendar", title: "Weekly rhythm", text: "A weekly update and a live demo every sprint." },
          { icon: "bar-chart", title: "Transparent reporting", text: "Progress, budget and risks in one shared view." },
          { icon: "lock", title: "Security and IP", text: "NDA by default. You own the code and documents we produce." },
          { icon: "target", title: "Fixed-price first step", text: "An assessment or pilot before any larger commitment." },
          { icon: "handshake", title: "No lock-in", text: "Full documentation and a clean handover whenever you want it." },
        ] },
      ],
    },
    {
      slug: "contact",
      meta: { title: "Contact — Pinaka Labs", description: "Talk to an engineer at Pinaka Labs." },
      hero: { eyebrow: "Contact", titleA: "Talk to an engineer,", titleB: "not a sales team.", intro: "Tell us what you're building or fixing. We reply within one working day." },
      blocks: [contactForm("Book a tech consultation", "Pinaka Labs enquiry", "Book a consultation")],
    },
  ],
};
