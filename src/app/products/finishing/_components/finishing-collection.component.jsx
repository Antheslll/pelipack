import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { MotionCard } from "@/components/motion-card.component";
import { SectionHeader } from "@/components/section-header.component";

import { finishingCollection, finishingTypes } from "../_data/finishing-page.data";

export function FinishingCollection() {
  return (
    <section id="pilihan-finishing" className="bg-surface py-16 lg:pb-[135px] lg:pt-[126px]">
      <div className="container-page">
        <SectionHeader content={finishingCollection} />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {finishingTypes.map((type, index) => (
            <MotionCard
              as="li"
              index={index}
              key={type.id}
              className="flex flex-col rounded-2xl border border-line bg-white p-2"
            >
              <div className="relative aspect-[211/176] overflow-hidden rounded-[10px]">
                <ImagePlaceholder image={type.image} sizes="(min-width: 1024px) 211px, 50vw" />
                <span className="absolute left-2.5 top-2.5 flex h-[22px] min-w-9 items-center justify-center rounded-full bg-white text-[11px] font-bold text-brand">
                  {type.number}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-3 pb-2 pt-5">
                <h3 className="text-lg font-bold leading-6">{type.name}</h3>
                <p className="mb-5 mt-2 text-sm leading-[22px] text-copy">{type.summary}</p>
                <a
                  href={`#${type.id}`}
                  className="mt-auto flex items-center gap-2 border-t border-line pt-5 text-sm font-bold text-brand"
                >
                  <span className="underline underline-offset-4">{finishingCollection.linkLabel}</span>
                  <Icon name="arrow-right" className="size-4" />
                </a>
              </div>
            </MotionCard>
          ))}
        </ul>
      </div>
    </section>
  );
}
