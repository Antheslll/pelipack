import { ClosingCta } from "@/components/closing-cta.component";

import { BrandSection } from "./_components/brand-section.component";
import { PortfolioHero } from "./_components/portfolio-hero.component";
import { portfolioCta } from "./_data/portfolio-page.data";

export const metadata = {
  title: "Portofolio — Pelipack",
  description: "Dokumentasi hasil produksi kemasan Pelipack untuk berbagai brand.",
};

export default function PortfolioPage() {
  return (
    <main>
      <PortfolioHero />
      <BrandSection />
      <ClosingCta content={portfolioCta} className="lg:min-h-[600px]" />
    </main>
  );
}
