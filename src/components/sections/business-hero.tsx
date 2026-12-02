import type { ReactNode } from "react";
import { SITES, type SiteKey } from "@/lib/sites";
import { detailAccent } from "@/lib/detail-accents";
import { Icon } from "../Icon";
import { LeadInline } from "../forms/LeadInline";

/**
 * Business hero, built to the Pinaka Play style and graphic guide.
 *
 * One main colour per page, everything else navy/grey. Text is kept to the guide's minimum:
 * eyebrow, two-line headline, one-line subtitle, one form, three icon chips. The mockup and
 * the icons carry the rest.
 */

/** Deep sea: one blue per business, hero only. Body keeps the existing theme. */
const SEA: Record<Exclude<SiteKey, "group">, { main: string; light: string; bg: string }> = {
  labs: { main: "#033855", light: "#0A6EB4", bg: "#E8FFFF" },
  shop: { main: "#0A6EB4", light: "#3F9BDC", bg: "#ECF3FA" },
  studio: { main: "#0E8FA8", light: "#37B7CB", bg: "#EBF7F9" },
  books: { main: "#3A5BA9", light: "#7089CE", bg: "#EDF1F9" },
};

const NAVY = "#0A3A5A";
const BODY = "#3E5468";
const MUTED = "#64748B";
const LINE = "#E5E7EB";
const GREEN = "#15803D";

type Site = Exclude<SiteKey, "group">;

type Chip = { icon: string; label: string };
type Hero = {
  name: string;
  eyebrow: string;
  eyebrowIcon: string;
  titleA: string;
  titleB: string;
  sub: string;
  cta: string;
  chips: Chip[];
  tiles: Chip[];
};

const HERO: Record<Site, Hero> = {
  labs: {
    name: "Labs",
    eyebrow: "Pinaka Labs",
    eyebrowIcon: "server-cog",
    titleA: "Put AI to work.",
    titleB: "With the crew that builds and runs it.",
    sub: "AI infrastructure, product consulting and open-source ERP — one team, fixed-price first step.",
    cta: "Talk to an engineer",
    chips: [
      { icon: "bot", label: "AI agents" },
      { icon: "globe", label: "Global delivery" },
      { icon: "database-zap", label: "ERP" },
    ],
    tiles: [
      { icon: "server-cog", label: "AI infrastructure" },
      { icon: "code", label: "Product consulting" },
      { icon: "rocket", label: "Launchpad" },
      { icon: "database-zap", label: "AI-native ERP" },
    ],
  },
  shop: {
    name: "Shop",
    eyebrow: "Pinaka Shop",
    eyebrowIcon: "store",
    titleA: "Sell everywhere.",
    titleB: "One commerce platform.",
    sub: "Commerce for D2C, retail and F&B.",
    cta: "Free demo",
    chips: [
      { icon: "store", label: "D2C" },
      { icon: "boxes", label: "Retail" },
      { icon: "utensils", label: "F&B" },
    ],
    tiles: [
      { icon: "store", label: "Storefront" },
      { icon: "credit-card", label: "Payments" },
      { icon: "package", label: "Operations" },
      { icon: "shopping-bag", label: "Inventory" },
    ],
  },
  studio: {
    name: "Studio",
    eyebrow: "Pinaka Studio",
    eyebrowIcon: "sparkles",
    titleA: "Content that sells.",
    titleB: "Campaigns that scale.",
    sub: "AI content and performance marketing.",
    cta: "Free strategy audit",
    chips: [
      { icon: "sparkles", label: "AI content" },
      { icon: "image", label: "Media" },
      { icon: "target", label: "Ads" },
    ],
    tiles: [
      { icon: "sparkles", label: "AI content" },
      { icon: "image", label: "Media" },
      { icon: "target", label: "Ads" },
      { icon: "trending-up", label: "Performance" },
    ],
  },
  books: {
    name: "Books",
    eyebrow: "Pinaka Books",
    eyebrowIcon: "book-open",
    titleA: "Books you can trust.",
    titleB: "Numbers you can steer by.",
    sub: "Bookkeeping, compliance, FP&A and CFO advisory.",
    cta: "Book a free call",
    chips: [
      { icon: "file", label: "Bookkeeping" },
      { icon: "file-bar-chart", label: "FP&A" },
      { icon: "piggy-bank", label: "Virtual CFO" },
    ],
    tiles: [
      { icon: "file", label: "Bookkeeping" },
      { icon: "scale", label: "Reconciliation" },
      { icon: "file-bar-chart", label: "FP&A" },
      { icon: "piggy-bank", label: "Virtual CFO" },
    ],
  },
};

const FLOATERS: Record<Site, Chip[]> = {
  labs: [],
  shop: [
    { icon: "check", label: "Order paid · UPI" },
    { icon: "trending-up", label: "Price updated" },
    { icon: "truck", label: "Out for delivery" },
  ],
  studio: [
    { icon: "image", label: "New creative ready" },
    { icon: "search", label: "Ads learning phase" },
    { icon: "calendar", label: "Reel scheduled" },
  ],
  books: [
    { icon: "check", label: "Books closed" },
    { icon: "file-bar-chart", label: "CFO review" },
    { icon: "landmark", label: "Bank reconciled" },
  ],
};

/* ---------- primitives ---------- */

function GradTile({ icon, size = 36, radius = 12, main, light }: { icon: string; size?: number; radius?: number; main: string; light: string }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center text-white"
      style={{ width: size, height: size, borderRadius: radius, background: `linear-gradient(135deg, ${main}, ${light})` }}
    >
      <Icon name={icon} className="size-1/2" />
    </span>
  );
}

function PaletteTile({ icon, size = 28, radius = 9, i = 0 }: { icon: string; size?: number; radius?: number; i?: number }) {
  const accent = detailAccent(i);
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size, borderRadius: radius, background: accent.bg, color: accent.ink }}
    >
      <Icon name={icon} className="size-1/2" />
    </span>
  );
}

function Floating({ chip, navy, className, main, light }: { chip: Chip; navy: boolean; className: string; main: string; light: string }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute hidden min-[900px]:flex items-center gap-2 whitespace-nowrap rounded-[14px] px-2.5 py-2 text-[11.5px] font-bold shadow-[0_14px_34px_-14px_rgba(3,56,85,0.45)] ${className}`}
      style={navy ? { background: NAVY, color: "#fff" } : { background: "#fff", color: NAVY, border: `1px solid ${LINE}` }}
    >
      <GradTile icon={chip.icon} size={26} radius={9} main={main} light={light} />
      {chip.label}
    </div>
  );
}

function Skeleton({ w, navy = false }: { w: string; navy?: boolean }) {
  return <span className="block h-2 rounded-full" style={{ width: w, background: navy ? "rgba(10,58,90,0.75)" : "#E2E8F0" }} />;
}

function Rail({ main, light, items }: { main: string; light: string; items: string[] }) {
  return (
    <div className="hidden w-[58px] shrink-0 flex-col items-center gap-3 py-4 sm:flex" style={{ background: "#F6F9FC" }}>
      {items.map((ic, i) => (
        <span key={ic + i} className="flex size-9 items-center justify-center rounded-[10px]" style={i === 0 ? { background: `linear-gradient(135deg, ${main}, ${light})`, color: "#fff" } : { color: MUTED }}>
          <Icon name={ic} className="size-[17px]" />
        </span>
      ))}
    </div>
  );
}

function Kpi({ icon, label, value, main, light }: { icon: string; label: string; value: string; main: string; light: string }) {
  return (
    <div className="rounded-xl p-3" style={{ border: "1px solid #EEF0F3" }}>
      <GradTile icon={icon} size={32} radius={10} main={main} light={light} />
      <p className="mt-2 text-[9.5px] font-bold uppercase tracking-[0.06em]" style={{ color: MUTED }}>{label}</p>
      <p className="font-mono text-[15px] font-bold" style={{ color: NAVY }}>{value}</p>
    </div>
  );
}

/** White card on a gradient backplate with a navy circle peeking out. */
function Mockup({ title, main, light, rail, children, className = "" }: { title: string; main: string; light: string; rail?: string[]; children: ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/* backplate */}
      <div className="absolute -top-5 bottom-6 -right-4 left-10 rounded-[32px]" style={{ background: `linear-gradient(135deg, ${main}, ${light})` }} aria-hidden="true" />
      <div className="absolute -bottom-7 -right-5 size-[120px] rounded-full opacity-90" style={{ background: NAVY }} aria-hidden="true" />
      {/* card */}
      <div className="relative overflow-hidden rounded-[18px] bg-white shadow-[0_30px_70px_-30px_rgba(3,56,85,0.55)]" style={{ border: `1px solid ${LINE}` }}>
        <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: `1px solid ${LINE}` }}>
          <span className="flex gap-1.5">
            <span className="size-2 rounded-full" style={{ background: "#D8DEE6" }} />
            <span className="size-2 rounded-full" style={{ background: "#D8DEE6" }} />
            <span className="size-2 rounded-full" style={{ background: "#D8DEE6" }} />
          </span>
          <span className="ml-1 font-sans text-[12px] font-bold" style={{ color: BODY }}>{title}</span>
          <span className="ml-2 rounded px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.08em]" style={{ background: "#F1F5F9", color: MUTED }}>Illustrative</span>
        </div>
        <div className="flex">
          {rail ? <Rail main={main} light={light} items={rail} /> : null}
          <div className="min-w-0 flex-1 p-4">{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- objects ---------- */

function PatchChevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 56" className={className} fill="none" aria-hidden="true">
      <path d="M8 6 L36 28 L8 50" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M46 6 L74 28 L46 50" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
    </svg>
  );
}

function PatchSocket({ icon, label, tone, className = "" }: { icon: string; label: string; tone: string; className?: string }) {
  return (
    <div className={`absolute flex w-[104px] flex-col items-center gap-2 text-center ${className}`}>
      <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl" style={{ background: "#0A4E73", color: tone, boxShadow: "inset 0 0 0 1px rgba(199,255,255,0.18)" }}>
        <Icon name={icon} className="size-8" strokeWidth={1.8} />
      </span>
      <span className="text-[12px] font-semibold leading-[15px] text-white">{label}</span>
    </div>
  );
}

function LabsPatchbay({ main }: { main: string; light: string }) {
  const clip = "polygon(0 0, calc(100% - 42px) 0, 100% 42px, 100% 100%, 0 100%)";
  return (
    <div role="img" aria-label="Pinaka Patchbay: AI infrastructure and open-source ERP plug into a product, operated by Launchpad.">
      {/* Desktop patchbay */}
      <div className="relative hidden aspect-[3/2] w-full overflow-hidden rounded-[28px] md:block" style={{ background: main, clipPath: clip }}>
        <div aria-hidden="true" className="absolute inset-0 opacity-[0.10] [background-image:radial-gradient(#C7FFFF_1px,transparent_1px)] [background-size:22px_22px]" />
        <div aria-hidden="true" className="absolute -right-20 -top-24 size-[320px] rounded-full bg-[#0A6EB4] opacity-30 blur-[80px]" />

        <svg viewBox="0 0 600 400" className="absolute inset-0 size-full" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="patch-ice" x1="0" x2="1">
              <stop stopColor="#C7FFFF" /><stop offset="1" stopColor="#7EE7FF" />
            </linearGradient>
            <linearGradient id="patch-mint" x1="0" x2="1">
              <stop stopColor="#A8E6CF" /><stop offset="1" stopColor="#5ED3B2" />
            </linearGradient>
          </defs>
          <path d="M96 73 C 200 73, 245 135, 372 158" fill="none" stroke="url(#patch-ice)" strokeWidth="16" strokeLinecap="round" />
          <path d="M96 214 C 200 214, 245 205, 372 200" fill="none" stroke="url(#patch-mint)" strokeWidth="16" strokeLinecap="round" />
          <path className="cable-flow" pathLength={100} d="M96 73 C 200 73, 245 135, 372 158" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <path className="cable-flow cable-flow-late" pathLength={100} d="M96 214 C 200 214, 245 205, 372 200" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </svg>

        <PatchSocket icon="server-cog" label="AI infrastructure" tone="#C7FFFF" className="left-[6%] top-[12%]" />
        <PatchSocket icon="database-zap" label="Open-source ERP" tone="#A8E6CF" className="left-[6%] top-[50%]" />

        <div className="absolute right-[7%] top-[24%] flex h-[42%] w-[38%] flex-col items-center justify-center rounded-[22px] bg-ice text-night shadow-[0_24px_48px_-24px_rgba(0,0,0,0.55)]">
          <PatchChevron className="h-12 w-[76px]" />
          <span className="mt-3 text-[12px] font-bold uppercase tracking-[0.08em]">Product Consulting</span>
          <span className="mt-1 text-[10px] font-medium text-night/60">Built by your pod</span>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex h-[17%] items-center gap-3 bg-[#FFD9CC] px-7 text-night">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-night text-ice"><Icon name="wrench" className="size-4" /></span>
          <span className="text-[12.5px] font-semibold">Launchpad · AI pod</span>
          <span className="ml-auto text-[9px] font-bold uppercase tracking-[0.08em] text-night/55">Build · operate · transfer</span>
        </div>
      </div>

      {/* Mobile patchbay: re-flowed, not scaled */}
      <div className="relative overflow-hidden rounded-[26px] p-5 md:hidden" style={{ background: main, clipPath: "polygon(0 0, calc(100% - 30px) 0, 100% 30px, 100% 100%, 0 100%)" }}>
        <div aria-hidden="true" className="absolute inset-0 opacity-[0.10] [background-image:radial-gradient(#C7FFFF_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="relative grid grid-cols-2 gap-2.5">
          {[
            { icon: "server-cog", label: "AI infrastructure", tone: "#C7FFFF" },
            { icon: "database-zap", label: "Open-source ERP", tone: "#A8E6CF" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-2 rounded-2xl bg-white/[0.06] px-2 py-3 text-center">
              <span className="flex size-11 items-center justify-center rounded-xl bg-[#0A4E73]" style={{ color: s.tone, boxShadow: "inset 0 0 0 1px rgba(199,255,255,0.18)" }}>
                <Icon name={s.icon} className="size-6" strokeWidth={1.8} />
              </span>
              <span className="text-[10.5px] font-semibold leading-[14px] text-white">{s.label}</span>
            </div>
          ))}
        </div>

        <svg viewBox="0 0 300 42" className="relative my-1 h-9 w-full" preserveAspectRatio="none" aria-hidden="true">
          <path d="M75 2 C75 24, 150 16, 150 40" fill="none" stroke="#C7FFFF" strokeWidth="9" strokeLinecap="round" />
          <path d="M225 2 C225 24, 150 16, 150 40" fill="none" stroke="#A8E6CF" strokeWidth="9" strokeLinecap="round" />
        </svg>

        <div className="relative rounded-2xl bg-ice px-4 py-4 text-center text-night">
          <PatchChevron className="mx-auto h-9 w-14" />
          <p className="mt-2 text-[10.5px] font-bold uppercase tracking-[0.08em]">Product Consulting</p>
        </div>

        <div className="relative mt-3 flex items-center gap-2 rounded-xl bg-[#FFD9CC] px-3 py-2.5 text-night">
          <Icon name="wrench" className="size-4 shrink-0" />
          <span className="text-[11px] font-semibold">Launchpad · AI pod</span>
        </div>
      </div>
    </div>
  );
}

function BooksObject({ main, light }: { main: string; light: string }) {
  return (
    <div role="img" aria-label="Illustration: a month-end close console showing cash, receivables, runway and reconciled books">
      <Mockup title="Books · month-end close" main={main} light={light} rail={["layout", "file", "calendar", "line-chart", "users"]}>
        <div className="grid grid-cols-3 gap-2.5">
          <Kpi icon="wallet" label="Cash" value="[Cash]" main={main} light={light} />
          <Kpi icon="receipt" label="Receivables" value="[Amount]" main={main} light={light} />
          <Kpi icon="clock" label="Runway" value="[n] mo" main={main} light={light} />
        </div>
        <div className="mt-3 rounded-xl p-3" style={{ border: "1px solid #EEF0F3" }}>
          <div className="flex items-center justify-between text-[9.5px] font-bold uppercase tracking-[0.06em]" style={{ color: MUTED }}>
            <span>Cash</span><span>Forecast</span>
          </div>
          <svg viewBox="0 0 300 56" className="mt-1 w-full" aria-hidden="true">
            <defs>
              <linearGradient id="cashfill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={main} stopOpacity="0.22" />
                <stop offset="100%" stopColor={main} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 46 L45 42 L90 44 L135 34 L180 30 L225 24 L225 56 L0 56 Z" fill="url(#cashfill)" />
            <path d="M0 46 L45 42 L90 44 L135 34 L180 30 L225 24" fill="none" stroke={main} strokeWidth="2" />
            <path d="M225 24 L300 12" fill="none" stroke={main} strokeWidth="2" strokeDasharray="4 3" />
            <circle cx="225" cy="24" r="3.5" fill="#fff" stroke={main} strokeWidth="2" />
          </svg>
        </div>
        <ul className="mt-3 space-y-2">
          {["Bank reconciled", "Expenses sorted", "Report drafted"].map((t) => (
            <li key={t} className="flex items-center gap-2 text-[12.5px]" style={{ color: BODY }}>
              <span className="flex size-4 items-center justify-center rounded-full text-white" style={{ background: main }}>
                <Icon name="check" className="size-2.5" strokeWidth={3} />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </Mockup>
    </div>
  );
}

function StudioObject({ main, light }: { main: string; light: string }) {
  const cards = [
    { icon: "clapperboard", label: "Reel" },
    { icon: "image", label: "Static" },
    { icon: "file", label: "Copy" },
    { icon: "image", label: "Video" },
  ];
  return (
    <div role="img" aria-label="Illustration: a Studio campaign console with reel, static, copy and video creatives, ROAS and a budget decision">
    <Mockup title="Studio · campaigns" main={main} light={light}>
      <div className="flex gap-1.5">
        {["Content", "Media", "Performance"].map((t, i) => (
          <span key={t} className="rounded-md px-2.5 py-1 text-[11px] font-bold" style={i === 0 ? { background: `linear-gradient(135deg, ${main}, ${light})`, color: "#fff" } : { background: "#F1F5F9", color: MUTED }}>{t}</span>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        <div className="col-span-2 grid grid-cols-2 gap-2">
          {cards.map((c) => (
            <div key={c.label} className="rounded-lg p-2 text-[10.5px] font-bold text-white" style={{ background: `linear-gradient(135deg, ${main}, ${light})`, opacity: 0.92 }}>
              <span className="flex items-center gap-1"><Icon name={c.icon} className="size-3" />{c.label}</span>
              <span className="mt-5 block opacity-70"><Skeleton w="70%" navy /></span>
            </div>
          ))}
        </div>
        <div className="rounded-lg p-2" style={{ border: "1px solid #EEF0F3" }}>
          <p className="text-[9px] font-bold uppercase tracking-[0.06em]" style={{ color: MUTED }}>ROAS</p>
          <p className="font-mono text-[15px] font-bold" style={{ color: NAVY }}>[ROAS]</p>
          <svg viewBox="0 0 100 34" className="mt-1 w-full" aria-hidden="true">
            <path d="M0 30 L20 26 L40 22 L60 16 L80 11 L100 6" fill="none" stroke={main} strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="mt-3 rounded-xl p-3" style={{ border: `1px solid ${LINE}` }}>
        <p className="text-[12px]" style={{ color: BODY }}>Shift budget to Campaign B.</p>
        <div className="mt-2 flex gap-1.5">
          <span className="rounded-md px-2.5 py-1 text-[11px] font-bold text-white" style={{ background: NAVY }}>Approve</span>
          <span className="rounded-md px-2.5 py-1 text-[11px] font-bold" style={{ color: NAVY, border: `1px solid ${LINE}` }}>Reject</span>
          <span className="rounded-md px-2.5 py-1 text-[11px] font-bold" style={{ color: NAVY, border: `1px solid ${LINE}` }}>Discuss</span>
        </div>
      </div>
    </Mockup>
    </div>
  );
}

function ShopObject({ main, light }: { main: string; light: string }) {
  return (
    <div className="relative">
      <Mockup title="yourbrand.in" main={main} light={light}>
        <div className="flex gap-1.5">
          {["D2C", "Retail", "F&B"].map((t, i) => (
            <span
              key={t}
              className="rounded-md px-2.5 py-1 text-[11px] font-bold"
              style={i === 0 ? { background: `linear-gradient(135deg, ${main}, ${light})`, color: "#fff" } : { background: "#F1F5F9", color: MUTED }}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-2.5 flex items-center gap-2">
          <span className="h-2 w-8 rounded-full" style={{ background: main }} />
          <span className="h-6 flex-1 rounded-md" style={{ background: "#F1F5F9" }} />
          <span className="flex size-6 items-center justify-center rounded-md" style={{ color: MUTED }}><Icon name="search" className="size-3.5" /></span>
          <span className="flex size-6 items-center justify-center rounded-md" style={{ color: MUTED }}><Icon name="shopping-bag" className="size-3.5" /></span>
        </div>
        <div className="mt-2.5 rounded-lg p-4 text-white" style={{ background: `linear-gradient(135deg, ${main}, ${light})` }}>
          <p className="text-[14px] font-bold">New season</p>
          <span className="mt-5 flex size-7 items-center justify-center rounded-md bg-white/20"><Icon name="shopping-bag" className="size-4" /></span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {["package", "boxes", "shopping-bag"].map((ic) => (
            <div key={ic} className="rounded-lg p-2" style={{ background: "#F6F9FC" }}>
              <span className="flex items-center justify-center" style={{ color: MUTED }}><Icon name={ic} className="size-4" /></span>
              <span className="mt-4 block"><Skeleton w="60%" /></span>
              <span className="mt-1.5 block"><Skeleton w="40%" navy /></span>
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "#F6F9FC" }}>
          <span className="flex size-6 items-center justify-center rounded-md text-white" style={{ background: NAVY }}><Icon name="qr-code" className="size-3.5" /></span>
          <span className="text-[11.5px] font-bold" style={{ color: NAVY }}>Pay · UPI</span>
          <span className="ml-auto rounded-full px-2 py-0.5 text-[10px] font-bold" style={{ background: "#DCFCE7", color: GREEN }}>Paid</span>
        </div>
      </Mockup>

      {/* phone: sibling of the card so overflow-hidden cannot clip it */}
      <div
        className="absolute -bottom-7 -right-5 hidden w-[126px] rounded-[20px] bg-white p-1.5 shadow-[0_20px_44px_-18px_rgba(3,56,85,0.55)] min-[900px]:block"
        style={{ border: `3px solid ${NAVY}` }}
      >
        <span className="mx-auto mb-1 block h-1 w-8 rounded-full" style={{ background: "#D8DEE6" }} />
        <div className="rounded-[13px] p-2" style={{ background: "#F6F9FC" }}>
          <span className="flex h-9 items-center justify-center" style={{ color: MUTED }}><Icon name="shopping-bag" className="size-4" /></span>
          <div className="mt-1.5 rounded-md py-1 text-center text-[9px] font-bold text-white" style={{ background: GREEN }}>Pay · UPI</div>
        </div>
      </div>
    </div>
  );
}

const OBJECTS: Record<Site, (p: { main: string; light: string }) => ReactNode> = {
  labs: LabsPatchbay,
  books: BooksObject,
  studio: StudioObject,
  shop: ShopObject,
};

const FLOAT_POS: Record<Site, [string, string, string]> = {
  labs: ["-top-7 right-6", "-left-14 top-[42%]", "-bottom-7 right-12"],
  shop: ["-top-7 right-6", "-left-14 top-[50%]", "-bottom-6 left-2"],
  studio: ["-top-7 right-6", "-left-14 top-[40%]", "-bottom-7 right-12"],
  books: ["-top-7 right-6", "-left-14 top-[48%]", "-bottom-7 right-10"],
};

export function BusinessHero({ site }: { site: Site }) {
  const h = HERO[site];
  const { main, light, bg } = SEA[site];
  const Object = OBJECTS[site];
  const floaters = FLOATERS[site];
  const pos = FLOAT_POS[site];

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: `linear-gradient(180deg, ${bg} 0%, #ffffff 100%)` }}
    >
      {/* glow top right */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 size-[560px] rounded-full opacity-[0.24] blur-[100px]" style={{ background: main }} />
      {/* navy glow bottom left */}
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 size-[420px] rounded-full opacity-[0.10] blur-[100px]" style={{ background: NAVY }} />
      {/* dot grid 26px */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(115%_95%_at_65%_30%,#000_30%,transparent_80%)]" style={{ color: `color-mix(in srgb, ${main} 22%, transparent)` }} />

      <div className="relative mx-auto w-full max-w-[1200px] px-8">
        <div className="grid items-center gap-16 py-14 md:py-20 lg:grid-cols-[minmax(400px,1fr)_minmax(520px,1.15fr)]">
          {/* text */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[13px] font-bold uppercase tracking-[0.06em]" style={{ color: NAVY, boxShadow: "0 2px 10px -4px rgba(3,56,85,0.25)" }}>
              <PaletteTile icon={h.eyebrowIcon} size={20} radius={7} i={0} />
              {h.eyebrow}
            </span>

            <h1 className="mt-6 text-[38px] font-extrabold leading-[1.05] tracking-[-0.03em] md:text-[46px] lg:text-[58px]" style={{ color: NAVY }}>
              {h.titleA}
              <br />
              <span style={{ backgroundImage: `linear-gradient(135deg, ${main}, ${light})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                {h.titleB}
              </span>
            </h1>

            <p className="mt-4 max-w-[500px] text-[18px] font-medium" style={{ color: BODY }}>{h.sub}</p>

            <div className="mt-7 max-w-[460px]">
              <LeadInline site={site} buttonLabel={h.cta} />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {h.chips.map((c, ci) => (
                <span key={c.label} className="inline-flex items-center gap-1.5 rounded-full bg-white py-1 pl-1 pr-3 text-[12px] font-bold" style={{ color: NAVY, boxShadow: "0 2px 10px -4px rgba(3,56,85,0.25)" }}>
                  <PaletteTile icon={c.icon} size={28} radius={9} i={ci} />
                  {c.label}
                </span>
              ))}
            </div>
          </div>

          {/* object */}
          <div className="relative mx-auto w-full max-w-[560px] lg:mr-0">
            <Object main={main} light={light} />
            {floaters.map((f, i) => (
              <Floating key={f.label} chip={f} navy={i === 1} className={pos[i]} main={main} light={light} />
            ))}
          </div>
        </div>

        {/* capability strip */}
        <div className="grid grid-cols-1 gap-5 pb-14 sm:grid-cols-2 lg:grid-cols-4">
          {h.tiles.map((t, i) => {
            const last = i === h.tiles.length - 1;
            return (
              <div
                key={t.label}
                className="rounded-[20px] bg-white p-5"
                style={last
                  ? { border: "1px solid transparent", background: `linear-gradient(135deg, ${NAVY}, ${light})` }
                  : { border: "1px solid #E7ECF2" }}
              >
                <PaletteTile icon={t.icon} size={56} radius={18} i={i} />
                <p className="mt-4 text-[15px] font-bold" style={{ color: last ? "#fff" : NAVY }}>{t.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
