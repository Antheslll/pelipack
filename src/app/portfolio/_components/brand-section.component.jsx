import { SectionHeader } from "@/components/section-header.component";

import { brandSection } from "../_data/portfolio-page.data";
import { BrandGallery } from "./brand-gallery.component";

export function BrandSection() {
  return (
    <section id="brand" className="bg-surface py-16 lg:pb-[119px] lg:pt-[98px]">
      <div className="container-page">
        <SectionHeader
          content={brandSection}
          columnsClassName="xl:grid-cols-[680px_1fr]"
          titleClassName="lg:text-[44px] lg:leading-[58px]"
        />
        <BrandGallery />
      </div>
    </section>
  );
}
