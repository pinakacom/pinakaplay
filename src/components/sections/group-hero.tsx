import { SITES, PARENT, href } from "@/lib/sites";
import { Icon } from "../Icon";
import { LeadInline } from "../forms/LeadInline";
import { SiteLink } from "../SiteLink";

/**
 * Group home hero: the five businesses as one object.
 *
 * Same shell as the business heroes — copy left, object right — but the object is the whole
 * portfolio rather than one product console. No photography.
 */

const NAVY = "#0A3A5A";
const BODY = "#3E5468";
const MUTED = "#64748B";
const LINE = "#E5E7EB";

const TILES: {
  site: "labs" | "launchpad" | "shop" | "studio" | "books";
  name: string;
  tag: string;
  icons: string[];
  span: string;
  dark?: boolean;
  tint: string;
}[] = [
  { site: "labs", name: "Labs", tag: "AI & ERP", icons: ["database", "cpu", "code"], span: "sm:col-span-3", dark: true, tint: "#E2E8F0" },
  { site: "launchpad", name: "Launchpad", tag: "Your AI pod", icons: ["users", "globe", "rocket"], span: "sm:col-span-3", tint: "#E0EEFB" },
  { site: "shop", name: "Shop", tag: "Commerce", icons: ["store", "shopping-bag", "credit-card"], span: "sm:col-span-2", tint: "#E3F1FA" },
  { site: "studio", name: "Studio", tag: "Marketing", icons: ["sparkles", "image", "target"], span: "sm:col-span-2", tint: "#E2F5F8" },
  { site: "books", name: "Books", tag: "Finance", icons: ["book-open", "file-bar-chart", "piggy-bank"], span: "sm:col-span-2", tint: "#E8EDF9" },
];

function accentOf(site: string) {
  if (site === "launchpad") return { main: "#0095E6", light: "#3F8FD6" };
  if (site === "labs") return { main: SITES.labs.accent, light: SITES.labs.accentLight };
  if (site === "shop") return { main: SITES.shop.accent, light: SITES.shop.accentLight };
  if (site === "studio") return { main: SITES.studio.accent, light: SITES.studio.accentLight };
  return { main: SITES.books.accent, light: SITES.books.accentLight };
}

export function GroupHero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#F4F7FB_0%,#FFFFFF_100%)]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 size-[560px] rounded-full opacity-[0.18] blur-[110px]" style={{ background: "#0019FF" }} />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 size-[420px] rounded-full opacity-[0.10] blur-[100px]" style={{ background: NAVY }} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(10,58,90,0.10)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(115%_95%_at_68%_30%,#000_30%,transparent_82%)]" />

      <div className="relative mx-auto w-full max-w-[1200px] px-8">
        <div className="grid items-center gap-16 py-14 md:py-20 lg:grid-cols-[minmax(400px,0.9fr)_minmax(520px,1.1fr)]">
          {/* copy */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[13px] font-bold uppercase tracking-[0.06em]" style={{ color: NAVY, boxShadow: "0 2px 10px -4px rgba(3,56,85,0.25)" }}>
              <span className="inline-flex size-5 items-center justify-center rounded-[7px] text-white" style={{ background: "linear-gradient(135deg, #0019FF, #6B79FF)" }}>
                <Icon name="sparkles" className="size-3" />
              </span>
              Pinaka Play
            </span>

            <h1 className="mt-6 text-[38px] font-extrabold leading-[1.05] tracking-[-0.03em] md:text-[46px] lg:text-[56px]" style={{ color: NAVY }}>
              Build. Sell. Grow. Run.
              <br />
              <span style={{ backgroundImage: "linear-gradient(135deg, #0019FF, #6B79FF)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                One partner for your whole business.
              </span>
            </h1>

            <p className="mt-4 max-w-[500px] text-[18px] font-medium" style={{ color: BODY }}>
              Tech, commerce, marketing and finance — one team that already knows how the pieces fit.
            </p>

            <div className="mt-7 max-w-[460px]">
              <LeadInline site="group" buttonLabel="Talk to us" />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
              <SiteLink href={href("group", "/founding-clients")} className="link-arrow font-bold" style={{ color: NAVY }}>
                Become a founding client
                <Icon name="arrow-right" className="size-3.5" />
              </SiteLink>
              <span style={{ color: MUTED }}>or WhatsApp {PARENT.phone}</span>
            </div>
          </div>

          {/* the five businesses as one object */}
          <div className="relative">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-6">
              {TILES.map((t) => {
                const a = accentOf(t.site);
                return (
                  <SiteLink
                    key={t.site}
                    href={href(t.site === "launchpad" ? "labs" : t.site, t.site === "launchpad" ? "/launchpad" : "/")}
                    className={`group relative overflow-hidden rounded-[18px] p-4 transition-transform duration-200 hover:-translate-y-0.5 ${t.span}`}
                    style={t.dark
                      ? { background: `linear-gradient(135deg, ${a.main}, ${NAVY})`, border: "1px solid transparent" }
                      : { background: t.tint, border: `1px solid ${LINE}` }}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-flex size-7 items-center justify-center rounded-lg text-white"
                        style={{ background: t.dark ? "rgba(255,255,255,0.16)" : `linear-gradient(135deg, ${a.main}, ${a.light})` }}
                      >
                        <Icon name={t.icons[0]} className="size-4" />
                      </span>
                      <span className="text-[14px] font-bold" style={{ color: t.dark ? "#fff" : NAVY }}>{t.name}</span>
                      <span className="ml-auto text-[10px] font-bold uppercase tracking-[0.06em]" style={{ color: t.dark ? "rgba(255,255,255,0.7)" : MUTED }}>
                        {t.tag}
                      </span>
                    </div>

                    {/* small vignette */}
                    <div className="mt-3 flex items-center gap-1.5">
                      {t.icons.slice(1).map((ic) => (
                        <span key={ic} className="inline-flex size-6 items-center justify-center rounded-md" style={{ background: t.dark ? "rgba(255,255,255,0.14)" : "#fff", color: t.dark ? "#fff" : a.main, border: t.dark ? "none" : `1px solid ${LINE}` }}>
                          <Icon name={ic} className="size-3.5" />
                        </span>
                      ))}
                      <span className="ml-1 flex-1">
                        <span className="block h-1.5 rounded-full" style={{ background: t.dark ? "rgba(255,255,255,0.28)" : "#CBD5E1" }} />
                        <span className="mt-1.5 block h-1.5 w-2/3 rounded-full" style={{ background: t.dark ? "rgba(255,255,255,0.18)" : "#E2E8F0" }} />
                      </span>
                    </div>
                  </SiteLink>
                );
              })}

              {/* one team bar */}
              <div className="flex items-center gap-3 rounded-[18px] px-4 py-3 sm:col-span-6" style={{ background: NAVY }}>
                <span className="flex -space-x-1.5">
                  {TILES.map((t) => {
                    const a = accentOf(t.site);
                    return (
                      <span key={t.site} className="inline-flex size-6 items-center justify-center rounded-full ring-2" style={{ background: a.main, boxShadow: "0 0 0 2px " + NAVY }} >
                        <span className="block size-2 rounded-full bg-white/80" />
                      </span>
                    );
                  })}
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-bold text-white">One team behind all five</span>
                  <span className="block text-[11.5px]" style={{ color: "rgba(255,255,255,0.72)" }}>Already knows how the pieces fit together</span>
                </span>
                <span className="ml-auto inline-flex size-8 shrink-0 items-center justify-center rounded-lg" style={{ background: "linear-gradient(135deg, #0019FF, #6B79FF)" }}>
                  <Icon name="arrow-right" className="size-4 text-white" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
