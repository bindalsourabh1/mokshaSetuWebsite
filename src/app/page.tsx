import { HeroSection } from "@/components/sections/home/hero";
import { StatsSection } from "@/components/sections/home/stats";
import { ProblemSection } from "@/components/sections/home/problem";
import { FetchedSection } from "@/components/sections/home/fetched";
import { JourneysSection } from "@/components/sections/home/journeys";
import { WillTeaser } from "@/components/sections/home/will-teaser";
import { CoverageSection } from "@/components/sections/home/coverage";
import { SecurityTeaser } from "@/components/sections/home/security-teaser";
import { InstitutionsSection } from "@/components/sections/home/institutions";
import { FaqTeaser } from "@/components/sections/home/faq-teaser";
import { FinalCta } from "@/components/sections/home/final-cta";
import { ClosingBand } from "@/components/sections/home/closing-band";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ProblemSection />
      <FetchedSection />
      <JourneysSection />
      <WillTeaser />
      <CoverageSection />
      <SecurityTeaser />
      <InstitutionsSection />
      <FaqTeaser />
      <FinalCta />
      <ClosingBand />
    </>
  );
}

