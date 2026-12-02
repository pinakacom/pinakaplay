import { Icon } from "../Icon";

const PRODUCTS = [
  { icon: "shopping-bag", bg: "#C7FFFF", ink: "#0A6EB4" },
  { icon: "boxes", bg: "#BDEBFF", ink: "#0A6EB4" },
  { icon: "tag", bg: "#D9F3FF", ink: "#0A6EB4" },
] as const;

/**
 * Shop hero object: one commerce platform across a storefront, phone, POS and
 * messaging. Market-neutral, icon-first, labelled illustrative. Decorative for
 * assistive tech; the figure carries the summary.
 */
export function ShopHeroDevices() {
  return (
    <div
      role="img"
      aria-label="Illustrative: one commerce platform across a storefront, mobile app, POS and WhatsApp, with an AI restock suggestion and live order updates."
      className="relative mx-auto aspect-[1.08] w-full max-w-[600px]"
    >
      {/* blue backplate + navy circle */}
      <div aria-hidden="true" className="absolute inset-x-[4%] inset-y-[7%] rounded-[38px] bg-[linear-gradient(135deg,#0A6EB4_0%,#007ABD_58%,#3F9BDC_100%)]" />
      <div aria-hidden="true" className="absolute -bottom-[3%] right-[3%] size-[33%] rounded-full bg-night" />
      <div aria-hidden="true" className="absolute inset-x-[18%] top-[18%] h-[55%] rounded-full bg-white/20 blur-3xl" />

      {/* browser / storefront */}
      <div className="absolute left-[4%] top-[15%] w-[77%] overflow-hidden rounded-[20px] border border-white/50 bg-white shadow-[0_28px_60px_-28px_rgba(3,56,85,0.55)]">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2 md:px-4 md:py-2.5">
          <span className="flex gap-1">
            <span className="size-1.5 rounded-full bg-[#D8DEE6] md:size-2" />
            <span className="size-1.5 rounded-full bg-[#D8DEE6] md:size-2" />
            <span className="size-1.5 rounded-full bg-[#D8DEE6] md:size-2" />
          </span>
          <span className="ml-1 text-[9px] font-semibold text-night md:text-[11px]">yourbrand.com</span>
          <span className="ml-auto text-[8px] font-bold uppercase tracking-[0.1em] text-mute md:text-[9px]">Storefront</span>
          <span className="rounded bg-frame px-1 py-0.5 text-[6.5px] font-bold uppercase tracking-[0.08em] text-mute md:px-1.5 md:text-[7px]">Illustrative</span>
        </div>

        <div className="p-2.5 md:p-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-8 rounded-full bg-night md:h-2.5 md:w-10" />
            <span className="flex h-6 flex-1 items-center gap-1.5 rounded-full bg-frame px-2.5 text-[8.5px] text-mute md:h-7 md:text-[10px]">
              <Icon name="search" className="size-3 md:size-3.5" /> Search
            </span>
            <span className="relative flex size-6 items-center justify-center rounded-lg bg-frame text-night md:size-7">
              <Icon name="shopping-bag" className="size-3.5 md:size-4" />
              <span className="absolute -right-1 -top-1 flex size-3.5 items-center justify-center rounded-full bg-ocean text-[8px] font-bold text-white">2</span>
            </span>
          </div>

          <div className="relative mt-2.5 overflow-hidden rounded-xl bg-[linear-gradient(120deg,#0A6EB4_0%,#0887C9_55%,#3F9BDC_100%)] px-3 py-3.5 text-white md:px-4 md:py-5">
            <p className="text-[15px] font-bold md:text-[19px]">New season</p>
            <p className="mt-0.5 text-[8.5px] font-medium text-white/75 md:text-[10px]">Built for every screen</p>
            <span className="absolute right-2 top-2 flex items-center gap-1 rounded-lg bg-night/95 px-1.5 py-1.5 text-[7.5px] font-semibold shadow-lg md:right-3 md:top-3 md:px-2 md:text-[9px]">
              <Icon name="sparkles" className="size-2.5 text-ice md:size-3" /> AI: restock 24 units
            </span>
            <span className="absolute -bottom-2 right-0 size-14 rounded-full bg-white/10 md:size-20" />
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-1.5 md:gap-2">
            {PRODUCTS.map((p, i) => (
              <div key={p.icon} className="relative">
                <div className="flex aspect-[1.15] items-center justify-center rounded-lg md:rounded-xl" style={{ background: p.bg, color: p.ink }}>
                  <Icon name={p.icon} className="size-5 md:size-7" strokeWidth={1.6} />
                </div>
                <span className="mt-1.5 block h-1 w-4/5 rounded-full bg-[#E7EDF3]" />
                <span className="mt-1 block h-1 w-1/2 rounded-full bg-[#EEF2F6]" />
                {i < 2 && (
                  <span className="absolute -bottom-2 right-1 flex size-4 items-center justify-center rounded-full bg-night text-[10px] font-bold leading-none text-white md:size-5">+</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* phone */}
      <div className="absolute bottom-[2%] right-[-1%] w-[22%] rounded-[22px] border-[4px] border-white bg-white p-1.5 shadow-[0_24px_50px_-22px_rgba(3,56,85,0.65)] md:rounded-[26px] md:p-2">
        <span className="mx-auto mb-1 block h-1 w-6 rounded-full bg-[#D8DEE6] md:w-8" />
        <div className="rounded-[15px] bg-[#0A6EB4] p-2 text-white md:rounded-[18px] md:p-2.5">
          <div className="flex aspect-square items-center justify-center rounded-lg bg-white/12 md:rounded-xl">
            <Icon name="shopping-bag" className="size-6 md:size-8" />
          </div>
          <span className="mt-2 block h-1 w-3/4 rounded-full bg-white/30" />
          <span className="mt-1 block h-1 w-1/2 rounded-full bg-white/20" />
          <div className="mt-2 flex items-center justify-center gap-1 rounded-md bg-[#15803D] py-1.5 text-[8px] font-bold md:mt-3 md:py-2 md:text-[9px]">
            <Icon name="wallet" className="size-3 md:size-3.5" /> Pay now
          </div>
        </div>
      </div>

      {/* channel tabs */}
      <div className="absolute left-0 top-[5%] flex items-center gap-1.5 md:gap-2">
        <span className="flex items-center gap-1 rounded-full bg-night px-2 py-1.5 text-[9px] font-bold text-white shadow-lg md:px-3 md:py-2 md:text-[11px]">
          <Icon name="store" className="size-3 text-ice md:size-3.5" /> D2C
        </span>
        <span className="flex items-center gap-1 rounded-full bg-white px-2 py-1.5 text-[9px] font-bold text-night shadow-lg md:px-3 md:py-2 md:text-[11px]">
          <Icon name="shopping-bag" className="size-3 text-ocean md:size-3.5" /> Retail
        </span>
        <span className="flex items-center gap-1 rounded-full bg-white px-2 py-1.5 text-[9px] font-bold text-night shadow-lg md:px-3 md:py-2 md:text-[11px]">
          <Icon name="utensils" className="size-3 text-ocean md:size-3.5" /> F&amp;B
        </span>
      </div>

      {/* status chips */}
      <div className="absolute right-0 top-[2%] flex items-center gap-1.5 rounded-full bg-white px-2 py-1.5 text-[9px] font-bold text-night shadow-[0_14px_30px_-16px_rgba(3,56,85,0.45)] md:gap-2 md:px-3 md:py-2 md:text-[11px]">
        <span className="flex size-4 items-center justify-center rounded-full bg-[#15803D] text-white md:size-5">
          <Icon name="check" className="size-2.5 md:size-3" strokeWidth={3} />
        </span>
        Order paid
      </div>
      <div className="absolute bottom-[24%] left-0 hidden items-center gap-1.5 rounded-xl bg-night px-2.5 py-2 text-[9px] font-bold text-white shadow-lg sm:flex md:gap-2 md:px-3 md:text-[10.5px]">
        <span className="flex size-4 items-center justify-center rounded-md bg-white/15 md:size-5">
          <Icon name="tag" className="size-2.5 text-ice md:size-3" />
        </span>
        Price updated
      </div>
      <div className="absolute bottom-[3%] left-[18%] flex items-center gap-1.5 rounded-xl bg-white px-2.5 py-2 text-[9px] font-bold text-night shadow-[0_14px_30px_-16px_rgba(3,56,85,0.45)] md:left-[22%] md:gap-2 md:px-3 md:text-[10.5px]">
        <span className="flex size-4 items-center justify-center rounded-md bg-ice text-ocean md:size-5">
          <Icon name="truck" className="size-2.5 md:size-3" />
        </span>
        Out for delivery
      </div>
    </div>
  );
}
