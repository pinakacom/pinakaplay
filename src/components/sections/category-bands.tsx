import { CONTENT } from "@/content";
import { SITES, sectionId, type BusinessSite } from "@/lib/sites";
import { detailAccent } from "@/lib/detail-accents";
import { Icon } from "../Icon";
import { Blocks } from "./blocks";

const ICON: Record<string, string> = {
  "ai-infrastructure": "server-cog", erp: "database-zap", product: "code", launchpad: "rocket",
  playbooks: "book-open", "how-we-work": "workflow", features: "layout",
  solutions: "layers", pricing: "receipt", integrations: "plug", "early-access": "zap",
  "ai-content": "sparkles", performance: "trending-up", samples: "image",
  bookkeeping: "file", fpa: "file-bar-chart",
  "virtual-cfo": "piggy-bank", industries: "building",
};

/** Labs leads with AI and products, then Launchpad, and closes the service list with ERP. */
const LABS_ORDER = ["ai-infrastructure", "product", "launchpad", "erp", "playbooks", "how-we-work"];

/** The original detailed page content lives here now, not behind a second navigation level. */
export function CategoryBands({ site, slugs }: { site: BusinessSite; slugs?: string[] }) {
  const pages = site === "labs"
    ? [...CONTENT[site].pages].sort((a, b) => {
        const ai = LABS_ORDER.indexOf(a.slug);
        const bi = LABS_ORDER.indexOf(b.slug);
        return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
      })
    : CONTENT[site].pages;
  // Keep each page's original position number when only some bands are rendered.
  const entries = pages
    .map((page, index) => ({ page, index }))
    .filter(({ page }) => !slugs || slugs.includes(page.slug));
  const navLabels = new Map(SITES[site].nav.map((n) => [n.path.split(":/")[1], n.label]));

  return (
    <div>
      {entries.map(({ page, index: i }) => {
        const id = sectionId(page.slug);
        const accent = detailAccent(i);
        const label = navLabels.get(page.slug) ?? page.hero.eyebrow;
        // Shop's nested solutions belong under the Solutions menu item. Other unlisted
        // sections (contact, demos, audits and reports) remain in the scroll with no active tab.
        const menuId = navLabels.has(page.slug) ? id : page.slug.startsWith("solutions/") ? "solutions" : "";
        return (
          <div key={id} id={id} data-nav-section={menuId} className="scroll-mt-20" aria-labelledby={`${id}-title`}>
            {site === "books" && page.slug === "pricing" && <span id="health-check" className="block scroll-mt-20" aria-hidden="true" />}
            <div className="border-t border-line bg-paper">
              <div className="container-x grid gap-6 py-12 md:grid-cols-[220px_1fr] md:gap-12 md:py-16">
                <div>
                  <span className="inline-flex size-12 items-center justify-center rounded-xl" style={{ backgroundColor: accent.bg, color: accent.ink }}>
                    <Icon name={ICON[page.slug] ?? "sparkles"} className="size-6" />
                  </span>
                  <p className="mt-4 text-xs font-bold" style={{ color: accent.ink }}>{String(i + 1).padStart(2, "0")}</p>
                  <h2 id={`${id}-title`} className="mt-1 text-[26px] leading-tight text-night">{label}</h2>
                </div>
                <div>
                  <p className="text-[24px] font-semibold leading-tight text-night md:text-[32px]">
                    {page.hero.titleA} <span className="text-mute">{page.hero.titleB}</span>
                  </p>
                  <p className="mt-4 max-w-[680px] text-[17px] text-slate">{page.hero.intro}</p>
                </div>
              </div>
            </div>
            <Blocks blocks={page.blocks} site={site} />
          </div>
        );
      })}
    </div>
  );
}
