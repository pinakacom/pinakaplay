import { Logo } from "./Logo";
import { href, SITES, CONTACT_EMAIL, type SiteKey } from "@/lib/sites";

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
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-ice hover:text-white">{CONTACT_EMAIL}</a>
          </div>
          {COLUMNS.map((c) => (
            <div key={c.site}>
              <a href={href(c.site, "/")} className="font-sans text-sm font-semibold text-white hover:text-ice">{SITES[c.site].name}</a>
              <ul className="mt-4 flex flex-col gap-2.5">
                {c.links.map((l) => (
                  <li key={l.label}><a href={href(c.site, l.path)} className="text-sm text-haze hover:text-white">{l.label}</a></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <a href={href("group", "/")} className="font-sans text-sm font-semibold text-white hover:text-ice">Company</a>
            <ul className="mt-4 flex flex-col gap-2.5">
              {COMPANY.map((l) => (
                <li key={l.label}><a href={href("group", l.path)} className="text-sm text-haze hover:text-white">{l.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-night-line pt-6 text-xs text-haze md:flex-row">
          <span>© {new Date().getFullYear()} Pinaka Intelligence. All rights reserved.</span>
          <span className="flex gap-5">
            <a href={href("group", "/privacy")} className="hover:text-white">Privacy</a>
            <a href={href("group", "/terms")} className="hover:text-white">Terms</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
