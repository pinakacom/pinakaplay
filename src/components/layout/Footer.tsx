import { Logo } from "./Logo";
import { SiteLink } from "../SiteLink";
import { href, SITES, CONTACT_EMAIL, PARENT, type SiteKey } from "@/lib/sites";

const COLUMNS: { site: SiteKey; links: { label: string; path: string }[] }[] = [
  { site: "labs", links: [
    { label: "AI Infrastructure", path: "/ai-infrastructure" }, { label: "ERP", path: "/erp" }, { label: "Product", path: "/product" },
    { label: "Launchpad", path: "/launchpad" }, { label: "Playbooks", path: "/playbooks" }, { label: "How we work", path: "/how-we-work" },
  ] },
  { site: "shop", links: [
    { label: "Features", path: "/features" }, { label: "D2C", path: "/solutions/d2c" }, { label: "Retail", path: "/solutions/retail" },
    { label: "Food & beverage", path: "/solutions/food-and-beverage" }, { label: "Pricing", path: "/pricing" }, { label: "Early access", path: "/early-access" },
  ] },
  { site: "studio", links: [
    { label: "AI Content", path: "/ai-content" }, { label: "Performance", path: "/performance" }, { label: "Samples", path: "/samples" },
    { label: "Pricing", path: "/pricing" }, { label: "Free audit", path: "/audit" },
  ] },
  { site: "books", links: [
    { label: "Bookkeeping", path: "/bookkeeping" }, { label: "Finance & accounting", path: "/finance-accounting" }, { label: "FP&A", path: "/fpa" },
    { label: "Virtual CFO", path: "/virtual-cfo" }, { label: "Sample reports", path: "/sample-reports" }, { label: "Health-check", path: "/health-check" },
  ] },
];

const COMPANY = [
  { label: "About", path: "/about" }, { label: "Founding clients", path: "/founding-clients" }, { label: "Careers", path: "/careers" },
  { label: "Blog", path: "/blog" }, { label: "Contact", path: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-night-deep text-white">
      <div className="container-x py-16">
        <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(5,1fr)]">
          <div className="flex flex-col gap-4">
            <Logo site="group" invert />
            <p className="max-w-[260px] text-sm text-haze">Build. Sell. Grow. Run. One partner for your tech, commerce, marketing and finance.</p>
            <a href={PARENT.phoneHref} className="text-sm text-ice hover:text-white">{PARENT.phone}</a>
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
            <p className="mt-2 text-haze"><a href={PARENT.phoneHref} className="hover:text-white">{PARENT.phone}</a> · <a href={PARENT.whatsapp} className="hover:text-white">WhatsApp</a></p>
            <p className="text-haze"><a href={PARENT.site} className="hover:text-white">pinakaintelligence.com</a></p>
          </div>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-night-line pt-6 text-xs text-haze md:flex-row">
          <span>© {new Date().getFullYear()} {PARENT.legalName}. All rights reserved. Pinaka Play, Pinaka Labs, Pinaka Shop, Pinaka Studio and Pinaka Books are brands of {PARENT.name}.</span>
          <span className="flex shrink-0 gap-5">
            <SiteLink href={href("group", "/privacy")} className="hover:text-white">Privacy</SiteLink>
            <SiteLink href={href("group", "/terms")} className="hover:text-white">Terms</SiteLink>
          </span>
        </div>
      </div>
    </footer>
  );
}
