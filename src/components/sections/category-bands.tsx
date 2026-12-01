import { CONTENT } from "@/content";
import { SITES, resolve, type SiteKey } from "@/lib/sites";
import { Icon } from "../Icon";
import { SiteLink } from "../SiteLink";

/**
 * One band per navigation item, on the home page.
 *
 * The copy is the inner page's own hero copy, so nothing is invented and the two can never
 * disagree. Each band deep-links to its full page for the detail.
 */

const ICON: Record<string, string> = {
  "ai-infrastructure": "cpu",
  erp: "database",
  product: "code",
  launchpad: "rocket",
  playbooks: "book-open",
  "how-we-work": "workflow",
  features: "layout",
  solutions: "layers",
  pricing: "receipt",
  integrations: "plug",
  "early-access": "zap",
  "ai-content": "sparkles",
  performance: "trending-up",
  samples: "image",
  audit: "target",
  bookkeeping: "file",
  "finance-accounting": "scale",
  fpa: "file-bar-chart",
  "virtual-cfo": "piggy-bank",
  industries: "building",
  "sample-reports": "bar-chart",
  "health-check": "shield",
  demo: "calendar",
};

export function CategoryBands({ site }: { site: Exclude<SiteKey, "group"> }) {
  const nav = SITES[site].nav;
  const pages = CONTENT[site].pages;
  const accent = SITES[site].accent;

  const items = nav
    .map((n) => {
      const slug = n.path.split(":").pop()?.replace(/^\//, "") ?? "";
      const page = pages.find((p) => p.slug === slug);
      if (!page) return null;
      return { slug, label: n.label, page };
    })
    .filter(Boolean) as { slug: string; label: string; page: (typeof pages)[number] }[];

  return (
    <div className="bg-paper">
      {items.map((it, i) => (
        <section
          key={it.slug}
          id={it.slug}
          className="scroll-mt-32 border-t border-line first:border-t-0"
          aria-labelledby={`${it.slug}-title`}
        >
          <div className="mx-auto w-full max-w-[1200px] px-8 py-14 md:py-20">
            <div className="grid gap-8 md:grid-cols-[280px_1fr] md:gap-14">
              <div>
                <span
                  className="inline-flex size-12 items-center justify-center rounded-2xl text-white"
                  style={{ background: accent }}
                >
                  <Icon name={ICON[it.slug] ?? "sparkles"} className="size-6" />
                </span>
                <p className="mt-4 font-sans text-[11px] font-bold uppercase tracking-[0.08em]" style={{ color: accent }}>
                  {`0${i + 1}`.slice(-2)}
                </p>
                <h2 id={`${it.slug}-title`} className="mt-1 text-[26px] leading-[32px] text-night md:text-[30px] md:leading-[36px]">
                  {it.label}
                </h2>
              </div>

              <div>
                <p className="max-w-[640px] text-[17px] text-slate">{it.page.hero.intro}</p>
                <SiteLink
                  href={resolve(`${site}:/${it.slug}`, site)}
                  className="link-arrow mt-5 text-night"
                >
                  Read the full {it.label.toLowerCase()} page <Icon name="arrow-right" className="size-4" />
                </SiteLink>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
