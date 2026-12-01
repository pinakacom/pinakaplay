import type { HomeContent, PageContent } from "@/content/types";
import { type SiteKey, type BusinessSite } from "@/lib/sites";
import { EXTRAS } from "@/content/extras";
import { SiteShell } from "./layout/SiteShell";
import { CtaBand, Diagram, Faq, Marquee, Pillars, Proof, Steps, Trust } from "./sections/home";
import { BusinessHero } from "./sections/business-hero";
import { GroupHero } from "./sections/group-hero";
import { SectionNav } from "./sections/section-nav";
import { CategoryBands } from "./sections/category-bands";
import { SummaryTable } from "./sections/summary-table";
import { Blocks, PageHero } from "./sections/blocks";
import { AlsoFromPinaka, BusinessBento, FlowDiagram, IndustriesGrid, Spotlight } from "./sections/visuals";
import { ProblemStory } from "./motion/ProblemStory";
import { ProductTabs } from "./motion/ProductTabs";

/**
 * Homepage order (Triple Whale rhythm + Shopify-style photo sections):
 * hero → tools → [business bento] → problem story → pillars → flow → spotlight → product tabs →
 * industries → spotlight → diagram → steps → spotlight → proof → trust → FAQ → CTA.
 */
export function HomeTemplate({ site, data }: { site: SiteKey; data: HomeContent }) {
  const x = EXTRAS[site];
  return (
    <SiteShell site={site}>
      {site === "group" ? (
        <>
          <GroupHero data={data.hero} />
          <SummaryTable />
        </>
      ) : (
        <BusinessHero site={site} />
      )}
      {site === "group" ? (
        <>
          <SectionNav site={site} />
          <Marquee data={data.marquee} />
          <div id="overview" data-nav-section="overview" className="scroll-mt-32">{x.showcase && <BusinessBento data={x.showcase} />}</div>
          <ProblemStory {...data.problem} />
          <div id="services" data-nav-section="services" className="scroll-mt-32"><Pillars data={data.pillars} site={site} /></div>
          <div id="process" data-nav-section="process" className="scroll-mt-32">
            <FlowDiagram data={x.flow} site={site} />
            <Spotlight data={x.spotlights[0]} site={site} tone="paper" />
          </div>
          <ProductTabs data={data.tabs} site={site} />
          <IndustriesGrid data={x.industries} site={site} />
          <Spotlight data={x.spotlights[1]} site={site} tone="night" flip />
          <Diagram data={data.diagram} site={site} />
          <Steps {...data.steps} />
          <Spotlight data={x.spotlights[2]} site={site} tone="sand" />
          <div id="proof" data-nav-section="proof" className="scroll-mt-32"><Proof data={data.proof} site={site} /></div>
        </>
      ) : (
        <>
          {/* Each business page contains its complete detail content on one continuous scroll. */}
          <SectionNav site={site} />
          <Marquee data={data.marquee} />
          <div id="overview" data-nav-section="" className="scroll-mt-32">
            <Pillars data={data.pillars} site={site} />
            <ProductTabs data={data.tabs} site={site} />
          </div>
          <div id="services" className="scroll-mt-32"><CategoryBands site={site as BusinessSite} /></div>
          <div id="process" data-nav-section="" className="scroll-mt-32">
            <FlowDiagram data={x.flow} site={site} />
            <Steps {...data.steps} />
          </div>
          <div id="proof" data-nav-section="" className="scroll-mt-32"><Proof data={data.proof} site={site} /></div>
        </>
      )}
      <div id="trust" data-nav-section={site === "group" ? "trust" : ""} className="scroll-mt-32"><Trust items={data.trust} /></div>
      <div id="questions" data-nav-section={site === "group" ? "questions" : ""} className="scroll-mt-32"><Faq items={data.faq} /></div>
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
