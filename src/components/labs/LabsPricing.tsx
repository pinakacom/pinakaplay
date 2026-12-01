import { Check } from "lucide-react";
import { SiteLink } from "../SiteLink";
import { CALENDLY_URL } from "@/lib/sites";

const PLANS = [
  {
    name: "Assessment",
    price: "Fixed quote",
    note: "Two weeks. Architecture, plan and estimate.",
    features: ["Systems and data review", "Reference architecture", "Prioritised roadmap", "What it takes to ship"],
  },
  {
    name: "Build sprint",
    price: "Per sprint",
    note: "Working software every two weeks.",
    features: ["Two-week increments", "Live demos each sprint", "Code and docs you own", "Handover or continue"],
  },
  {
    name: "Retainer",
    price: "Monthly",
    note: "Support, changes and upgrades on a monthly rhythm.",
    features: ["Named technical lead", "Support and fixes", "Monitoring and improvements", "Monthly report"],
  },
  {
    name: "Custom",
    price: "Custom quote",
    note: "Multi-team AI, ERP and product work.",
    features: ["AI infrastructure + ERP", "Product engineering", "Launchpad team or GCC", "One accountable partner"],
    featured: true,
  },
];

export function LabsPricing() {
  return (
    <section id="pricing" data-nav-section="" className="section scroll-mt-20 bg-sand">
      <div className="container-x">
        <div className="reveal mx-auto max-w-[720px] text-center">
          <p className="eyebrow text-mute">Engagements</p>
          <h2 className="h-section mt-3 text-night">Start fixed. Scale into a custom build.</h2>
          <p className="mt-4 text-slate">Every engagement starts with a fixed-scope first step. Add teams, systems or a custom programme as the work grows.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <article key={plan.name} className={`flex flex-col rounded-2xl p-6 ${plan.featured ? "bg-night text-white" : "border border-line bg-white"}`}>
              <div className="flex min-h-6 items-center justify-between gap-2">
                <h3 className={`text-[20px] ${plan.featured ? "text-white" : "text-night"}`}>{plan.name}</h3>
              </div>
              <p className={`mt-4 font-sans text-[24px] font-semibold tracking-[-0.02em] ${plan.featured ? "text-white" : "text-night"}`}>{plan.price}</p>
              <p className={`mt-1 text-[12.5px] ${plan.featured ? "text-haze" : "text-slate"}`}>{plan.note}</p>
              <ul className="mt-6 flex flex-1 flex-col gap-2.5">
                {plan.features.map((f) => (
                  <li key={f} className={`flex items-start gap-2.5 text-[13px] ${plan.featured ? "text-white" : "text-night"}`}>
                    <Check className={`mt-0.5 size-3.5 shrink-0 ${plan.featured ? "text-ice" : "text-up"}`} strokeWidth={2.5} /> {f}
                  </li>
                ))}
              </ul>
              <SiteLink href={CALENDLY_URL} className={`${plan.featured ? "btn-ice" : "btn-dark"} mt-7 h-11`}>Book a free call</SiteLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
