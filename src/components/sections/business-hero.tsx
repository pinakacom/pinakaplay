import type { ReactNode } from "react";
import { SITES, type SiteKey } from "@/lib/sites";
import { Icon } from "../Icon";
import { LeadInline } from "../forms/LeadInline";

/**
 * Business hero: copy on the left, a working product object on the right.
 *
 * No photography — the object is the proof. The four console variants below are drawn from the
 * approved hero concepts: an agent run, a month-end close, a storefront and a campaign console.
 */

type Chip = { icon: string; label: string; tone: "dark" | "green" | "light" };
type Tile = { icon: string; label: string };

type Hero = {
  eyebrow: string;
  icon: string;
  titleA: string;
  titleB: string;
  sub: string;
  pills: Tile[];
  cta: string;
  tiles: Tile[];
};

const HERO: Record<Exclude<SiteKey, "group">, Hero> = {
  labs: {
    eyebrow: "Pinaka Labs",
    icon: "cpu",
    titleA: "Put AI to work.",
    titleB: "ERP, products and your AI team.",
    sub: "AI infrastructure, ERP and an AI team in India.",
    pills: [
      { icon: "cpu", label: "AI agents" },
      { icon: "database", label: "ERP" },
      { icon: "globe", label: "GCC in India" },
    ],
    cta: "Talk to Labs",
    tiles: [
      { icon: "cpu", label: "AI infrastructure" },
      { icon: "database", label: "ERP" },
      { icon: "code", label: "Product engineering" },
      { icon: "rocket", label: "Launchpad" },
    ],
  },
  shop: {
    eyebrow: "Pinaka Shop",
    icon: "shopping-bag",
    titleA: "Sell everywhere.",
    titleB: "One commerce platform.",
    sub: "Commerce for D2C, retail and F&B.",
    pills: [
      { icon: "shopping-bag", label: "D2C" },
      { icon: "store", label: "Retail" },
      { icon: "utensils", label: "F&B" },
    ],
    cta: "Talk to Shop",
    tiles: [
      { icon: "store", label: "Storefront" },
      { icon: "credit-card", label: "Payments" },
      { icon: "package", label: "Operations" },
      { icon: "boxes", label: "Inventory" },
    ],
  },
  studio: {
    eyebrow: "Pinaka Studio",
    icon: "sparkles",
    titleA: "Content that sells.",
    titleB: "Campaigns that scale.",
    sub: "AI content and performance marketing.",
    pills: [
      { icon: "sparkles", label: "AI content" },
      { icon: "image", label: "Media" },
      { icon: "target", label: "Ads" },
    ],
    cta: "Talk to Studio",
    tiles: [
      { icon: "sparkles", label: "AI content" },
      { icon: "image", label: "Media" },
      { icon: "target", label: "Ads" },
      { icon: "trending-up", label: "Performance" },
    ],
  },
  books: {
    eyebrow: "Pinaka Books",
    icon: "book-open",
    titleA: "Books you can trust.",
    titleB: "Numbers you can steer by.",
    sub: "Bookkeeping to virtual CFO.",
    pills: [
      { icon: "file", label: "Bookkeeping" },
      { icon: "file-bar-chart", label: "FP&A" },
      { icon: "piggy-bank", label: "Virtual CFO" },
    ],
    cta: "Talk to Books",
    tiles: [
      { icon: "file", label: "Bookkeeping" },
      { icon: "scale", label: "Reconciliation" },
      { icon: "file-bar-chart", label: "FP&A" },
      { icon: "piggy-bank", label: "Virtual CFO" },
    ],
  },
};

/* ---------- shared bits ---------- */

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-line bg-white shadow-[0_18px_50px_-24px_rgba(3,56,85,0.35)] ${className}`}>
      {children}
    </div>
  );
}

function FloatingChip({ chip, className }: { chip: Chip; className: string }) {
  const tone =
    chip.tone === "green"
      ? "bg-up text-white"
      : chip.tone === "dark"
        ? "bg-night text-white"
        : "bg-white text-night border border-line";
  return (
    <div className={`absolute flex items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-[12.5px] font-semibold shadow-[0_10px_30px_-12px_rgba(3,56,85,0.45)] ${tone} ${className}`}>
      <span className={`inline-flex size-6 items-center justify-center rounded-md ${chip.tone === "light" ? "bg-frame" : "bg-white/15"}`}>
        <Icon name={chip.icon} className="size-3.5" />
      </span>
      {chip.label}
    </div>
  );
}

function WindowChrome({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-line px-4 py-3">
      <span className="flex gap-1.5">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
      </span>
      <span className="ml-2 font-sans text-[12.5px] font-semibold text-slate">{title}</span>
    </div>
  );
}

/* ---------- objects ---------- */

function AgentConsole({ accent }: { accent: string }) {
  const stats = [
    { icon: "file", label: "INVOICES", value: "[n]" },
    { icon: "search", label: "MATCHED", value: "[n]" },
    { icon: "zap", label: "EXCEPTIONS", value: "[n]" },
  ];
  return (
    <div className="relative">
      <div className="rounded-[26px] p-2" style={{ background: accent }}>
        <Card className="overflow-hidden">
          <WindowChrome title="Labs console" />
          <div className="grid grid-cols-3 gap-3 p-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-line p-3">
                <span className="inline-flex size-7 items-center justify-center rounded-lg bg-frame text-night">
                  <Icon name={s.icon} className="size-3.5" />
                </span>
                <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-wide text-mute">{s.label}</p>
                <p className="font-mono text-[18px] font-semibold text-night">{s.value}</p>
              </div>
            ))}
          </div>
          <div className="px-4 pb-4">
            <ul className="space-y-2">
              {["Pulled invoices", "Matched orders", "Flagged exceptions"].map((t) => (
                <li key={t} className="flex items-center gap-2 text-[13px] text-slate">
                  <span className="inline-flex size-4 items-center justify-center rounded-full bg-up text-white">
                    <Icon name="check" className="size-2.5" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-center gap-2 rounded-lg border border-line px-3 py-2">
              <span className="text-[12.5px] text-mute">Ask your ERP…</span>
              <span className="ml-auto inline-flex size-6 items-center justify-center rounded-md text-white" style={{ background: accent }}>
                <Icon name="arrow-right" className="size-3.5" />
              </span>
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-frame px-3 py-2">
              {["code", "users", "globe"].map((i) => (
                <span key={i} className="inline-flex size-6 items-center justify-center rounded-md bg-white text-night">
                  <Icon name={i} className="size-3.5" />
                </span>
              ))}
              <span className="ml-1 text-[12.5px] font-semibold text-night">AI pod</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function LedgerConsole({ accent }: { accent: string }) {
  const stats = [
    { icon: "wallet", label: "CASH", value: "[Cash]" },
    { icon: "receipt", label: "RECEIVABLES", value: "[Amount]" },
    { icon: "clock", label: "RUNWAY", value: "[n] mo" },
  ];
  return (
    <div className="relative">
      <div className="rounded-[26px] p-2" style={{ background: accent }}>
        <Card className="overflow-hidden">
          <WindowChrome title="Books · month-end close" />
          <div className="grid grid-cols-3 gap-3 p-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-line p-3">
                <span className="inline-flex size-7 items-center justify-center rounded-lg text-white" style={{ background: accent }}>
                  <Icon name={s.icon} className="size-3.5" />
                </span>
                <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-wide text-mute">{s.label}</p>
                <p className="font-mono text-[15px] font-semibold text-night">{s.value}</p>
              </div>
            ))}
          </div>
          <div className="px-4">
            <div className="rounded-xl border border-line p-3">
              <div className="flex items-center justify-between text-[10.5px] uppercase tracking-wide text-mute">
                <span>Cash</span><span>Forecast</span>
              </div>
              <svg viewBox="0 0 300 60" className="mt-1 w-full" aria-hidden="true">
                <path d="M0 44 L40 40 L80 42 L120 34 L160 30 L200 26 L240 20 L300 12" fill="none" stroke={accent} strokeWidth="2" />
                <path d="M240 20 L300 12" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="4 3" />
                <circle cx="240" cy="20" r="3" fill="#fff" stroke={accent} strokeWidth="2" />
              </svg>
            </div>
          </div>
          <div className="p-4 pt-3">
            <ul className="space-y-2">
              {["Bank reconciled", "Expenses sorted", "Report drafted"].map((t) => (
                <li key={t} className="flex items-center gap-2 text-[13px] text-slate">
                  <span className="inline-flex size-4 items-center justify-center rounded-full text-white" style={{ background: accent }}>
                    <Icon name="check" className="size-2.5" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}

function StudioConsole({ accent }: { accent: string }) {
  return (
    <div className="relative">
      <div className="rounded-[26px] p-2" style={{ background: accent }}>
        <Card className="overflow-hidden">
          <WindowChrome title="Studio · campaigns" />
          <div className="p-4">
            <div className="flex gap-2">
              {["Content", "Media", "Performance"].map((t, i) => (
                <span key={t} className={`rounded-md px-2.5 py-1 text-[11.5px] font-semibold ${i === 0 ? "text-white" : "bg-frame text-slate"}`} style={i === 0 ? { background: accent } : undefined}>
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              <div className="col-span-2 grid grid-cols-2 gap-2">
                {[
                  { icon: "clapperboard", label: "Reel" },
                  { icon: "image", label: "Static" },
                  { icon: "file", label: "Copy" },
                  { icon: "image", label: "Video" },
                ].map((c) => (
                  <div key={c.label} className="rounded-lg p-2 text-[11px] font-semibold text-white" style={{ background: `color-mix(in srgb, ${accent} 78%, #033855)` }}>
                    <span className="mb-4 flex items-center gap-1"><Icon name={c.icon} className="size-3" />{c.label}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-line p-2">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-mute">ROAS</p>
                <p className="font-mono text-[16px] font-semibold text-night">[ROAS]</p>
                <svg viewBox="0 0 100 40" className="mt-1 w-full" aria-hidden="true">
                  <path d="M0 34 L20 30 L40 26 L60 20 L80 14 L100 8" fill="none" stroke={accent} strokeWidth="2" />
                </svg>
              </div>
            </div>
            <div className="mt-3 rounded-xl border border-line p-3">
              <p className="text-[12.5px] text-slate">Shift budget to Campaign B.</p>
              <div className="mt-2 flex gap-2">
                <span className="rounded-md px-2.5 py-1 text-[11.5px] font-semibold text-white" style={{ background: accent }}>Approve</span>
                <span className="rounded-md border border-line px-2.5 py-1 text-[11.5px] font-semibold text-night">Reject</span>
                <span className="rounded-md border border-line px-2.5 py-1 text-[11.5px] font-semibold text-night">Discuss</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function StorefrontConsole({ accent }: { accent: string }) {
  return (
    <div className="relative">
      <div className="rounded-[26px] p-2" style={{ background: accent }}>
        <Card className="overflow-hidden">
          <WindowChrome title="yourbrand.in" />
          <div className="p-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-10 rounded-full" style={{ background: accent }} />
              <span className="h-6 flex-1 rounded-md bg-frame" />
            </div>
            <div className="mt-3 rounded-lg p-4 text-white" style={{ background: accent }}>
              <p className="text-[15px] font-semibold">New season</p>
              <span className="mt-6 inline-flex size-8 items-center justify-center rounded-md bg-white/20">
                <Icon name="shopping-bag" className="size-4" />
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-lg p-2" style={{ background: `color-mix(in srgb, ${accent} 16%, #ffffff)` }}>
                  <span className="mb-6 flex items-center justify-center text-slate"><Icon name={["package", "boxes", "shopping-bag"][i]} className="size-4" /></span>
                  <span className="block h-1.5 w-8 rounded-full" style={{ background: accent, opacity: 0.5 }} />
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
      {/* phone */}
      <div className="absolute -bottom-10 -right-4 hidden w-[94px] rounded-[18px] border border-line bg-white p-2 shadow-[0_18px_40px_-18px_rgba(3,56,85,0.5)] sm:block">
        <div className="rounded-[12px] p-2" style={{ background: `color-mix(in srgb, ${accent} 18%, #ffffff)` }}>
          <span className="flex h-10 items-center justify-center text-slate"><Icon name="shopping-bag" className="size-5" /></span>
        </div>
        <div className="mt-2 rounded-md bg-up py-1 text-center text-[9.5px] font-semibold text-white">Pay · UPI</div>
      </div>
    </div>
  );
}

const OBJECTS: Record<Exclude<SiteKey, "group">, (p: { accent: string }) => ReactNode> = {
  labs: AgentConsole,
  books: LedgerConsole,
  studio: StudioConsole,
  shop: StorefrontConsole,
};

const CHIPS: Record<Exclude<SiteKey, "group">, Chip[]> = {
  labs: [
    { icon: "check", label: "Invoice reconciled", tone: "dark" },
    { icon: "database", label: "ERP synced", tone: "dark" },
    { icon: "rocket", label: "AI pod live", tone: "light" },
  ],
  books: [
    { icon: "check", label: "Books closed", tone: "dark" },
    { icon: "file-bar-chart", label: "CFO review", tone: "dark" },
    { icon: "landmark", label: "Bank reconciled", tone: "light" },
  ],
  studio: [
    { icon: "image", label: "New creative ready", tone: "dark" },
    { icon: "search", label: "Ads learning phase", tone: "dark" },
    { icon: "calendar", label: "Reel scheduled", tone: "light" },
  ],
  shop: [
    { icon: "check", label: "Order paid · UPI", tone: "green" },
    { icon: "trending-up", label: "Price updated", tone: "dark" },
    { icon: "truck", label: "Out for delivery", tone: "light" },
  ],
};

const CHIP_POS: Record<Exclude<SiteKey, "group">, [string, string, string]> = {
  labs: ["-top-4 -right-2", "right-full top-[44%] -mr-4", "-bottom-6 right-8"],
  books: ["-top-4 -right-2", "right-full top-[50%] -mr-4", "-bottom-6 right-6"],
  studio: ["-top-4 -right-2", "right-full top-[42%] -mr-4", "-bottom-6 right-8"],
  shop: ["-top-4 -right-2", "right-full top-[52%] -mr-4", "-bottom-4 left-2"],
};

export function BusinessHero({ site }: { site: Exclude<SiteKey, "group"> }) {
  const h = HERO[site];
  const accent = SITES[site].accent;
  const chips = CHIPS[site];
  const pos = CHIP_POS[site];
  const Object = OBJECTS[site];

  return (
    <section className="relative overflow-hidden bg-[#f5f7fa]">
      {/* dot grid + accent wash */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(3,56,85,0.10)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(120%_100%_at_70%_35%,#000_35%,transparent_85%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[620px] rounded-full opacity-[0.10] blur-3xl" style={{ background: accent }} />

      <div className="container-x relative">
        <div className="grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-night">
              <Icon name={h.icon} className="size-3.5" />
              {h.eyebrow}
            </span>

            <h1 className="h-display mt-6 text-night">
              {h.titleA}
              <br />
              <span style={{ color: accent }}>{h.titleB}</span>
            </h1>

            <p className="mt-5 max-w-[440px] text-[17px] text-slate">{h.sub}</p>

            <div className="mt-7 max-w-[440px]">
              <LeadInline site={site} buttonLabel={h.cta} />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {h.pills.map((p) => (
                <span key={p.label} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[12px] font-semibold text-night">
                  <span style={{ color: accent }}><Icon name={p.icon} className="size-3.5" /></span>
                  {p.label}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
            <Object accent={accent} />
            {chips.map((c, i) => (
              <FloatingChip key={c.label} chip={c} className={`${pos[i]} ${i === 1 ? "hidden md:flex" : ""}`} />
            ))}
          </div>
        </div>

        {/* supporting content: the four things this business does */}
        <div className="grid gap-3 pb-14 sm:grid-cols-2 lg:grid-cols-4">
          {h.tiles.map((t) => (
            <div key={t.label} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4">
              <span className="inline-flex size-10 items-center justify-center rounded-xl text-white" style={{ background: accent }}>
                <Icon name={t.icon} className="size-5" />
              </span>
              <span className="font-sans text-[14.5px] font-semibold text-night">{t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
