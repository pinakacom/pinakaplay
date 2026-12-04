import { SITES } from "@/lib/sites";
import { Icon } from "../Icon";
import { SiteLink } from "../SiteLink";
import { href } from "@/lib/sites";

/**
 * Group home: the whole portfolio as one table, directly under the hero.
 *
 * A founder landing here should be able to route themselves in ten seconds without scrolling
 * through five separate pitches.
 */

const ROWS = [
  {
    site: "labs" as const,
    icon: "cpu",
    name: "Pinaka Labs",
    what: "AI infrastructure, ERP and product engineering",
    for: "CTOs and founders building systems",
  },
  {
    site: "labs" as const,
    icon: "rocket",
    name: "Launchpad",
    what: "An AI team, then your own GCC",
    for: "Global companies building delivery teams",
    path: "/launchpad",
  },
  {
    site: "shop" as const,
    icon: "store",
    name: "Pinaka Shop",
    what: "One commerce platform for online, stores and counters",
    for: "D2C, retail and F&B",
  },
  {
    site: "studio" as const,
    icon: "sparkles",
    name: "Pinaka Studio",
    what: "AI content and performance marketing",
    for: "Brands that spend on ads",
  },
  {
    site: "books" as const,
    icon: "book-open",
    name: "Pinaka Books",
    what: "Bookkeeping through to virtual CFO",
    for: "Founders who need numbers on time",
  },
];

export function SummaryTable() {
  return (
    <section className="border-y border-line bg-paper py-16 md:py-20" aria-labelledby="summary-title">
      <div className="mx-auto w-full max-w-[1200px] px-8">
        <div className="max-w-[640px]">
          <p className="eyebrow text-mute">One partner, five ways</p>
          <h2 id="summary-title" className="h-section mt-3 text-night">Pick the part you need.</h2>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-line">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-frame">
                <th scope="col" className="px-5 py-3 font-sans text-[11px] font-bold uppercase tracking-[0.06em] text-mute">Business</th>
                <th scope="col" className="px-5 py-3 font-sans text-[11px] font-bold uppercase tracking-[0.06em] text-mute">What it does</th>
                <th scope="col" className="hidden px-5 py-3 font-sans text-[11px] font-bold uppercase tracking-[0.06em] text-mute md:table-cell">Best for</th>
                <th scope="col" className="px-5 py-3"><span className="sr-only">Open</span></th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => {
                const accent = SITES[r.site].accent;
                const target = href(r.site, r.path ?? "/");
                return (
                  <tr key={r.name} className="border-t border-line transition-colors hover:bg-frame/50">
                    <th scope="row" className="px-5 py-4 align-middle">
                      <SiteLink href={target} aria-label={`Open ${r.name}`} className="group flex items-center gap-2.5">
                        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-white" style={{ background: accent }}>
                          <Icon name={r.icon} className="size-4" />
                        </span>
                        <span className="font-sans text-[14.5px] font-bold text-night group-hover:underline">{r.name}</span>
                      </SiteLink>
                    </th>
                    <td className="px-5 py-4 text-[14px] text-slate">{r.what}</td>
                    <td className="hidden px-5 py-4 text-[14px] text-slate md:table-cell">{r.for}</td>
                    <td className="px-5 py-4 text-right">
                      <SiteLink
                        href={target}
                        tabIndex={-1}
                        aria-hidden="true"
                        className="inline-flex items-center gap-1 font-sans text-[13px] font-semibold text-night hover:underline"
                      >
                        Open <Icon name="arrow-right" className="size-3.5" />
                      </SiteLink>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
