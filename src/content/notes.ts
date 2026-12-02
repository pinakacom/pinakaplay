import type { BusinessSite } from "@/lib/sites";

export type NoteArticle = {
  id: string;
  title: string;
  paragraphs: string[];
  source: { label: string; slug: string };
};

export type NotesContent = {
  title: string;
  intro: string;
  articles: NoteArticle[];
};

export const NOTES: Record<BusinessSite, NotesContent> = {
  shop: {
    title: "Notes from the counter.",
    intro: "Short field notes on running a store, a counter and a warehouse on one system. Written by the team that builds it.",
    articles: [
      {
        id: "marketplace-only",
        title: "The real cost of a marketplace-only stack",
        paragraphs: [
          "Marketplaces are a good acquisition channel and a poor operating system. Once a brand adds its own store, a counter and a warehouse, the same order has to be entered, reconciled and reported in three places. The cost is not the subscription; it is the hours spent matching stock and settlements.",
          "The fix is usually unglamorous: one catalogue, one stock pool and one order record, with the marketplace treated as a channel rather than the source of truth. That is the case for an all-in-one commerce platform, even if the marketplace still brings most of the traffic.",
        ],
        source: { label: "Ecommerce platform", slug: "ecommerce-platform" },
      },
      {
        id: "cod-returns",
        title: "COD returns: the number to watch",
        paragraphs: [
          "Cash on delivery looks like a conversion win until the returns arrive. The number that matters is not the COD share; it is the return-to-origin rate by pincode, product and first-time buyer. A small change in verification can move it more than a discount.",
          "Verify risky first-time orders, keep the delivery promise honest and reconcile COD settlements daily. The POS and the storefront should share the same customer history, or the same buyer looks new on every channel.",
        ],
        source: { label: "POS software", slug: "pos-software" },
      },
      {
        id: "shared-stock",
        title: "What changes when POS and the website share stock",
        paragraphs: [
          "Most overselling is not a demand problem; it is a timing problem. The website sells the last unit while the counter is still holding it. Sharing one stock pool removes the gap, but only if returns, transfers and offline bills post to the same ledger.",
          "Start with one location, one warehouse and one marketplace. Get the daily reconciliation right before adding more stores. The operational win is boring and compounding: fewer cancellations, fewer manual corrections, cleaner reports.",
        ],
        source: { label: "Ecommerce platform", slug: "ecommerce-platform" },
      },
    ],
  },
  studio: {
    title: "Notes from the studio.",
    intro: "Short notes on creative volume, hooks and measurement. What we see across D2C, retail and food brands.",
    articles: [
      {
        id: "hooks-not-volume",
        title: "Volume is not the problem; hooks are",
        paragraphs: [
          "More variants do not fix a weak first three seconds. The useful unit is a hook, not an ad. Write and rank the openings first, then produce the formats around the few that hold attention.",
          "A practical cadence: twelve hooks, four concepts, two edits per concept. Test small, keep the winners and retire the rest quickly. AI helps with the volume; the hook map is still a human editorial decision.",
        ],
        source: { label: "UGC ads", slug: "ugc-ads" },
      },
      {
        id: "roas-vs-revenue",
        title: "Why platform ROAS and store revenue disagree",
        paragraphs: [
          "Platform-reported ROAS is a walled-garden number. It does not see returns, COD failures, marketplace fees or repeat purchases that happen off-platform. A campaign can look profitable and still lose money.",
          "Measure against store revenue and contribution margin, with GA4 and the order record as the source. Use platform numbers for optimisation, not for the P&L. The gap is usually the most useful conversation of the month.",
        ],
        source: { label: "Performance marketing", slug: "performance-marketing" },
      },
      {
        id: "creative-cadence",
        title: "A monthly creative cadence for a small team",
        paragraphs: [
          "A small brand does not need a studio; it needs a repeatable month. One shoot day, a bank of hooks, a set of edits and a review before anything ships. The same assets feed ads, organic and the store.",
          "Keep the brand kit and the approved examples in one place. The bottleneck is rarely production; it is approval and briefing. Fix those two and the monthly volume becomes predictable.",
        ],
        source: { label: "AI content production", slug: "ai-content-production" },
      },
    ],
  },
  books: {
    title: "Notes from the close.",
    intro: "Short notes on clean books, cash and the reports founders actually use.",
    articles: [
      {
        id: "close-calendar",
        title: "A close calendar that survives a busy month",
        paragraphs: [
          "A close is a sequence, not a deadline. Bank feeds, gateway settlements, marketplace reports and bills each arrive on a different day. Put them on a calendar and the month-end panic disappears.",
          "The useful target is a first draft by day five and a reviewed close by day ten. Anything later and the numbers arrive too late to change a decision. A named reviewer is the difference between data entry and books you can use.",
        ],
        source: { label: "Bookkeeping services", slug: "bookkeeping-services" },
      },
      {
        id: "vcfo-month",
        title: "What a virtual CFO actually does each month",
        paragraphs: [
          "The deliverable is not a dashboard; it is a decision. A useful monthly pack shows cash, runway, contribution margin and the two or three variances that need a response.",
          "The call should end with owners and dates. If the same issue appears three months running, the problem is usually a process or a pricing decision, not the report.",
        ],
        source: { label: "Virtual CFO", slug: "virtual-cfo-services" },
      },
      {
        id: "tax-map",
        title: "GST, VAT and sales tax: one map for founders",
        paragraphs: [
          "The names differ, the principle is similar: record the tax on each sale and purchase, keep the evidence and file on time. The detail changes by country, and the penalties are local.",
          "Build the records once, in the system that produces the invoice. A clean tax trail is cheaper than a reconstruction at year end, wherever you file.",
        ],
        source: { label: "Bookkeeping in India", slug: "bookkeeping-india" },
      },
    ],
  },
  labs: {
    title: "Notes from production.",
    intro: "Short notes on moving AI and ERP from a demo to a system that runs.",
    articles: [
      {
        id: "pilot-stall",
        title: "Why AI pilots stall before production",
        paragraphs: [
          "The demo works because the data is clean and the questions are known. Production adds messy documents, permissions, cost limits and users who ask something else. The model is rarely the first failure.",
          "Start with the data path, the evaluation set and the access model. If those are not owned by someone, the pilot will not survive contact with a real team. Guardrails are part of the build, not a later ticket.",
        ],
        source: { label: "AI consulting", slug: "ai-consulting" },
      },
      {
        id: "erp-fit",
        title: "Open-source vs enterprise ERP: the fit-check questions",
        paragraphs: [
          "The honest comparison is not licence cost; it is fit, change cost and who can support it in year three. Open-source wins on ownership and flexibility; enterprise wins on breadth and pre-built local compliance.",
          "Run the same five processes through both: purchase, stock, billing, reporting and approvals. The platform that needs the fewest workarounds usually wins, regardless of the logo.",
        ],
        source: { label: "ERP implementation", slug: "erp-implementation" },
      },
      {
        id: "pod-handover",
        title: "What a 90-day AI pod should hand over",
        paragraphs: [
          "A pod that leaves behind only a demo has failed. The handover is the product: code, evaluation data, runbooks, cost controls and a named owner on your side.",
          "Two use cases in production are enough for a first pod. The goal is not a transformation programme; it is a repeatable path your team can run without the pod in the room.",
        ],
        source: { label: "AI pod", slug: "ai-pod" },
      },
    ],
  },
};
