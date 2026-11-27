import { AboutSection } from "./_components/about-section.component";
import { AdvantagesSection } from "./_components/advantages-section.component";
import { CapabilitiesSection } from "./_components/capabilities-section.component";
import { CtaSection } from "./_components/cta-section.component";
import { FaqSection } from "./_components/faq-section.component";
import { FinishingSection } from "./_components/finishing-section.component";
import { HeroSection } from "./_components/hero-section.component";
import { IndustriesSection } from "./_components/industries-section.component";
import { MaterialsSection } from "./_components/materials-section.component";
import { PortfolioSection } from "./_components/portfolio-section.component";
import { ProductsSection } from "./_components/products-section.component";
import { WorkflowSection } from "./_components/workflow-section.component";

export default function Home() {
  return (
    <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <IndustriesSection />
        <AdvantagesSection />
        <MaterialsSection />
        <FinishingSection />
        <WorkflowSection />
        <CapabilitiesSection />
        <PortfolioSection />
        <FaqSection />
        <CtaSection />
    </main>
  );
}
