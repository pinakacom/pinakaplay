import type { SiteContent } from "./types";
import { F, TRUST } from "./shared";

const contactForm = (title: string, subject: string, submit: string) => ({
  type: "form" as const,
  title,
  intro: "Tell us about your systems and what you want to change. An engineer — not a salesperson — replies within one working day.",
  subject,
  submit,
  aside: ["Reply within one working day", "NDA before any detail is shared", "Fixed-price first step", "Prefer to talk? Call or WhatsApp +91 96643 69464"],
  fields: [F.name, F.email, F.company, F.phone, { name: "service", label: "Service", type: "select" as const, options: ["AI infrastructure", "ERP", "Product", "Launchpad — AI pod / team / GCC", "Not sure yet"], required: true }, { name: "timeline", label: "Timeline", type: "select" as const, options: ["Now", "Next 3 months", "Exploring"] }, F.message],
});

export const labs: SiteContent = {
  home: {
    meta: { title: "Pinaka Labs — AI infrastructure, products & AI-native ERP", description: "AI infrastructure, product engineering and Launchpad — plus an AI-native ERP data platform that is open-source and scalable." },
    hero: {
      eyebrow: "Pinaka Labs",
      titleA: "AI, ERP and products —",
      titleB: "built to run, not just to demo.",
      intro: "We design, build and support the systems growing companies run on: AI infrastructure and agents, new products, Launchpad — and an open-source, scalable ERP data platform with AI built in.",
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
      titleA: "With Pinaka Labs, your systems",
      highlight: "work the way your business does.",
      intro: "One team across AI, ERP and product — so what we build fits together and keeps running after launch.",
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
        { label: "Product", icon: "layout", title: "From idea to shipped product.", text: "Product strategy, UX and UI, MVP builds, AI features and scale-up engineering.", link: { label: "Product services", path: "/product" }, rec: { title: "Cut MVP scope", badge: "Discovery output", current: { label: "Planned features", value: "24" }, proposed: { label: "Launch with", value: "7" }, reason: "Seven features cover the core job. Ship them, then let usage decide the rest." } },
        { label: "Launchpad", icon: "rocket", title: "AI pods, nano GCCs and GCCs in India.", text: "Start with AI pods, grow into a nano GCC, then into your own GCC. We build, run and transfer.", link: { label: "Explore Launchpad", path: "/launchpad" }, rec: { title: "Start with an AI pod", badge: "Recommended", current: { label: "Hiring alone", value: "6+ months" }, proposed: { label: "With Launchpad", value: "Pod in weeks" }, reason: "Prove two use cases with a pod, then scale into a team without re-hiring." } },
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
    ],
    trust: TRUST,
    cta: { title: "Let's build something that runs.", sub: "Tell us what you're working on. An engineer replies within one working day." },
  },
  pages: [
    {
      slug: "ai-infrastructure",
      meta: { title: "AI Infrastructure — Pinaka Labs", description: "LLM deployment, RAG and data pipelines, MLOps, cloud and GPU setup, AI security and governance." },
      hero: { eyebrow: "AI Infrastructure", titleA: "Take AI from pilot", titleB: "to production.", intro: "We build the data, model and cloud foundations that let AI work reliably for real users — secure, observable and affordable.", primary: { label: "Book an AI infra assessment", path: "/contact" }, secondary: { label: "See the 8-week playbook", path: "/playbooks" } },
      blocks: [
        { type: "features", title: "What we build", cols: 4, items: [
          { icon: "zap", title: "Autonomous AI agents", text: "Agents that reason, decide and act across your systems — with governed actions and approvals." },
          { icon: "line-chart", title: "Data and intelligence", text: "Connect your data sources into insights, forecasts and recommendations." },
          { icon: "sparkles", title: "LLM and GenAI deployment", text: "Choose, host and integrate models — hosted APIs or open models in your cloud." },
          { icon: "database", title: "RAG and data pipelines", text: "Connect AI to your documents and systems with retrieval that stays accurate." },
          { icon: "workflow", title: "MLOps", text: "Versioning, evaluation, deployment and monitoring for every model." },
          { icon: "cloud", title: "GPU and cloud setup", text: "Right-sized infrastructure on AWS, Azure or GCP, with cost controls." },
          { icon: "shield", title: "Security and governance", text: "Access control, audit logs, data residency and usage policies." },
          { icon: "gauge", title: "Evaluation and guardrails", text: "Automated tests and safety checks before anything reaches users." },
        ] },
        { type: "pillars", title: "Assess → Design → Deploy → Operate", intro: "The same four steps for every AI system we build.", items: [
          { icon: "search", title: "Assess", text: "Use cases, data readiness, risks and cost." },
          { icon: "layers", title: "Design", text: "Reference architecture and success metrics." },
          { icon: "rocket", title: "Deploy", text: "Build, evaluate and roll out in stages." },
          { icon: "gauge", title: "Operate", text: "Monitor quality, cost and usage every week." },
        ] },
        { type: "checklist", title: "Sample playbook: pilot to production in 8 weeks", intro: "A sample plan showing how we'd take a typical internal AI assistant live.", items: ["Weeks 1–2: data audit and evaluation set", "Weeks 2–3: retrieval pipeline and access control", "Weeks 3–5: model choice, prompts and guardrails", "Weeks 5–6: pilot with one team", "Week 7: fixes from real usage", "Week 8: rollout, monitoring and handover"], aside: { title: "This is a sample plan", text: "Real timelines depend on your data and systems. The assessment gives you a plan for your case." } },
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
      hero: { eyebrow: "AI-Native ERP Data Platform", titleA: "AI-Native ERP Data Platform.", titleB: "Open-source. Scalable.", intro: "We select, implement and support an ERP data platform around your processes — with AI built in, not bolted on.", primary: { label: "Get an ERP fit check", path: "/contact" }, secondary: { label: "See the F&B rollout playbook", path: "/playbooks" } },
      blocks: [
        { type: "features", eyebrow: "Platform choices", title: "Open-source or enterprise.", intro: "We compare the realistic options for your processes, budget and growth — then implement the one that fits. No lock-in.", cols: 4, items: [
          { icon: "boxes", title: "Open-source core", text: "Own the licence, data and code." },
          { icon: "building", title: "Enterprise suite", text: "For complex, multi-entity operations." },
          { icon: "cloud", title: "Cloud or on-premise", text: "Run where your security requires." },
          { icon: "trending-up", title: "Scales with you", text: "From one company to a group." },
        ] },
        { type: "features", title: "What we do", intro: "Six workstreams, one accountable team. Each starts with a fixed scope.", cols: 3, items: [
          { icon: "compass", title: "Selection", text: "Compare options against your processes, budget and growth." },
          { icon: "rocket", title: "Implementation", text: "Phased rollout with training and adoption tracking." },
          { icon: "arrow-right-left", title: "Data migration", text: "Clean, reconcile and move masters and history." },
          { icon: "plug", title: "Integrations", text: "Store, POS, payments, shipping and Books, connected." },
          { icon: "sparkles", title: "AI add-ons", text: "Forecasting, document capture and assistants on your ERP data." },
          { icon: "wrench", title: "Support", text: "Fixes, changes and upgrades on a monthly retainer." },
        ] },
        { type: "industries", title: "Industries we know", intro: "The same ERP patterns, applied to how your business actually runs.", items: [
          { img: "packing", title: "D2C & e-commerce", text: "Marketplace orders, returns and multi-warehouse stock." },
          { img: "grocery", title: "Retail & FMCG", text: "Store-wise stock, transfers, POS and GST billing." },
          { img: "kitchen", title: "Food & beverage", text: "Central kitchen, recipe costing and outlet-wise P&L." },
          { img: "factoryFloor", title: "Manufacturing", text: "BOMs, production planning and quality." },
          { img: "warehouseBoxes", title: "Distribution", text: "Purchase, pricing tiers, credit control and routes." },
          { img: "laptopWork", title: "Professional services", text: "Project costing, timesheets and billing." },
        ] },
        { type: "faq", items: [
          { q: "We already have an ERP. Can you fix it?", a: "Yes. Many projects are rescues: we audit what's there, fix the biggest gaps and get the team using it." },
          { q: "Do you resell licences?", a: "We'll tell you the licence cost for each option. Where we can, you buy directly from the vendor." },
        ] },
      ],
      cta: { title: "Get an ERP fit check.", sub: "Find the right platform and plan before you spend on licences." },
    },
    {
      slug: "product",
      meta: { title: "Product — Pinaka Labs", description: "Product strategy, UX/UI, MVP builds, AI features and scale-up engineering." },
      hero: { eyebrow: "Product", titleA: "From idea", titleB: "to shipped product.", intro: "Strategy, design and engineering in one team — so the product you launch is the product your users need.", primary: { label: "Book a discovery sprint", path: "/contact" } },
      blocks: [
        { type: "features", title: "Product services", cols: 3, items: [
          { icon: "compass", title: "Product strategy", text: "Who it's for, what job it does and what to build first." },
          { icon: "layout", title: "UX and UI", text: "Flows, prototypes and a design system your team can extend." },
          { icon: "rocket", title: "MVP build", text: "Web and mobile apps, shipped in two-week sprints." },
          { icon: "sparkles", title: "AI features", text: "Assistants, search, summarisation and automation — evaluated properly." },
          { icon: "trending-up", title: "Scale-up engineering", text: "Performance, reliability and architecture for growth." },
          { icon: "users", title: "Dedicated squad", text: "A product team that works as part of yours." },
        ] },
        { type: "table", title: "Ways to work with us", columns: ["Engagement", "What you get", "Best for"], rows: [
          ["Discovery sprint", "User research, scope, prototype, estimate", "New ideas and unclear scope"],
          ["MVP build", "A launched product in phases", "A validated idea ready to build"],
          ["Dedicated squad", "PM, designer and engineers, monthly", "Ongoing product development"],
        ] },
        { type: "checklist", title: "What a discovery sprint delivers", items: ["Problem and user interviews summary", "Prioritised feature list", "Clickable prototype of core flows", "Architecture and tech choices", "Phased plan and estimate", "Risks and open questions"] },
      ],
      cta: { title: "Book a discovery sprint.", sub: "Two weeks to a clear scope, a prototype and an estimate." },
    },
    {
      slug: "launchpad",
      meta: { title: "Launchpad: AI Team & GCC Setup in India — Pinaka Labs", description: "Start with AI pods, grow into a nano GCC, then into your own GCC in India. Build, operate, transfer." },
      hero: { eyebrow: "Pinaka Launchpad", titleA: "Your AI capability in India —", titleB: "pods, nano GCCs, GCCs.", intro: "We hire, set up and run your team, then transfer it to you when you're ready. One partner from your first AI engineer to your own Global Capability Centre.", primary: { label: "Find your starting point", path: "/contact" }, secondary: { label: "How the handover works", path: "/how-we-work" } },
      blocks: [
        { type: "stages", title: "Pick your stage", intro: "Most companies start small and grow. You can move up a stage without re-hiring.", items: [
          { name: "AI Pods", size: "3–5 people", time: "A few weeks", message: "Test it", who: "For companies trying their first AI use cases.", includes: ["ML / LLM engineers", "Use-case audit", "First pilot in production"] },
          { name: "Nano GCCs", size: "10–30 people", time: "A few months", message: "Scale it", who: "For companies with proven use cases to scale.", includes: ["Engineers, data, MLOps, AI PM", "Platform and tooling", "Delivery management"] },
          { name: "GCCs", size: "50+ people, own entity", time: "Half a year", message: "Own it", who: "For global companies building an India centre.", includes: ["Entity, office, IT and security", "Leadership and team hiring", "Build-Operate-Transfer"] },
        ] },
        { type: "features", title: "What we handle at every stage", cols: 3, items: [
          { icon: "users", title: "Hiring and assessment", text: "ML, LLM, data and MLOps engineers and AI product managers — technically assessed." },
          { icon: "server", title: "AI infrastructure", text: "Models, cloud, data pipelines and MLOps, set up by Pinaka Labs.", path: "/ai-infrastructure" },
          { icon: "building", title: "GCC setup", text: "City choice, legal entity, tax and compliance, office, IT and security." },
          { icon: "calculator", title: "Payroll, HR and compliance", text: "Accounting, payroll and statutory compliance through Pinaka Books.", path: "books:/" },
          { icon: "bar-chart", title: "Delivery management", text: "Weekly reporting on output, quality and cost." },
          { icon: "globe", title: "Time-zone coverage", text: "Overlap hours agreed with your teams in the US, UK, EU or APAC." },
        ] },
        { type: "table", title: "Engagement models", columns: ["Model", "How it works", "Best for"], rows: [
          ["Build-Operate-Transfer", "We build and run it, then hand it over to you. No lock-in.", "Companies that want to own the centre"],
          ["Managed", "We run the team or centre on an ongoing basis.", "Companies that want output, not operations"],
          ["Advisory", "Strategy and setup guidance only.", "Companies with their own India team"],
        ] },
        { type: "steps", titleA: "Most GCCs add AI later.", highlight: "Yours starts with it.", intro: "Sample 12-month plan for an AI-first GCC.", items: [
          { title: "Strategy (month 1)", text: "Goals, roles, city, entity options and budget." },
          { title: "Setup (months 2–3)", text: "Entity, office, IT, security and payroll." },
          { title: "Hiring (months 3–6)", text: "Leadership first, then teams in waves." },
          { title: "Operate (months 6–12)", text: "Delivery, reporting and continuous improvement." },
          { title: "Transfer (when you're ready)", text: "People, contracts and systems move to your entity." },
        ] },
        { type: "faq", items: [
          { q: "What does a GCC cost?", a: "It depends on size, city and roles. We give you a line-by-line budget in the strategy phase." },
          { q: "Who employs the team?", a: "Pinaka during build and operate, then your own entity after transfer — on terms agreed at the start." },
          { q: "How is data kept secure?", a: "Team members work in your systems with your security policies, devices and access controls." },
          { q: "How does the handover work?", a: "A transfer plan agreed upfront covers people, contracts, systems and knowledge, with a fixed transfer fee." },
        ] },
      ],
      cta: { title: "Find your starting point.", sub: "A 30-minute call to choose between a pod, a team or a GCC." },
    },
    {
      slug: "playbooks",
      meta: { title: "Playbooks — Pinaka Labs", description: "Sample plans showing how Pinaka Labs approaches AI, ERP, product and GCC projects." },
      hero: { eyebrow: "Playbooks", titleA: "How we'd solve it.", titleB: "Step by step.", intro: "We're a new team, so instead of case studies we publish how we'd approach common problems. Every plan here is a sample." },
      blocks: [
        { type: "samples", title: "Sample plans", intro: "Real plans depend on your systems. Each sample shows the approach, timeline and team.", items: [
          { tag: "AI Infrastructure", title: "AI pilot → production", text: "8 weeks · 3 engineers · evaluation, guardrails, rollout.", lines: ["Data audit|Wk 1–2", "Retrieval pipeline|Wk 2–3", "Guardrails|Wk 3–5", "Rollout|Wk 8"] },
          { tag: "ERP", title: "Multi-outlet F&B ERP rollout", text: "Central kitchen, outlets, purchase and recipe costing on one ERP.", lines: ["Fit check|Wk 1–2", "Core setup|Wk 3–6", "Outlets live|Wk 7–10", "Recipe costing|Wk 11–12"] },
          { tag: "Product", title: "Marketplace MVP", text: "Discovery sprint to a launched MVP in phases.", lines: ["Discovery|2 wks", "Design|3 wks", "Build|8 wks", "Launch|Wk 13"] },
          { tag: "Launchpad", title: "90-day AI pod", text: "4-person pod takes two use cases from audit to production.", lines: ["Use-case audit|Days 1–15", "Pilot 1|Days 15–45", "Pilot 2|Days 45–75", "Production|Day 90"] },
          { tag: "Data", title: "One source of truth for sales", text: "Store, marketplace and ERP data in one warehouse with daily reports.", lines: ["Connectors|Wk 1–2", "Models|Wk 3–4", "Dashboards|Wk 5", "Handover|Wk 6"] },
        ] },
        { type: "callout", title: "Want a plan like this for your business?", text: "Tell us the problem. We'll send back a short plan with the approach, timeline and team.", cta: { label: "Get this plan for your business", path: "/contact" } },
      ],
    },
    {
      slug: "how-we-work",
      meta: { title: "How we work — Pinaka Labs", description: "Engagement models, team structure, reporting, security and pricing at Pinaka Labs." },
      hero: { eyebrow: "How we work", titleA: "Clear scope, weekly demos,", titleB: "no lock-in.", intro: "How we price, staff, report and protect your work — so there are no surprises." },
      blocks: [
        { type: "table", title: "Engagement models", columns: ["Model", "How it's priced", "Best for"], rows: [
          ["Project", "Fixed price per phase", "Clear scope with a defined end"],
          ["Dedicated team", "Monthly, per team member", "Ongoing roadmaps"],
          ["Retainer", "Monthly hours for support and changes", "Systems already live"],
          ["Build-Operate-Transfer", "Setup, monthly run and transfer fees", "AI teams and GCCs via Launchpad"],
        ] },
        { type: "features", title: "What to expect", cols: 3, items: [
          { icon: "users", title: "A named lead", text: "One person accountable for delivery, plus the specialists you need." },
          { icon: "calendar", title: "Weekly rhythm", text: "A weekly update and a live demo every sprint." },
          { icon: "bar-chart", title: "Transparent reporting", text: "Progress, budget and risks in one shared view." },
          { icon: "lock", title: "Security and IP", text: "NDA by default. You own the code and documents we produce." },
          { icon: "target", title: "Fixed-price first step", text: "An assessment or pilot before any larger commitment." },
          { icon: "handshake", title: "No lock-in", text: "Full documentation and a clean handover whenever you want it." },
        ] },
        { type: "related", title: "Need more than tech?", items: [
          { site: "books", title: "Finance operations for your new systems", text: "Bookkeeping and reporting that plug into your ERP.", path: "/" },
          { site: "shop", title: "A commerce platform that connects", text: "Online, store and F&B on one stock count.", path: "/" },
          { site: "studio", title: "Marketing on real revenue data", text: "Performance marketing that reads your actual sales.", path: "/" },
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
