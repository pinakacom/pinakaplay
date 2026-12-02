import { ArrowRight } from "lucide-react";
import { SiteLink } from "../SiteLink";
import { CALENDLY_URL } from "@/lib/sites";

const PLANS = [
  {
    name: "Assessment",
    price: "2 weeks",
    note: "Fixed quote",
    badge: "Start here",
    text: "A fixed-price look at your goals, systems and data. You keep the architecture and plan.",
    featured: true,
  },
  {
    name: "Build sprint",
    price: "2-wk sprints",
    note: "Priced per sprint",
    text: "Working software every two weeks, demoed live. Change priorities at each sprint.",
  },
  {
    name: "Dedicated team",
    price: "Monthly",
    note: "Retainer",
    text: "A pod that plugs into your roadmap — AI, ERP and product consulting specialists.",
  },
];

export function LabsPricing() {
  return (
    <section id="pricing" data-nav-section="" className="section scroll-mt-20 bg-sand">
      <div className="container-x">
        <div className="reveal max-w-[720px]">
          <p className="eyebrow text-mute">Pricing</p>
          <h2 className="h-section mt-3 text-night">Start small. Scale when it works.</h2>
          <p className="mt-4 text-slate">Every engagement starts with a fixed-scope first step. Add teams, systems or a custom programme as the work grows.</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {PLANS.map((plan, i) => (
            <article
              key={plan.name}
              style={{ transitionDelay: `${i * 90}ms` }}
              className={`reveal flex flex-col rounded-2xl p-7 ${plan.featured ? "bg-night text-white" : "border border-line bg-white"}`}
            >
              <div className="flex min-h-6 items-center justify-between gap-2">
                {plan.badge ? <span className="pricing-badge pill bg-ice text-night">{plan.badge}</span> : <span />}
              </div>
              <h3 className={`mt-5 text-[21px] ${plan.featured ? "text-white" : "text-night"}`}>{plan.name}</h3>
              <p className={`mt-1 font-sans text-[28px] font-semibold leading-tight tracking-[-0.02em] ${plan.featured ? "text-white" : "text-night"}`}>{plan.price}</p>
              <p className={`mt-1 text-[13px] font-semibold ${plan.featured ? "text-ice" : "text-mute"}`}>{plan.note}</p>
              <p className={`mt-4 flex-1 text-[14px] ${plan.featured ? "text-haze" : "text-slate"}`}>{plan.text}</p>
              <SiteLink href={CALENDLY_URL} className={`${plan.featured ? "text-white" : "text-night"} link-arrow mt-6`}>
                Book a free call <ArrowRight className="size-4" />
              </SiteLink>
            </article>
          ))}
        </div>

        <article style={{ transitionDelay: "300ms" }} className="reveal mt-4 flex flex-col justify-between gap-6 rounded-2xl border border-line bg-white p-7 md:flex-row md:items-center md:p-9">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-[21px] text-night">Build-Operate-Transfer</h3>
              <span className="pill bg-frame text-night">Launchpad</span>
            </div>
            <p className="mt-1 font-sans text-[28px] font-semibold leading-tight tracking-[-0.02em] text-night">Custom</p>
            <p className="mt-1 text-[14px] text-slate">We build the AI pod, nano GCC or GCC, run it, then hand it over. No lock-in.</p>
          </div>
          <SiteLink href={CALENDLY_URL} className="btn-dark h-11 shrink-0 px-5">
            Book a free call <ArrowRight className="size-4" />
          </SiteLink>
        </article>
      </div>
    </section>
  );
}
