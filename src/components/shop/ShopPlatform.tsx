import { ArrowRight } from "lucide-react";
import { SHOP_PAGE as S } from "@/content/shop-page";
import { Icon } from "../Icon";
import { SiteLink } from "../SiteLink";

const P = S.platform;

/** Platform: six icon cards, a three-band system diagram and a four-step order flow. */
export function ShopPlatform() {
  return (
    <section id="platform" data-nav-section="platform" className="section scroll-mt-20 bg-paper">
      <div className="container-x">
        <div className="reveal max-w-[760px]">
          <p className="eyebrow text-mute">{P.eyebrow}</p>
          <h2 className="h-section mt-3 text-night">{P.title}</h2>
        </div>

        {/* six capabilities */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {P.cards.map((card, i) => (
            <div key={card.title} className="reveal flex items-start gap-4 rounded-2xl border border-line bg-white p-5" style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-ice text-night">
                <Icon name={card.icon} className="size-6" strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="text-[18px] leading-6 text-night">{card.title}</h3>
                <p className="mt-1 text-[13px] leading-[19px] text-slate">{card.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* system diagram */}
        <div className="mt-4 rounded-3xl border border-line bg-white p-4 md:p-7">
          <div>
            <p className="eyebrow flex items-center gap-2 text-mute">
              <Icon name="eye" className="size-3.5" /> What customers see
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {P.customers.map((c) => (
                <span key={c.label} className="flex items-center justify-center gap-2 rounded-xl bg-frame px-3 py-3 text-[13px] font-semibold text-night">
                  <Icon name={c.icon} className="size-4 text-ocean" /> {c.label}
                </span>
              ))}
            </div>
          </div>

          <div className="my-3 flex justify-center text-mute"><ArrowRight className="size-4 rotate-90" /></div>

          <div className="rounded-2xl bg-night p-4 text-white md:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-2 text-[14px] font-semibold text-white">
                <Icon name="panels" className="size-4 text-ice" /> Ops Console · AI-native
              </p>
              <span className="pill bg-white/10 text-ice">One screen</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {P.console.map((c) => (
                <span key={c.label} className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1.5 text-[11px] font-semibold text-white/90">
                  <Icon name={c.icon} className="size-3.5 text-ice" /> {c.label}
                </span>
              ))}
            </div>
          </div>

          <div className="my-3 flex justify-center text-mute"><ArrowRight className="size-4 rotate-90" /></div>

          <div id="integrations">
            <p className="eyebrow flex items-center gap-2 text-mute">
              <Icon name="plug" className="size-3.5" /> What it connects to
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {P.integrations.map((group) => (
                <div key={group.label} className="rounded-xl bg-frame px-3 py-2.5">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-white text-ocean">
                    <Icon name={group.icon} className="size-4" />
                  </span>
                  <p className="mt-2 text-[12px] font-semibold text-night">{group.label}</p>
                  <p className="mt-0.5 text-[10.5px] leading-[14px] text-mute">{group.names}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-4 border-t border-line pt-3 text-[11px] font-semibold text-mute">One platform · One bill · One team</p>
        </div>

        {/* order flow */}
        <div className="mt-4 grid gap-2 md:grid-cols-4">
          {P.flow.map((f, i) => (
            <div key={f.title} className="relative rounded-xl border border-line bg-white p-4">
              <span className="flex size-9 items-center justify-center rounded-lg bg-ice text-ocean">
                <Icon name={f.icon} className="size-4" />
              </span>
              <p className="mt-3 text-[14px] font-semibold text-night">{f.title}</p>
              <p className="mt-0.5 text-[11.5px] text-mute">{f.text}</p>
              {i < P.flow.length - 1 && <ArrowRight className="absolute -right-3 top-1/2 hidden size-4 -translate-y-1/2 text-mute md:block" />}
            </div>
          ))}
        </div>

        <div className="mt-5">
          <SiteLink href={P.cta.path} className="link-arrow text-night">{P.cta.label} <ArrowRight className="size-4" /></SiteLink>
        </div>
      </div>
    </section>
  );
}
