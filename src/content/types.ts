import type { SiteKey } from "@/lib/sites";

export type Link = { label: string; path: string };

export type Feature = { icon: string; title: string; text: string; path?: string };

export type HeroCard =
  | { kind: "chat"; prompt: string; title: string; items: string[] }
  | { kind: "checklist"; prompt: string; title: string; items: string[] }
  | { kind: "orders"; title: string; rows: { channel: string; item: string; amount: string; status: string }[] }
  | { kind: "creatives"; title: string; variants: { name: string; ctr: number }[] }
  | { kind: "tiles"; title: string; items: { name: string; text: string; site: SiteKey }[] };

export type ProblemVisual =
  | { kind: "chart-down"; label: string }
  | { kind: "compare"; title: string; rows: { label: string; value: string; tone: "up" | "down" | "watch" }[] }
  | { kind: "chat"; lines: string[] }
  | { kind: "list"; title: string; rows: string[] };

export type Recommendation = {
  title: string;
  badge: string;
  current: { label: string; value: string };
  proposed: { label: string; value: string };
  reason: string;
};

export type HomeContent = {
  meta: { title: string; description: string };
  hero: { eyebrow?: string; titleA: string; titleB: string; intro: string; card: HeroCard; secondary?: Link };
  marquee: { label: string; items: string[] };
  problem: { eyebrow: string; title: string; intro: string; steps: { title: string; text: string; visual: ProblemVisual }[] };
  pillars: { titleA: string; highlight: string; titleB?: string; intro: string; items: Feature[] };
  tabs: { eyebrow: string; title: string; intro: string; items: { label: string; icon: string; title: string; text: string; link: Link; rec: Recommendation }[] };
  diagram: { titleA: string; titleB: string; intro: string; center: string; inputs: string[]; cards: Feature[]; primary: Link; secondary: Link };
  steps: { titleA: string; highlight: string; intro: string; items: { title: string; text: string }[] };
  proof: { eyebrow: string; title: string; intro: string; items: { tag: string; title: string; text: string; path: string }[]; link: Link };
  faq: { q: string; a: string }[];
  trust: Feature[];
  cta: { title: string; sub: string };
};

export type Block =
  | { type: "features"; eyebrow?: string; title: string; intro?: string; items: Feature[]; cols?: 2 | 3 | 4; tone?: "paper" | "sand" }
  | { type: "industries"; title: string; intro?: string; items: { icon?: string; img?: import("./images").ImgKey; title: string; text: string }[] }
  | { type: "engagements"; title: string; intro?: string; note?: string; items: { name: string; price: string; bestFor: string; text?: string; icon: string; tag?: string; featured?: boolean }[] }
  | { type: "pillars"; title: string; intro?: string; items: Feature[] }
  | { type: "steps"; titleA: string; highlight: string; intro?: string; items: { title: string; text: string }[] }
  | { type: "chevrons"; title: string; intro?: string; items: { title: string; text: string }[] }
  | { type: "checklist"; title: string; intro?: string; items: string[]; aside?: { title: string; text: string } }
  | { type: "table"; title: string; intro?: string; columns: string[]; rows: string[][]; note?: string }
  | { type: "pricing"; title: string; intro?: string; cols?: 2 | 4; plans: { name: string; price: string; priceUsd?: string; period?: string; note: string; features: string[]; cta: Link; featured?: boolean; badge?: string }[]; custom?: { title: string; text: string; cta: Link }; addons?: { name: string; text: string; tag: string }[]; note?: string; talk?: Link }
  | { type: "faq"; title?: string; items: { q: string; a: string }[] }
  | { type: "experts" }
  | { type: "form"; title: string; intro: string; fields: FormField[]; submit: string; aside: string[]; subject: string }
  | { type: "contact"; title: string; intro?: string; subject?: string }
  | { type: "stages"; title: string; intro?: string; items: { name: string; size: string; time: string; message: string; who: string; includes: string[] }[] }
  | { type: "samples"; title: string; intro?: string; items: { tag: string; title: string; text: string; lines?: string[] }[] }
  | { type: "timeline"; title?: string; intro?: string; cta?: Link; items: { name: string; meta: string; stages: { label: string; start: number; end: number; tone?: "ice" | "mint" | "night" }[] }[] }
  | { type: "directory"; title: string; intro?: string; groups: { category: string; items: { name: string; status: "live" | "soon"; note?: string }[] }[] }
  | { type: "callout"; title: string; text: string; cta: Link }
  | { type: "prose"; title: string; paragraphs: string[] }
  | { type: "related"; title: string; items: { site: SiteKey; title: string; text: string; path: string }[] };

export type FormField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "url" | "select" | "textarea";
  options?: string[];
  required?: boolean;
};

export type PageContent = {
  slug: string;
  meta: { title: string; description: string };
  hero: { eyebrow: string; titleA: string; titleB: string; intro: string; primary?: Link; secondary?: Link; image?: import("./images").ImgKey; chips?: Chip[] };
  blocks: Block[];
  cta?: { title: string; sub: string };
};

export type SiteContent = {
  home: HomeContent;
  pages: PageContent[];
};

export type Chip = { icon: string; label: string; sub: string };

export type Spotlight = {
  eyebrow: string;
  title: string;
  text: string;
  points: string[];
  img: import("./images").ImgKey;
  chip: Chip;
  cta: Link;
};

export type SiteExtras = {
  heroImage: import("./images").ImgKey;
  heroChips: Chip[];
  flow: { eyebrow: string; title: string; intro: string; nodes: { icon: string; label: string; sub: string }[] };
  industries: { eyebrow: string; title: string; intro: string; items: { icon?: string; img?: import("./images").ImgKey; title: string; text: string; path?: string }[] };
  spotlights: Spotlight[];
  pageImages: import("./images").ImgKey[];
  showcase?: { eyebrow: string; title: string; intro: string; items: { site: SiteKey; img: import("./images").ImgKey; title: string; text: string; path: string; icon: string }[] };
};
