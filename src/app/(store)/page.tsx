import type { Metadata } from "next";
import { AppComingSoon } from "@/components/home/app-coming-soon";
import { HomeHero } from "@/components/home/hero";
import { PensStability } from "@/components/home/pens-stability";
import { ProductMarquee } from "@/components/home/product-marquee";
import { ResearchPlatform } from "@/components/home/research-platform";
import { StabilityStages } from "@/components/home/stability-stages";
import { TestingSteps } from "@/components/home/testing-steps";
import { VerifyPopup } from "@/components/home/verify-popup";
import { jetbrainsMono } from "@/lib/fonts";
import { site } from "@/lib/site";
import { getProductCards } from "@/server/queries/products";

export const metadata: Metadata = {
  // Brand + primary keyword "alluvi research peptides uk"; "Alluvi Healthcare" disambiguates from
  // Alluvium Healthcare (US). Owner-approved 2026-11-28 (docs/seo/audits/D03-keyword-research.md F3).
  title: { absolute: site.seo.title },
  description: site.seo.description,
  alternates: { canonical: "/" },
};

/**
 * Home page: same sections, order and copy as the live alluvi.store home (D1-4).
 * Organization + WebSite JSON-LD is emitted site-wide by the store layout.
 */
export default async function HomePage() {
  const products = await getProductCards();

  return (
    <div className={jetbrainsMono.variable}>
      <HomeHero />
      <ProductMarquee products={products} />
      <TestingSteps />
      <PensStability />
      <StabilityStages />
      <AppComingSoon />
      <ResearchPlatform />
      <VerifyPopup />
    </div>
  );
}
