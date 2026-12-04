import { SHOP_PAGE as S } from "@/content/shop-page";
import { Icon } from "../Icon";

const U = S.useCases;

/** Use cases: the four outcomes the platform is bought for, stated as jobs rather than features. */
export function ShopUseCases() {
  return (
    <section id="use-cases" data-nav-section="" className="section scroll-mt-20 bg-sand">
      <div className="container-x">
        <div className="reveal max-w-[760px]">
          <p className="eyebrow text-mute">{U.eyebrow}</p>
          <h2 className="h-section mt-3 text-night">{U.title}</h2>
          <p className="mt-4 text-slate">{U.intro}</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {U.items.map((item, i) => (
            <article
              key={item.title}
              className="reveal flex flex-col rounded-2xl border border-line bg-white p-5"
              style={{ transitionDelay: `${(i % 4) * 70}ms` }}
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-ice text-night">
                <Icon name={item.icon} className="size-5" strokeWidth={1.7} />
              </span>
              <h3 className="mt-4 text-[17px] leading-6 text-night">{item.title}</h3>
              <p className="mt-1.5 text-[13px] leading-[19px] text-slate">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
