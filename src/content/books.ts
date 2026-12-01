import type { SiteContent } from "./types";
import { F, TRUST } from "./shared";

const healthForm = {
  type: "form" as const,
  title: "Get your free books health-check",
  intro: "Tell us about your business. We'll review your books and send a written health-check.",
  subject: "Pinaka Books health-check",
  submit: "Request my health-check",
  aside: ["Written report on gaps and risks", "Compliance check: GST and TDS", "What a clean monthly close would take", "Strictly confidential, NDA on request"],
  fields: [F.name, F.email, F.company, F.phone,
    { name: "business_type", label: "Business type", type: "select" as const, options: ["D2C", "Retail", "F&B", "Startup / SaaS", "Services", "GCC / subsidiary", "Other"], required: true },
    { name: "revenue", label: "Annual revenue", type: "select" as const, options: ["Under ₹1 Cr", "₹1–10 Cr", "₹10–50 Cr", "₹50 Cr+"] },
    { name: "tool", label: "Current accounting tool", type: "select" as const, options: ["Tally", "Zoho Books", "QuickBooks", "Xero", "Excel", "Other"] },
    { name: "message", label: "Main problems today", type: "textarea" as const }],
};

export const books: SiteContent = {
  home: {
    meta: { title: "Pinaka Books: Bookkeeping, FP&A & Virtual CFO", description: "Monthly bookkeeping, finance and accounting, FP&A and a virtual CFO for growing Indian businesses. Books closed on time, every month." },
    hero: {
      eyebrow: "Pinaka Books",
      titleA: "Clean books, clear numbers,",
      titleB: "CFO-level decisions.",
      intro: "Bookkeeping, compliance, monthly MIS and a virtual CFO — from one team that closes your books on a fixed date every month.",
      card: { kind: "checklist", prompt: "Close my books for November.", title: "November close — on track for the 5th.", items: ["Bank and card statements reconciled", "Sales matched to payment gateway", "GST and TDS entries checked", "Payables and receivables updated", "MIS pack ready for review"] },
      secondary: { label: "See sample reports", path: "/sample-reports" },
    },
    marquee: { label: "Accounting tools we work in", items: ["Tally Prime", "Zoho Books", "QuickBooks", "Xero", "Microsoft Excel", "Google Sheets", "Razorpay", "RazorpayX Payroll", "GST portal", "TRACES", "Pinaka Shop", "Odoo"] },
    problem: {
      eyebrow: "For founders, owners and finance heads",
      title: "Stop running the business on last quarter's numbers.",
      intro: "Late books mean late decisions, compliance scares and hard questions from investors you can't answer.",
      steps: [
        { title: "Your books are always late.", text: "Last month closes around the 20th — if it closes at all.", visual: { kind: "chart-down", label: "Days to close the month" } },
        { title: "A GST notice arrives.", text: "Mismatches between returns and books surface months later.", visual: { kind: "compare", title: "GST check: October", rows: [{ label: "Sales in books", value: "₹42.6L", tone: "up" }, { label: "Sales in GSTR-1", value: "₹40.1L", tone: "watch" }, { label: "Difference", value: "₹2.5L", tone: "down" }] } },
        { title: "There's no monthly MIS.", text: "Nobody can say which product, store or outlet actually makes money.", visual: { kind: "list", title: "Questions without answers", rows: ["Which outlet is profitable?", "What's our real food cost?", "How many months of runway?"] } },
        { title: "An investor asks for numbers.", text: "And it takes three weeks and two consultants to answer.", visual: { kind: "chat", lines: ["Can you share last quarter's P&L and burn?", "We'll get back to you.", "By Friday?", "We'll try."] } },
      ],
    },
    pillars: {
      titleA: "With Pinaka Books, your finance",
      highlight: "runs on a calendar, not on panic.",
      intro: "The same four steps every month — so numbers arrive on time and decisions don't wait.",
      items: [
        { icon: "receipt", title: "Record", text: "Every transaction captured, categorised and matched.", path: "/bookkeeping" },
        { icon: "check", title: "Close", text: "Books closed by a fixed date with compliance checked.", path: "/finance-accounting" },
        { icon: "file-bar-chart", title: "Report", text: "A monthly MIS pack: P&L, cash and unit economics.", path: "/fpa" },
        { icon: "compass", title: "Advise", text: "A virtual CFO to turn numbers into decisions.", path: "/virtual-cfo" },
      ],
    },
    tabs: {
      eyebrow: "Services",
      title: "Grow into the finance function you need.",
      intro: "Start with bookkeeping. Add compliance, planning and a CFO as you grow.",
      items: [
        { label: "Bookkeeping", icon: "book-open", title: "Books closed on time, every month.", text: "Entries, bank and card reconciliation, payables and receivables, expenses and payroll entries.", link: { label: "Bookkeeping", path: "/bookkeeping" }, rec: { title: "Automate bank feeds", badge: "Quick win", current: { label: "Statements collected", value: "Monthly PDFs" }, proposed: { label: "Proposed", value: "Daily bank feed" }, reason: "Daily feeds remove the biggest delay in the monthly close." } },
        { label: "F&A", icon: "calculator", title: "Finance operations, handled.", text: "Month-end close, GST and TDS compliance support, vendor payments, invoicing and collections.", link: { label: "Finance & accounting", path: "/finance-accounting" }, rec: { title: "Chase overdue invoices", badge: "Action", current: { label: "Receivables over 60 days", value: "₹8.4L" }, proposed: { label: "Target in 30 days", value: "₹3.0L" }, reason: "Automated reminders at 7, 15 and 30 days, then a call. Sample data." } },
        { label: "FP&A", icon: "line-chart", title: "Plans and reports you can act on.", text: "Budgets, rolling forecasts, MIS dashboards, unit economics and investor reporting.", link: { label: "FP&A", path: "/fpa" }, rec: { title: "Close a loss-making outlet?", badge: "Analysis", current: { label: "Outlet 3 contribution (6 mo.)", value: "−₹1.2L / mo" }, proposed: { label: "Option", value: "Fix rent or exit" }, reason: "Food cost is in line; rent is 22% of sales. Renegotiate before exiting. Sample data." } },
        { label: "Virtual CFO", icon: "briefcase", title: "Senior finance leadership, part-time.", text: "Strategy, cash management, fundraising support, board decks and a finance team that scales.", link: { label: "Virtual CFO", path: "/virtual-cfo" }, rec: { title: "Extend runway before raising", badge: "CFO view", current: { label: "Runway at current burn", value: "9 months" }, proposed: { label: "With 3 changes", value: "14 months" }, reason: "Raise from strength: cut two tools, renegotiate one vendor, tighten collections. Sample data." } },
      ],
    },
    diagram: {
      titleA: "Your bank, your returns and your sales tell different stories.",
      titleB: "We make them agree.",
      intro: "Bank, GST and sales data reconciled into one set of numbers — every month, on the same date.",
      center: "One set of numbers",
      inputs: ["Bank", "GST", "Sales"],
      cards: [
        { icon: "check", title: "Books you can trust", text: "Every account reconciled before the month is closed.", path: "/bookkeeping" },
        { icon: "shield", title: "Compliance on time", text: "GST and TDS checked against your books every month.", path: "/finance-accounting" },
        { icon: "file-bar-chart", title: "Monthly MIS", text: "P&L, cash and unit economics on a few pages.", path: "/sample-reports" },
        { icon: "compass", title: "Decisions, not data", text: "A CFO view on what the numbers mean for you.", path: "/virtual-cfo" },
      ],
      primary: { label: "Get a free health-check", path: "/health-check" },
      secondary: { label: "See sample reports", path: "/sample-reports" },
    },
    steps: {
      titleA: "A fixed monthly calendar,",
      highlight: "so nothing is a surprise.",
      intro: "The same rhythm every month. Your first month is a paid pilot.",
      items: [
        { title: "Documents in (days 1–2).", text: "Bank feeds run automatically; we collect the rest through a simple checklist." },
        { title: "Books closed (by day 5).", text: "Every account reconciled and compliance entries checked." },
        { title: "MIS delivered (by day 7).", text: "Your monthly pack: P&L, cash, receivables and unit economics." },
        { title: "Review call.", text: "Thirty minutes on what changed and what to do about it." },
      ],
    },
    proof: {
      eyebrow: "Sample reports",
      title: "See what you get before you sign.",
      intro: "Every report here uses dummy data and is labelled as a sample.",
      items: [
        { tag: "Sample", title: "Monthly MIS pack", text: "P&L, cash flow, receivables and key ratios.", path: "/sample-reports" },
        { tag: "Sample", title: "Outlet-wise P&L for F&B", text: "Sales, food cost, rent and contribution by outlet.", path: "/sample-reports" },
        { tag: "Sample", title: "Investor update", text: "Revenue, burn, runway and milestones on one page.", path: "/sample-reports" },
      ],
      link: { label: "All sample reports", path: "/sample-reports" },
    },
    faq: [
      { q: "Which accounting software do you use?", a: "Yours. We work in Tally, Zoho Books, QuickBooks and Xero, and can help you move if needed." },
      { q: "Do you file GST and TDS returns?", a: "We prepare and check everything for filing. Where a qualified professional must sign or file, we coordinate with your CA or ours." },
      { q: "How do you keep our data confidential?", a: "NDA by default, named access only, and your data deleted when we part ways." },
      { q: "How is pricing set?", a: "By monthly transaction volume or revenue band, agreed upfront. Your first month is a paid pilot." },
    ],
    trust: TRUST,
    cta: { title: "Close your books on time, every month.", sub: "Start with a free books health-check. Strictly confidential." },
  },
  pages: [
    {
      slug: "bookkeeping",
      meta: { title: "Bookkeeping — Pinaka Books", description: "Monthly bookkeeping: entries, reconciliation, payables, receivables and payroll entries, closed by a fixed date." },
      hero: { eyebrow: "Bookkeeping", titleA: "Books closed on time,", titleB: "every month.", intro: "Every transaction recorded, every account reconciled, and your books closed by a fixed date.", primary: { label: "Get a free books health-check", path: "/health-check" } },
      blocks: [
        { type: "checklist", title: "Included every month", items: ["Sales, purchase and expense entries", "Bank and card reconciliation", "Payment gateway and marketplace settlements", "Payables and receivables ledgers", "Payroll entries", "Fixed assets and depreciation"], aside: { title: "Fixed close date", text: "Documents in by day 2, books closed by day 5 — agreed in writing." } },
        { type: "features", title: "Monthly deliverables", cols: 3, items: [
          { icon: "file-bar-chart", title: "Profit and loss", text: "By month, with comparison to the previous month." },
          { icon: "scale", title: "Balance sheet", text: "Every balance reconciled and explained." },
          { icon: "wallet", title: "Cash flow", text: "Where cash came from and where it went." },
        ] },
        { type: "features", title: "Tools", cols: 4, items: [
          { icon: "book-open", title: "Tally", text: "Tally Prime, on your licence." },
          { icon: "book-open", title: "Zoho Books", text: "Including bank feeds and automation." },
          { icon: "book-open", title: "QuickBooks", text: "For companies on QuickBooks." },
          { icon: "book-open", title: "Xero", text: "For companies on Xero." },
        ] },
        { type: "faq", items: [
          { q: "We're months behind. Can you catch up?", a: "Yes. We quote a one-time catch-up, then move to the monthly calendar." },
          { q: "Do we need to change software?", a: "No. We work in what you use today." },
        ] },
      ],
    },
    {
      slug: "finance-accounting",
      meta: { title: "Finance & Accounting — Pinaka Books", description: "Month-end close, GST and TDS compliance support, payments, invoicing, collections and audit support." },
      hero: { eyebrow: "Finance & accounting", titleA: "Finance operations,", titleB: "handled end to end.", intro: "From the month-end close to vendor payments and collections — run on a calendar with clear owners.", primary: { label: "Get a free books health-check", path: "/health-check" } },
      blocks: [
        { type: "features", title: "What we run", cols: 3, items: [
          { icon: "calendar", title: "Month-end close", text: "Accruals, provisions and reconciliations on schedule." },
          { icon: "shield", title: "GST and TDS support", text: "Returns prepared and checked against your books." },
          { icon: "wallet", title: "Vendor payments", text: "Payment runs prepared for your approval." },
          { icon: "receipt", title: "Invoicing and collections", text: "Invoices out on time; overdue accounts followed up." },
          { icon: "file", title: "Audit support", text: "Schedules and documents ready for your auditors." },
          { icon: "lock", title: "Internal controls", text: "Approval rules and checks that prevent leakage." },
        ] },
        { type: "table", title: "Monthly compliance calendar", intro: "A typical month. Dates follow current statutory due dates and are confirmed for your business.", columns: ["When", "What"], rows: [
          ["Days 1–2", "Documents collected, bank feeds reviewed"],
          ["By day 5", "Books closed"],
          ["By TDS due date", "TDS computed and payment prepared"],
          ["By GSTR-1 due date", "Outward supplies reconciled and return prepared"],
          ["By GSTR-3B due date", "Input credit matched and return prepared"],
          ["By day 7", "MIS pack delivered"],
        ], note: "Statutory filing is completed by a qualified professional where required." },
      ],
    },
    {
      slug: "fpa",
      meta: { title: "FP&A — Pinaka Books", description: "Budgets, rolling forecasts, MIS dashboards, unit economics, scenario models and investor reporting." },
      hero: { eyebrow: "FP&A", titleA: "Plans and reports", titleB: "you can act on.", intro: "Budgets, forecasts and unit economics that show what's working — and what to do next.", primary: { label: "See sample reports", path: "/sample-reports" } },
      blocks: [
        { type: "features", title: "What we build", cols: 3, items: [
          { icon: "calendar", title: "Budgets", text: "An annual plan by month, department and channel." },
          { icon: "line-chart", title: "Rolling forecasts", text: "Updated monthly as actuals come in." },
          { icon: "bar-chart", title: "MIS dashboards", text: "The numbers that matter, on a few pages." },
          { icon: "calculator", title: "Unit economics", text: "Contribution margin by product, channel or outlet." },
          { icon: "layers", title: "Scenario models", text: "What happens if prices, costs or growth change." },
          { icon: "file-bar-chart", title: "Investor reporting", text: "Monthly updates and board-ready numbers." },
        ] },
        { type: "callout", title: "See a sample dashboard", text: "Dummy data, real structure — exactly what you'd get each month.", cta: { label: "View sample reports", path: "/sample-reports" } },
      ],
    },
    {
      slug: "virtual-cfo",
      meta: { title: "Virtual CFO — Pinaka Books", description: "Part-time CFO for growing and fundraising companies: strategy, cash, fundraising, board decks and finance teams." },
      hero: { eyebrow: "Virtual CFO", titleA: "Senior finance leadership,", titleB: "a few days a month.", intro: "For growing and fundraising companies that need CFO judgement before they need a full-time CFO.", primary: { label: "Book a CFO call", path: "/health-check" } },
      blocks: [
        { type: "features", title: "What your CFO does", cols: 3, items: [
          { icon: "compass", title: "Strategy", text: "Pricing, margins and where to invest next." },
          { icon: "wallet", title: "Cash management", text: "Runway, working capital and cash planning." },
          { icon: "rocket", title: "Fundraising", text: "Models, data room and due diligence support." },
          { icon: "file-bar-chart", title: "Board decks", text: "Monthly and quarterly board reporting." },
          { icon: "users", title: "Finance team", text: "Hiring and building your in-house team." },
          { icon: "landmark", title: "Banks and lenders", text: "Credit lines and banking relationships." },
        ] },
        { type: "checklist", title: "Sample first 90 days", items: ["Weeks 1–2: books and controls review", "Weeks 2–4: 13-week cash forecast", "Month 2: budget and unit economics", "Month 2: board reporting pack", "Month 3: fundraising or lender readiness", "Ongoing: monthly review with founders"], aside: { title: "Engagement", text: "Typically 2–6 days a month, agreed upfront. CFO profiles are shared on the first call." } },
      ],
      cta: { title: "Book a CFO call.", sub: "Thirty minutes to see whether a virtual CFO is right for you now." },
    },
    {
      slug: "pricing",
      meta: { title: "Pricing — Pinaka Books", description: "Essentials, Growth and Scale packages by monthly transactions or revenue, plus a virtual CFO add-on." },
      hero: { eyebrow: "Pricing", titleA: "Priced by size,", titleB: "agreed upfront.", intro: "Packages by monthly transaction volume or revenue band. Founding clients get launch pricing and a paid first-month pilot.", primary: { label: "Get a free books health-check", path: "/health-check" } },
      blocks: [
        { type: "pricing", title: "Packages", note: "Your price is confirmed after the free health-check. Taxes extra.", plans: [
          { name: "Essentials", price: "Custom quote", note: "Bookkeeping", features: ["Monthly bookkeeping", "Bank and card reconciliation", "P&L, balance sheet, cash flow", "Fixed close date"], cta: { label: "Get a health-check", path: "/health-check" } },
          { name: "Growth", price: "Custom quote", note: "Essentials plus F&A and compliance", features: ["Everything in Essentials", "GST and TDS support", "Payables and collections", "Monthly MIS pack"], cta: { label: "Get a health-check", path: "/health-check" }, featured: true },
          { name: "Scale", price: "Custom quote", note: "Growth plus FP&A", features: ["Everything in Growth", "Budgets and forecasts", "Unit economics", "Investor reporting"], cta: { label: "Get a health-check", path: "/health-check" } },
          { name: "Virtual CFO", price: "Add-on", note: "On any package", features: ["2–6 days a month", "Strategy and cash", "Fundraising support", "Board decks"], cta: { label: "Book a CFO call", path: "/virtual-cfo" } },
        ] },
        { type: "faq", items: [
          { q: "How is the price decided?", a: "By monthly transaction volume or revenue band, and the services you choose. It's fixed for the year." },
          { q: "What's the paid pilot?", a: "Your first month at the agreed price, with no commitment beyond it." },
        ] },
      ],
    },
    {
      slug: "industries",
      meta: { title: "Industries — Pinaka Books", description: "Finance for D2C, retail, F&B, startups and GCCs." },
      hero: { eyebrow: "Industries", titleA: "Finance that speaks", titleB: "your industry's language.", intro: "The reports and reconciliations each kind of business actually needs." },
      blocks: [
        { type: "features", title: "Who we work with", cols: 3, items: [
          { icon: "shopping-bag", title: "D2C", text: "Marketplace and payment-gateway reconciliation, returns and contribution margin by channel." },
          { icon: "store", title: "Retail", text: "Store-wise P&L, stock valuation and GST across locations." },
          { icon: "utensils", title: "F&B", text: "Outlet-wise P&L, food cost and aggregator settlements." },
          { icon: "rocket", title: "Startups", text: "Investor-ready books, burn and runway, and due diligence." },
          { icon: "building", title: "GCCs and subsidiaries", text: "Statutory compliance, payroll and group reporting.", path: "labs:/launchpad" },
          { icon: "briefcase", title: "Services", text: "Project profitability, billing and collections." },
        ] },
      ],
    },
    {
      slug: "sample-reports",
      meta: { title: "Sample reports — Pinaka Books", description: "Sample MIS, P&L, outlet-wise P&L, investor update and board pack with dummy data." },
      hero: { eyebrow: "Sample reports", titleA: "See the output", titleB: "before you buy.", intro: "Every report below uses dummy data and is labelled as a sample. This is what you'd receive each month." },
      blocks: [
        { type: "samples", title: "Reports", items: [
          { tag: "Monthly", title: "MIS pack", text: "P&L, cash, receivables and key ratios on a few pages.", lines: ["Revenue|₹1.24 Cr", "Gross margin|41%", "EBITDA|₹9.8L", "Cash|₹62L"] },
          { tag: "Monthly", title: "P&L and cash flow", text: "This month vs last month and vs budget.", lines: ["Revenue vs budget|+6%", "Opex vs budget|−3%", "Operating cash|₹14L", "Free cash|₹8L"] },
          { tag: "F&B", title: "Outlet-wise P&L", text: "Sales, food cost, rent and contribution by outlet.", lines: ["Outlet 1|+₹3.1L", "Outlet 2|+₹1.8L", "Outlet 3|−₹1.2L", "Food cost|31%"] },
          { tag: "Startups", title: "Investor update", text: "Revenue, burn, runway and milestones on one page.", lines: ["MRR|₹18L", "Net burn|₹22L", "Runway|14 months", "Headcount|26"] },
          { tag: "Quarterly", title: "Board pack", text: "Performance, cash, risks and decisions needed.", lines: ["Quarter revenue|₹3.7 Cr", "vs plan|+4%", "Cash runway|14 months", "Decisions|3"] },
          { tag: "Compliance", title: "Compliance tracker", text: "Every filing, due date and status for the month.", lines: ["GSTR-1|Ready", "GSTR-3B|Ready", "TDS|Paid", "PF / ESI|Paid"] },
        ] },
        { type: "callout", title: "Get these for your business", text: "Start with a free books health-check.", cta: { label: "Get a free health-check", path: "/health-check" } },
      ],
    },
    {
      slug: "health-check",
      meta: { title: "Free books health-check — Pinaka Books", description: "A free, confidential review of your books, compliance and monthly close." },
      hero: { eyebrow: "Free health-check", titleA: "How healthy are your books?", titleB: "Find out for free.", intro: "We review your books and compliance, and send a written report on gaps, risks and what a clean monthly close would take." },
      blocks: [healthForm],
    },
  ],
};
