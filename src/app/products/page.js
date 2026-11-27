import { ClosingCta } from "@/components/closing-cta.component";

import { CategorySection } from "./_components/category-section.component";
import { CorrugatedBoxSection } from "./_components/corrugated-box-section.component";
import { HardBoxSection } from "./_components/hard-box-section.component";
import { MaterialGridSection } from "./_components/material-grid-section.component";
import { PrintingSection } from "./_components/printing-section.component";
import { ProductHero } from "./_components/product-hero.component";
import { SoftBoxSection } from "./_components/soft-box-section.component";
import { SpecificationGuideSection } from "./_components/specification-guide-section.component";
import { productCta } from "./_data/product-page.data";

export const metadata = {
  title: "Produk — Pelipack",
  description:
    "Soft Box, Corrugated Box, dan Hard Box custom beserta pilihan material, cetak, dan finishing.",
};

export default function ProductsPage() {
  return (
    <main>
      <ProductHero />
      <CategorySection />
      <SoftBoxSection />
      <CorrugatedBoxSection />
      <HardBoxSection />
      <MaterialGridSection />
      <PrintingSection />
      <SpecificationGuideSection />
      <ClosingCta content={productCta} theme="blue" className="lg:min-h-[630px]" />
    </main>
  );
}
