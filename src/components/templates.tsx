import type { HomeContent, PageContent } from "@/content/types";
import { type SiteKey, type BusinessSite } from "@/lib/sites";
import { EXTRAS } from "@/content/extras";
import { SiteShell } from "./layout/SiteShell";
import { CtaBand, Faq, Marquee, Pillars, Proof, Steps, Trust } from "./sections/home";
import { BusinessHero } from "./sections/business-hero";
import { GroupHero } from "./sections/group-hero";
import { SectionNav } from "./sections/section-nav";
import { CategoryBands } from "./sections/category-bands";
import { BusinessScenes } from "./sections/business-scenes";
import { SummaryTable } from "./sections/summary-table";
import { Blocks, PageHero } from "./sections/blocks";
import { AlsoFromPinaka, FlowDiagram, IndustriesGrid, Spotlight } from "./sections/visuals";
import { ProblemStory } from "./motion/ProblemStory";
import { ShopHome } from "./shop/ShopHome";
import { StudioHome } from "./studio/StudioHome";
import { LabsPricing } from "./labs/LabsPricing";

/**
 * Home pages share a shell; the group page is deliberately shorter than the four detailed business pages.
 */
export function HomeTemplate({ site, data }: { site: SiteKey; data: HomeContent }) {
  if (site === "shop") return <ShopHome />;
  if (site === "studio") return <StudioHome />;
  const x = EXTRAS[site];
  // Business pages carry their sections in the header; the group page still has the
  // in-page switcher, so its anchors need the extra sticky offset.
  const anchor = site === "group" ? "scroll-mt-32" : "scroll-mt-20";
  return (
    <SiteShell site={site} hideAnnouncement={site === "group"}>
      {site === "group" ? (
        <>
          <GroupHero data={data.hero} />
          <SectionNav site={site} />
          <div id="overview" data-nav-section="overview" className={anchor}><SummaryTable /></div>
        </>
      ) : (
        <BusinessHero site={site} />
      )}
      {site === "group" ? (
        <>
          <Marquee data={data.marquee} />
          <div data-nav-section=""><ProblemStory {...data.problem} /></div>
          <div id="services" data-nav-section="services" className={anchor}><Pillars data={data.pillars} site={site} /></div>
          <div data-nav-section="">
            <IndustriesGrid data={x.industries} site={site} />
            <Spotlight data={x.spotlights[2]} site={site} tone="sand" />
          </div>
        </>
      ) : (
        <>
          {/* Each business page contains its complete detail content on one continuous scroll. */}
          <Marquee data={data.marquee} />
          {/* A quiet photo band closes the hero before the page starts making its case. */}
          <div data-nav-section=""><BusinessScenes site={site as BusinessSite} /></div>
          {site === "labs" ? (
            <div data-nav-section="" className={anchor}>
              <Pillars data={data.pillars} site={site} eyebrow="How we deliver" cta={{ label: "Book a free call", path: "/contact" }} />
            </div>
          ) : (
            <div id="overview" data-nav-section="" className={anchor}>
              <Pillars data={data.pillars} site={site} />
            </div>
          )}
          <div id="services" className={anchor}><CategoryBands site={site as BusinessSite} /></div>
          {site === "labs" && <LabsPricing />}
          {site !== "books" && (
            <div id="process" data-nav-section="" className={anchor}>
              <FlowDiagram data={x.flow} site={site} />
              {site !== "labs" && <Steps {...data.steps} />}
            </div>
          )}
          {site !== "labs" && site !== "books" && (
            <div id="proof" data-nav-section="" className={anchor}><Proof data={data.proof} site={site} /></div>
          )}
        </>
      )}
      <div id="trust" data-nav-section={site === "group" ? "trust" : ""} className={anchor}><Trust items={data.trust} /></div>
      <div id="questions" data-nav-section={site === "group" ? "questions" : ""} className={anchor}><Faq items={data.faq} /></div>
      <div data-nav-section=""><CtaBand title={data.cta.title} sub={data.cta.sub} site={site} /></div>
    </SiteShell>
  );
}

const DEFAULT_CTA = { title: "Ready to get started?", sub: "Tell us what you need. We reply within one working day." };

/**
 * Inner pages: one hero graphic (photo + floating objects) and 3–4 supporting graphics
 * (spotlight, animated flow, the page's own visual blocks, and the photo cross-sell).
 */
export function PageTemplate({ site, data, index = 0 }: { site: SiteKey; data: PageContent; index?: number }) {
  const x = EXTRAS[site];
  const cta = data.cta ?? DEFAULT_CTA;
  const chips = data.hero.chips ?? [x.heroChips[index % x.heroChips.length], x.heroChips[(index + 1) % x.heroChips.length]];
  const spotlight = x.spotlights[index % x.spotlights.length];
  const blocks = data.blocks;
  const isForm = blocks.length === 1 && blocks[0].type === "form";
  const split = Math.max(1, Math.ceil(blocks.length / 2));
  return (
    <SiteShell site={site}>
      <PageHero data={data.hero} site={site} chips={chips} />
      {isForm ? (
        <>
          <Blocks blocks={blocks} site={site} />
          <FlowDiagram data={x.flow} site={site} />
          <Spotlight data={spotlight} site={site} tone="paper" />
        </>
      ) : (
        <>
          <Blocks blocks={blocks.slice(0, split)} site={site} />
          <Spotlight data={spotlight} site={site} tone="night" flip={index % 2 === 1} />
          <Blocks blocks={blocks.slice(split)} site={site} offset={split} />
          <FlowDiagram data={x.flow} site={site} />
        </>
      )}
      <AlsoFromPinaka site={site} />
      <CtaBand title={cta.title} sub={cta.sub} site={site} />
    </SiteShell>
  );
}
