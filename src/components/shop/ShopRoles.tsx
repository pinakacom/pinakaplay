import { ArrowRight } from "lucide-react";
import { SHOP_PAGE as S } from "@/content/shop-page";
import { Icon } from "../Icon";
import { SiteLink } from "../SiteLink";

const R = S.roles;

/** Roles: the same order, stock and customer record, seen by each person who runs the store. */
export function ShopRoles() {
  return (
    <section id="roles" data-nav-section="" className="section scroll-mt-20 bg-paper">
      <div className="container-x">
        <div className="reveal max-w-[760px]">
          <p className="eyebrow text-mute">{R.eyebrow}</p>
          <h2 className="h-section mt-3 text-night">{R.title}</h2>
          <p className="mt-4 text-slate">{R.intro}</p>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {R.items.map((item, i) => (
            <div key={item.title} className="reveal flex items-start gap-3.5" style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ice text-ocean">
                <Icon name={item.icon} className="size-5" strokeWidth={1.7} />
              </span>
              <div>
                <h3 className="text-[15px] font-semibold text-night">{item.title}</h3>
                <p className="mt-0.5 text-[13px] leading-[19px] text-slate">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[13px] text-slate">
          {R.note}{" "}
          <SiteLink href={R.cta.path} className="link-arrow text-night">{R.cta.label} <ArrowRight className="size-3.5" /></SiteLink>
        </p>
      </div>
    </section>
  );
}
