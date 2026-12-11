import { Logo } from "./Logo";
import { SiteLink } from "../SiteLink";
import { href, SITES, CONTACT_EMAIL, PARENT, type SiteKey } from "@/lib/sites";
import { marketsFor, servicesFor } from "@/content/services";

const COLUMNS = (["labs", "shop", "studio", "books"] as const).map((site) => ({
  site,
  links: SITES[site].nav.map(({ label, path }) => ({ label, path: path.split(":")[1] })),
}));

const COMPANY = [
  { label: "About", path: "/about" }, { label: "Founding clients", path: "/founding-clients" }, { label: "Careers", path: "/careers" },
  { label: "Blog", path: "/blog" }, { label: "Contact", path: "/contact" },
];

export function Footer({ site }: { site: SiteKey }) {
  return (
    <footer className="bg-night-deep text-white">
      <div className="container-x py-16">
        <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(5,1fr)]">
          <div className="flex flex-col gap-4">
            <Logo site="group" invert />
            <p className="max-w-[260px] text-sm text-haze">Build. Sell. Grow. Run. One partner for your tech, commerce, marketing and finance.</p>
            <p className="text-xs text-haze/80">Built for teams in India, the US and the Middle East.</p>
            <a href={PARENT.whatsapp} className="text-sm text-ice hover:text-white">Chat on WhatsApp</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-haze hover:text-white">{CONTACT_EMAIL}</a>
          </div>
          {COLUMNS.map((c) => (
            <div key={c.site}>
              <SiteLink href={href(c.site, "/")} className="font-sans text-sm font-semibold text-white hover:text-ice">{SITES[c.site].name}</SiteLink>
              <ul className="mt-4 flex flex-col gap-2.5">
                {c.links.map((l) => (
                  <li key={l.label}><SiteLink href={href(c.site, l.path)} className="text-sm text-haze hover:text-white">{l.label}</SiteLink></li>
                ))}
              </ul>
              <div className="mt-4 border-t border-night-line pt-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-ice/80">Services</p>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {servicesFor(c.site).map((p) => (
                    <li key={p.slug}><SiteLink href={href(c.site, `/${p.slug}`)} className="text-[12px] text-haze hover:text-white">{p.linkLabel}</SiteLink></li>
                  ))}
                </ul>
                <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.1em] text-ice/80">Markets</p>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {marketsFor(c.site).map((p) => (
                    <li key={p.slug}><SiteLink href={href(c.site, `/${p.slug}`)} className="text-[12px] text-haze hover:text-white">{p.linkLabel}</SiteLink></li>
                  ))}
                </ul>
                <SiteLink href={href(c.site, "/notes")} className="mt-3 inline-block text-[12px] font-semibold text-ice hover:text-white">Notes</SiteLink>
              </div>
            </div>
          ))}
          <div>
            <SiteLink href={href("group", "/")} className="font-sans text-sm font-semibold text-white hover:text-ice">Company</SiteLink>
            <ul className="mt-4 flex flex-col gap-2.5">
              {COMPANY.map((l) => (
                <li key={l.label}><SiteLink href={href("group", l.path)} className="text-sm text-haze hover:text-white">{l.label}</SiteLink></li>
              ))}
            </ul>
          </div>
        </div>
        <div className={`mt-14 grid gap-6 rounded-2xl border border-night-line p-6 text-sm ${PARENT.address ? "md:grid-cols-[1.4fr_1fr_1fr]" : "md:grid-cols-[1.4fr_1fr]"}`}>
          <div>
            <p className="eyebrow text-ice">Parent company</p>
            <p className="mt-2 text-white">Pinaka Play is a brand of <a href={PARENT.site} className="underline underline-offset-2 hover:text-ice">{PARENT.legalName}</a>.</p>
            <p className="mt-1 text-haze">{PARENT.tagline}</p>
          </div>
          {PARENT.address && (
            <div>
              <p className="eyebrow text-ice">Registered office</p>
              <address className="mt-2 not-italic text-haze">{PARENT.address}</address>
            </div>
          )}
          <div>
            <p className="eyebrow text-ice">Contact</p>
            <p className="mt-2 text-haze"><a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">{CONTACT_EMAIL}</a> · <a href={PARENT.whatsapp} className="hover:text-white">WhatsApp</a></p>
            <p className="text-haze"><a href={PARENT.site} className="hover:text-white">pinakaintelligence.com</a></p>
          </div>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-night-line pt-6 text-xs text-haze md:flex-row">
          <div className="flex flex-col gap-1.5">
            <span>© {new Date().getFullYear()} {PARENT.legalName}. All rights reserved. Pinaka Play, Pinaka Labs, Pinaka Shop, Pinaka Studio and Pinaka Books are brands of {PARENT.name}.</span>
            {site === "studio" && (
              <span>
                AI media generation powered by{" "}
                <a href="https://runware.ai" className="text-ice underline underline-offset-2 hover:text-white">Runware</a>.
              </span>
            )}
          </div>
          <span className="flex shrink-0 gap-5">
            <SiteLink href={href("group", "/privacy")} className="hover:text-white">Privacy</SiteLink>
            <SiteLink href={href("group", "/terms")} className="hover:text-white">Terms</SiteLink>
          </span>
        </div>
      </div>
    </footer>
  );
}
