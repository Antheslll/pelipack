import { ClosingCta } from "@/components/closing-cta.component";
import { SectionHeader } from "@/components/section-header.component";

import { EmbossSection } from "./_components/emboss-section.component";
import { FinishingCollection } from "./_components/finishing-collection.component";
import { FinishingComparison } from "./_components/finishing-comparison.component";
import { FinishingDetailSection } from "./_components/finishing-detail-section.component";
import { FinishingFaq } from "./_components/finishing-faq.component";
import { FinishingHero } from "./_components/finishing-hero.component";
import {
  finishingCta,
  finishingIntro,
  glossyDetail,
  hotFoilDetail,
  matteDetail,
  spotUvDetail,
} from "./_data/finishing-page.data";

export const metadata = {
  title: "Finishing Kemasan — Pelipack",
  description:
    "Pilihan finishing kemasan Pelipack: Matte Lamination, Glossy Lamination, Emboss, Hot Foil / Poly, dan Spot UV.",
};

export default function FinishingPage() {
  return (
    <main>
      <FinishingHero />
      <section className="py-16 max-md:hidden lg:pb-[120px] lg:pt-[115px]">
        <div className="container-page">
          <SectionHeader content={finishingIntro} />
        </div>
      </section>
      <FinishingCollection />
      <FinishingDetailSection content={matteDetail} isImageLeft />
      <FinishingDetailSection content={glossyDetail} tone="surface" />
      <EmbossSection />
      <FinishingDetailSection content={hotFoilDetail} tone="dark" />
      <FinishingDetailSection content={spotUvDetail} isImageLeft />
      <FinishingComparison />
      <FinishingFaq />
      <ClosingCta content={finishingCta} isImageWide className="lg:min-h-[700px]" />
    </main>
  );
}
