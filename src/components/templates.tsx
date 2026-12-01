import type { HomeContent, PageContent } from "@/content/types";
import type { SiteKey } from "@/lib/sites";
import { SiteShell } from "./layout/SiteShell";
import { CtaBand, Diagram, Faq, Hero, Marquee, Pillars, Proof, Steps, Trust } from "./sections/home";
import { Blocks, PageHero } from "./sections/blocks";
import { ProblemStory } from "./motion/ProblemStory";
import { ProductTabs } from "./motion/ProductTabs";

/** The 13-section homepage from the brand doc, in order. */
export function HomeTemplate({ site, data }: { site: SiteKey; data: HomeContent }) {
  return (
    <SiteShell site={site}>
      <Hero data={data.hero} site={site} />
      <Marquee data={data.marquee} />
      <ProblemStory {...data.problem} />
      <Pillars data={data.pillars} site={site} />
      <ProductTabs data={data.tabs} site={site} />
      <Diagram data={data.diagram} site={site} />
      <Steps {...data.steps} />
      <Proof data={data.proof} site={site} />
      <Faq items={data.faq} />
      <Trust items={data.trust} />
      <CtaBand title={data.cta.title} sub={data.cta.sub} site={site} />
    </SiteShell>
  );
}

const DEFAULT_CTA = { title: "Ready to get started?", sub: "Tell us what you need. We reply within one working day." };

export function PageTemplate({ site, data }: { site: SiteKey; data: PageContent }) {
  const cta = data.cta ?? DEFAULT_CTA;
  return (
    <SiteShell site={site}>
      <PageHero data={data.hero} site={site} />
      <Blocks blocks={data.blocks} site={site} />
      <CtaBand title={cta.title} sub={cta.sub} site={site} />
    </SiteShell>
  );
}
