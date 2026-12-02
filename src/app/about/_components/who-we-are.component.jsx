import { Eyebrow } from "@/components/eyebrow.component";
import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { TitleLines } from "@/components/title-lines.component";

import { whoWeAre } from "../_data/about-page.data";
import { MotionCard } from "@/components/motion-card.component";

export function WhoWeAre() {
  const { timeline } = whoWeAre;

  return (
    <section className="bg-surface py-16 lg:py-[110px]">
      <div className="container-page grid items-start gap-12 lg:grid-cols-[540fr_560fr] lg:gap-x-[60px] xl:gap-x-[100px]">
        <div className="relative w-full max-w-[540px] pb-[60px] max-lg:mx-auto">
          <div className="relative aspect-[540/660] overflow-hidden rounded-[20px]">
            <ImagePlaceholder image={whoWeAre.image} sizes="(min-width: 1024px) 540px, 100vw" />
            <p className="absolute left-6 top-[21px] flex min-h-[30px] items-center rounded-full bg-white/95 px-3.5 text-xs font-bold">
              {whoWeAre.imageBadge}
            </p>
          </div>
          <div className="absolute bottom-0 right-0 aspect-square w-[48%] overflow-hidden rounded-[22px] border-8 border-surface lg:-right-[38px] xl:-right-[98px]">
            <ImagePlaceholder image={whoWeAre.detailImage} tone="dark" sizes="260px" />
            <p className="absolute bottom-4 left-4 flex min-h-[30px] items-center rounded-full bg-white/95 px-3.5 text-xs font-bold">
              {whoWeAre.detailBadge}
            </p>
          </div>
        </div>

        <div className="lg:pt-[11px]">
          <Eyebrow>{whoWeAre.eyebrow}</Eyebrow>
          <h2 className="mt-[25px] text-3xl font-bold leading-tight sm:text-4xl lg:text-[34px] xl:text-[44px] xl:leading-[54px]">
            <TitleLines lines={whoWeAre.title} />
          </h2>
          <div className="mt-5 space-y-4 text-base leading-7 text-copy">
            {whoWeAre.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <MotionCard as="div" className="relative z-10 mt-12 grid grid-cols-2 gap-x-4 sm:grid-cols-[1fr_auto] md:grid-cols-[0.5fr_auto] rounded-[18px] bg-white px-7 pb-6 pt-[38px] md:max-lg:mx-auto md:max-lg:w-full md:max-lg:max-w-[440px] md:max-lg:grid-cols-2 md:max-lg:gap-x-6 lg:mt-[68px] xl:grid-cols-[300px_1fr]">
            <div>
              <div aria-hidden="true" className="flex h-6 items-center gap-1">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-tint">
                  <span className="size-3.5 rounded-full bg-brand" />
                </span>
                <span className="mr-[-6px] h-0 flex-1 border-t-2 border-dashed border-brand/60" />
                <Icon name="arrow-right" className="mr-4 size-5 text-brand" />
              </div>
              <p className="mt-4 text-[22px] font-bold leading-7">{timeline.start.title}</p>
              <p className="text-sm text-copy">{timeline.start.caption}</p>
            </div>
            <div>
              <span aria-hidden="true" className="ml-0.5 mt-0.5 block size-5 rounded-full border-2 border-brand" />
              <p className="mt-[18px] text-[22px] font-bold leading-7 text-brand">
                {timeline.end.title}
              </p>
              <p className="text-sm text-copy">{timeline.end.caption}</p>
            </div>
          </MotionCard>
        </div>
      </div>
    </section>
  );
}
