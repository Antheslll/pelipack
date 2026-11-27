import { ClosingCta } from "@/components/closing-cta.component";

import { AboutHero } from "./_components/about-hero.component";
import { WhoWeAre } from "./_components/who-we-are.component";
import { aboutCta } from "./_data/about-page.data";

export const metadata = {
  title: "Tentang Kami — Pelipack",
  description:
    "Mengenal Pelipack, mitra produksi kemasan untuk kebutuhan percetakan dan packaging custom.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <WhoWeAre />
      <ClosingCta content={aboutCta} isImageLeft className="lg:min-h-[620px]" />
    </main>
  );
}
