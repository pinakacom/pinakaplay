import { SITES, type SiteKey } from "@/lib/sites";

/**
 * Hero graphic for every site: abstract chevrons drawn from the logo mark, on a warm field.
 *
 * Deliberately photographic-free — no stock people above the fold. The product card and the
 * floating chips sit on top of this, so the hero still shows something working, just not a
 * stranger in an office.
 */
export function HeroGraphic({ site, className = "" }: { site: SiteKey; className?: string }) {
  // The group-home hero artwork keeps its previously approved blue treatment.
  const accent = site === "group" ? "#0019FF" : SITES[site].accent;
  const id = `chev-${site}`;

  return (
    <div
      className={`relative isolate overflow-hidden rounded-[28px] bg-[linear-gradient(155deg,#faf8f4_0%,#f1ece3_52%,#e7e0d3_100%)] ${className}`}
    >
      {/* faint grid, faded at the edges */}
      <div
        aria-hidden="true"
        className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(3,56,85,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(3,56,85,0.055)_1px,transparent_1px)] [background-size:30px_30px] [mask-image:radial-gradient(78%_78%_at_52%_46%,#000_32%,transparent_100%)]"
      />

      {/* accent glow */}
      <div
        aria-hidden="true"
        className="absolute -left-1/3 bottom-[-10%] size-[560px] rounded-full opacity-[0.22] blur-[90px]"
        style={{ background: accent }}
      />

      {/* chevrons: the logo shape, three deep, fading back */}
      <svg viewBox="0 0 420 420" className="absolute inset-0 size-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="48%" stopColor={accent} stopOpacity="0.55" />
            <stop offset="100%" stopColor={accent} stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* orbit rings */}
        <circle cx="300" cy="120" r="96" fill="none" stroke="rgba(3,56,85,0.10)" strokeWidth="1" strokeDasharray="3 7" />
        <circle cx="300" cy="120" r="62" fill="none" stroke="rgba(3,56,85,0.14)" strokeWidth="1" />

        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d="M116 148 L196 228 L116 308"
            fill="none"
            stroke={`url(#${id})`}
            strokeWidth={30 - i * 5}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={1 - i * 0.26}
            transform={`translate(${i * 58} ${i * 6})`}
          />
        ))}

        {/* accent dot on the outer ring */}
        <circle cx="300" cy="24" r="5" fill={accent} opacity="0.85" />
      </svg>

      {/* bottom fade so overlays stay legible */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(180deg,transparent,rgba(3,56,85,0.06))]"
      />
    </div>
  );
}
