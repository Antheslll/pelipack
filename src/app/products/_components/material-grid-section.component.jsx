import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { SectionHeader } from "@/components/section-header.component";

import { materialSection, productMaterials } from "../_data/product-page.data";
import { InfoBanner } from "./info-banner.component";
import { MotionCard } from "@/components/motion-card.component";

export function MaterialGridSection() {
  return (
    <section id="material" className="py-16 lg:pb-[111px] lg:pt-[98px]">
      <div className="container-page">
        <SectionHeader
          content={materialSection}
          titleClassName="lg:text-[40px] lg:leading-[49px]"
        />
        <InfoBanner className="mt-12 bg-brand-tint text-navy lg:mt-[60px]">
          {materialSection.notice}
        </InfoBanner>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {productMaterials.map((material, index) => (
            <MotionCard as="li" index={index} key={material.number} className="flex flex-col rounded-2xl bg-surface p-2.5">
              <div className="relative aspect-[265/180] overflow-hidden rounded-[10px]">
                <ImagePlaceholder image={material.image} sizes="(min-width: 1024px) 265px, 100vw" />
              </div>
              <div className="flex flex-1 flex-col px-3 pt-[18px]">
                <h3 className="flex items-baseline gap-4 text-lg font-bold leading-7">
                  <span className="text-[13px] text-brand">{material.number}</span>
                  {material.name}
                </h3>
                <p className="mb-4 mt-1.5 text-[13px] leading-[21px] text-copy lg:min-h-[84px]">
                  {material.description}
                </p>
                <dl className="mt-auto grid grid-cols-[74px_1fr] items-center border-t border-line pb-2.5 pt-4">
                  <dt className="text-[11px] font-bold uppercase text-muted">
                    {materialSection.applicationLabel}
                  </dt>
                  <dd className="text-sm font-bold">{material.application}</dd>
                </dl>
              </div>
            </MotionCard>
          ))}
        </ul>
      </div>
    </section>
  );
}
