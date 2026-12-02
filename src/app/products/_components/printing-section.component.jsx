import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { SectionHeader } from "@/components/section-header.component";

import { printingSection } from "../_data/product-page.data";
import { FinishingPicker } from "./finishing-picker.component";
import { MotionCard } from "@/components/motion-card.component";

export function PrintingSection() {
  const { offset } = printingSection;

  return (
    <section id="finishing" className="bg-surface py-16 lg:pb-[110px] lg:pt-[98px]">
      <div className="container-page">
        <SectionHeader
          content={printingSection}
          titleClassName="lg:text-[40px] lg:leading-[49px]"
        />

        <div className="mt-12 grid items-start gap-5 lg:mt-[69px] lg:grid-cols-[460fr_720fr]">
          <MotionCard as="article" className="relative min-h-[420px] overflow-hidden rounded-[18px] lg:min-h-0 lg:self-stretch">
            <ImagePlaceholder image={offset.image} sizes="(min-width: 1024px) 460px, 100vw" />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-navy via-navy/30 via-40% to-transparent"
            />
            <span className="absolute left-[22px] top-[22px] flex h-7 items-center rounded-full bg-white/95 px-3.5 text-xs font-bold uppercase">
              {offset.badge}
            </span>
            <div className="absolute inset-x-7 bottom-[53px] text-white">
              <h3 className="text-[28px] font-bold leading-9">{offset.title}</h3>
              <p className="mt-2 max-w-[400px] text-sm leading-6 text-white/80">
                {offset.description}
              </p>
            </div>
          </MotionCard>

          <FinishingPicker />
        </div>
      </div>
    </section>
  );
}
