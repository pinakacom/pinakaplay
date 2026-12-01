import { ImageResponse } from "next/og";
import { SITES, type SiteKey } from "./sites";
import { OG_SIZE } from "./og-url";

export { OG_CONTENT_TYPE, OG_SIZE } from "./og-url";

/** Short copy for the card — SITES descriptions are too long to render well at 76px. */
const OG_COPY: Record<SiteKey, { title: string; sub: string }> = {
  group: {
    title: "Build. Sell. Grow. Run.",
    sub: "One partner for your tech, commerce, marketing and finance.",
  },
  labs: {
    title: "AI infrastructure, ERP, product.",
    sub: "Built to run. Plus Launchpad: your AI team and GCC in India.",
  },
  shop: {
    title: "Sell online, in-store, at the counter.",
    sub: "One platform for D2C, retail and food & beverage.",
  },
  studio: {
    title: "AI content and performance marketing.",
    sub: "More creatives, better ROAS.",
  },
  books: {
    title: "Clean books, clear numbers.",
    sub: "Bookkeeping to virtual CFO.",
  },
};

/**
 * Social preview card, rendered per site at build time. Satori supports a subset of CSS,
 * so everything here is inline flexbox styling — no Tailwind classes, no nested text wrappers.
 */
export function ogImage(site: SiteKey) {
  const s = SITES[site];
  const accent = site === "group" ? "#0019ff" : s.accent;
  const copy = OG_COPY[site];
  const host = site === "group" ? "pinakaplay.cloud" : `${site}.pinakaplay.cloud`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#033855",
          padding: "68px 76px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 12, height: 44, background: accent, borderRadius: 3 }} />
          <div
            style={{
              color: "#99ffff",
              fontSize: 24,
              letterSpacing: 3,
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            {s.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: "#ffffff",
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: -2,
              maxWidth: 1000,
            }}
          >
            {copy.title}
          </div>
          <div style={{ color: "#9fb6c3", fontSize: 34, marginTop: 28, maxWidth: 900 }}>
            {copy.sub}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1f5373",
            paddingTop: 26,
          }}
        >
          <div style={{ color: "#99ffff", fontSize: 27, fontWeight: 600 }}>{host}</div>
          <div style={{ color: "#9fb6c3", fontSize: 27 }}>
            {site === "group" ? "Pinaka Intelligence" : "Build. Sell. Grow. Run."}
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
