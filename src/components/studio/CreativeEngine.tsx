import { Icon } from "../Icon";
import { CALENDLY_URL } from "@/lib/sites";

const FORMATS = [
  { icon: "camera", label: "Product stills" },
  { icon: "clapperboard", label: "Reels & video" },
  { icon: "users", label: "UGC" },
  { icon: "layout", label: "Statics & carousels" },
  { icon: "repeat", label: "Variants" },
] as const;

/** Studio: the production engine. Ported from the Option A · Overlap artboard. */
export function CreativeEngine() {
  return (
    <section id="content-engine" data-nav-section="content-engine" aria-labelledby="creative-engine-title" className="section scroll-mt-20 bg-[#F7F6F2]">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-10">
          <div className="flex flex-col gap-7">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">The creative engine</p>
              <h2 id="creative-engine-title" className="mt-4 max-w-[430px] font-sans text-[36px] font-bold leading-[1.05] tracking-[-0.03em] text-night md:text-[46px]">
                Human craft meets AI scale.
              </h2>
              <p className="mt-4 max-w-[420px] text-[16px] leading-6 text-slate">One brief in. On-brand stills, reels and variants out.</p>
            </div>

            <div className="flex flex-col items-start gap-5 rounded-[24px] border border-line bg-white p-4 pr-5 shadow-[0_10px_30px_rgba(17,20,24,0.06)] sm:flex-row sm:items-center sm:gap-5">
              <OverlapMark />
              <div className="flex min-w-0 flex-col gap-3">
                <span className="text-[22px] font-bold leading-[1.2] tracking-[-0.01em] text-night">One creative engine</span>
                <span className="text-[13px] text-mute">Every format, from one brief.</span>
                <div className="flex flex-wrap gap-1">
                  {FORMATS.map((f) => (
                    <span key={f.label} title={f.label} className="flex size-[26px] items-center justify-center rounded-lg border border-line bg-frame text-night">
                      <Icon name={f.icon} className="size-[15px]" strokeWidth={1.9} />
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <a
              href="https://runware.ai/"
              className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-3 rounded-[20px] bg-[#0E1726] p-4 pl-5 text-white shadow-[0_10px_30px_rgba(14,23,38,0.18)] transition-colors hover:bg-[#0b1220] sm:flex sm:flex-nowrap sm:gap-5 sm:p-5 sm:pl-[26px]"
            >
              <img
                src="/brand/runware-white.svg"
                alt=""
                aria-hidden="true"
                width={192}
                height={22}
                className="col-start-1 row-start-1 h-[18px] w-auto shrink-0 sm:h-[18px]"
              />
              <span className="hidden h-[34px] w-px bg-white/20 sm:block" />
              <span className="col-span-2 row-start-2 flex min-w-0 flex-col gap-[3px] sm:col-auto sm:row-auto sm:flex-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#BFD6EE]">Generation layer</span>
                <span className="text-[15px] font-semibold text-white">Powered by Runware</span>
              </span>
              <span className="col-start-2 row-start-1 ml-auto flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-[#0E1726] sm:col-auto sm:row-auto sm:size-[40px]">
                <Icon name="arrow-right" className="size-[18px]" strokeWidth={2.2} />
              </span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:grid-rows-[220px_220px]">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[22px] bg-[#0E1726] lg:col-span-1 lg:row-span-2 lg:aspect-auto">
              <div className="absolute inset-x-[18px] top-[18px] h-[3px] rounded-full bg-white/15">
                <div className="h-full w-[45%] rounded-full bg-white" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-16 items-center justify-center rounded-full bg-white/[0.14] text-white">
                  <span className="ml-1 block size-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-white" />
                </span>
              </div>
              <span className="absolute bottom-3.5 left-3.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-[#111418]">Reels &amp; video</span>
            </div>

            <div className="relative aspect-square overflow-hidden rounded-[22px] bg-[#EFE4D3] lg:aspect-auto">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <div className="h-4 w-[22px] rounded-t-[4px] bg-[#8A4A12]" />
                  <div className="h-24 w-[58px] rounded-[14px] bg-[#C98A4B]" />
                  <div className="mt-1.5 h-2.5 w-[90px] rounded-full bg-[#111418]/10" />
                </div>
              </div>
              <span className="absolute bottom-3.5 left-3.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-[#111418]">Product stills</span>
            </div>

            <div className="relative aspect-square overflow-hidden rounded-[22px] bg-[#FBEBDD] lg:aspect-auto">
              <div className="absolute inset-0 flex items-center justify-center gap-2.5 pb-6">
                <div className="size-11 rounded-full bg-[#E9A36B]" />
                <div className="flex flex-col gap-1.5 rounded-[14px] rounded-bl-[4px] bg-white px-3 py-2.5">
                  <div className="h-1.5 w-[70px] rounded-[3px] bg-[#E4C9B0]" />
                  <div className="h-1.5 w-[46px] rounded-[3px] bg-[#E4C9B0]" />
                </div>
              </div>
              <span className="absolute bottom-3.5 left-3.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-[#111418]">UGC</span>
            </div>

            <div className="relative aspect-square overflow-hidden rounded-[22px] bg-[#E3EEF9] lg:aspect-auto">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="mb-6 flex scale-90 items-center gap-2 lg:scale-100">
                  <div className="h-[62px] w-[30px] rounded-[8px] bg-[#A9C6E5]" />
                  <div className="h-[84px] w-[70px] rounded-[12px] bg-white shadow-[0_6px_16px_rgba(31,78,121,0.15)]" />
                  <div className="h-[62px] w-[30px] rounded-[8px] bg-[#A9C6E5]" />
                </div>
              </div>
              <span className="absolute bottom-3.5 left-3.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-[#111418]">Statics &amp; carousels</span>
            </div>

            <div className="relative aspect-square overflow-hidden rounded-[22px] bg-[#E2EEE5] lg:aspect-auto">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="mb-6 grid grid-cols-2 gap-2">
                  <div className="size-10 rounded-[10px] bg-[#5E9C74]" />
                  <div className="size-10 rounded-[10px] bg-[#9CC7A9]" />
                  <div className="size-10 rounded-[10px] bg-[#C6E0CD]" />
                  <div className="size-10 rounded-[10px] bg-[#3F7A55]" />
                </div>
              </div>
              <span className="absolute bottom-3.5 left-3.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-[#111418]">Variants</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="max-w-[560px] font-sans text-[20px] font-bold leading-7 tracking-[-0.02em] text-night md:text-[24px]">
            Build your in-house bespoke creative studio.
          </h3>
          <a href={CALENDLY_URL} className="btn-dark h-11 shrink-0 px-5">
            Book a call
            <Icon name="arrow-right" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/** Two rounded planes meeting: AI agents (blue), human producers (peach), the engine in the overlap. */
function OverlapMark() {
  return (
    <svg viewBox="0 0 220 140" className="w-[190px] shrink-0 sm:w-[200px]" role="img" aria-label="AI agents and producers overlap to form the creative engine">
      <defs>
        <clipPath id="ce-overlap">
          <rect x="10" y="8" width="132" height="92" rx="18" />
        </clipPath>
      </defs>
      <rect x="10" y="8" width="132" height="92" rx="18" fill="#DCE8F5" />
      <rect x="78" y="42" width="132" height="92" rx="18" fill="#FBE3CC" />
      <rect x="78" y="42" width="132" height="92" rx="18" fill="#111418" clipPath="url(#ce-overlap)" />
      <path d="M44 31L48.6 43.4L61 48L48.6 52.6L44 65L39.4 52.6L27 48L39.4 43.4Z" fill="#1F4E79" />
      <circle cx="176" cy="80" r="9" fill="none" stroke="#C26A1F" strokeWidth="3.5" />
      <path d="M160 110a16 16 0 0 1 32 0" fill="none" stroke="#C26A1F" strokeWidth="3.5" strokeLinecap="round" />
      <g fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round">
        <circle cx="110" cy="71" r="8" strokeWidth="3.5" />
        <line x1="121" y1="71" x2="126" y2="71" />
        <line x1="117.8" y1="78.8" x2="121.3" y2="82.3" />
        <line x1="110" y1="82" x2="110" y2="87" />
        <line x1="102.2" y1="78.8" x2="98.7" y2="82.3" />
        <line x1="99" y1="71" x2="94" y2="71" />
        <line x1="102.2" y1="63.2" x2="98.7" y2="59.7" />
        <line x1="110" y1="60" x2="110" y2="55" />
        <line x1="117.8" y1="63.2" x2="121.3" y2="59.7" />
      </g>
    </svg>
  );
}
