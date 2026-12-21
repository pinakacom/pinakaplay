import { ArrowRight, Check } from "lucide-react";
import { SiteLink } from "../SiteLink";
import { Icon } from "../Icon";
import { BOOKS_CALENDLY_URL, CONTACT_EMAIL } from "@/lib/sites";

const COUNTRIES = [
  {
    code: "IN",
    name: "India",
    creds: [
      { tag: "CA", text: "Chartered Accountant · ICAI" },
      { tag: "CMA", text: "Cost Accountant · ICMAI" },
      { tag: "CS", text: "Company Secretary · ICSI" },
    ],
  },
  {
    code: "US",
    name: "United States",
    creds: [
      { tag: "CPA", text: "Certified Public Accountant" },
      { tag: "EA", text: "Enrolled Agent · IRS" },
    ],
  },
  {
    code: "UK",
    name: "United Kingdom",
    creds: [
      { tag: "ACA", text: "Chartered Accountant · ICAEW" },
      { tag: "ACCA", text: "Chartered Certified Accountant" },
      { tag: "CIMA", text: "Management Accountant" },
    ],
  },
  {
    code: "AE",
    name: "UAE",
    creds: [
      { tag: "Tax", text: "Registered with the Federal Tax Authority" },
      { tag: "ACCA", text: "VAT and corporate tax" },
    ],
  },
];

const BENEFITS = [
  { icon: "file", title: "Sign and file", text: "Returns that need a licence" },
  { icon: "check", title: "Review every close", text: "A qualified check before reports go out" },
  { icon: "trending-up", title: "Advise as your vCFO", text: "Tax, cash and planning decisions" },
];

/** Books credibility section: licensed experts by country, plus the hiring CTA. */
export function BooksExperts() {
  return (
    <section id="experts" data-nav-section="" className="section scroll-mt-20 bg-sand">
      <div className="container-x">
        <div className="reveal grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-[720px]">
            <p className="eyebrow text-mute">Our experts</p>
            <h2 className="h-section mt-3 text-night">
              Qualified people behind your numbers. <span className="text-[#1D4ED8]">Wherever you file.</span>
            </h2>
            <p className="mt-3 max-w-[580px] text-slate">
              Chartered and certified accountants who know your country's rules — and sign where a licence is needed.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-2xl border border-line bg-white px-4 py-3">
              <p className="font-sans text-[24px] font-bold leading-none text-night">7</p>
              <p className="mt-1 text-[11px] text-mute">countries covered</p>
            </div>
            <div className="rounded-2xl border border-line bg-white px-4 py-3">
              <p className="font-sans text-[15px] font-bold leading-tight text-night">CA · CPA · ACCA</p>
              <p className="mt-1 text-[11px] text-mute">licensed where it matters</p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {COUNTRIES.map((c, i) => (
            <article key={c.code} className="reveal rounded-2xl border border-line bg-white p-4" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-lg bg-[#E6EBF5] font-mono text-[10px] font-bold text-[#1D4ED8]">{c.code}</span>
                <h3 className="text-[15px] leading-5 text-night">{c.name}</h3>
              </div>
              <ul className="mt-3 flex flex-col gap-1.5">
                {c.creds.map((cr) => (
                  <li key={cr.tag} className="flex gap-2 text-[11px] leading-4">
                    <b className="w-9 shrink-0 text-night">{cr.tag}</b>
                    <span className="text-slate">{cr.text}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-mute">Also Singapore, Australia and Canada.</p>

        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {BENEFITS.map((b) => (
            <div key={b.title} className="flex items-start gap-3 rounded-2xl bg-frame p-3.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white text-night"><Icon name={b.icon} className="size-4" /></span>
              <div>
                <p className="text-[12px] font-semibold text-night">{b.title}</p>
                <p className="text-[11px] text-slate">{b.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl bg-night p-5 text-white sm:flex-row sm:items-center">
          <div>
            <span className="pill bg-ice text-night">We're hiring experts</span>
            <p className="mt-3 text-[20px] leading-6 text-white">CA, CPA or ACCA? Join Pinaka Books.</p>
            <p className="mt-1 text-[12px] text-haze">Remote-first · Clients matched to your domain</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <SiteLink href={`mailto:${CONTACT_EMAIL}?subject=Pinaka%20Books%20expert`} className="btn-ice h-11 px-5">
              Apply as an expert <ArrowRight className="size-4" />
            </SiteLink>
            <SiteLink href={BOOKS_CALENDLY_URL} className="link-arrow text-ice">
              Book a free call <ArrowRight className="size-4" />
            </SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}
