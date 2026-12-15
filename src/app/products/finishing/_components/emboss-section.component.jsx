import { Icon } from "@/components/icon.component";
import { MotionCard } from "@/components/motion-card.component";
import { SectionHeader } from "@/components/section-header.component";

import { embossDetail, traitsLabel } from "../_data/finishing-page.data";
import { FinishingVisual } from "./finishing-visual.component";

export function EmbossSection() {
  return (
    <section id={embossDetail.id} className="scroll-mt-4 py-16 lg:py-[110px]">
      <div className="container-page">
        <SectionHeader content={embossDetail} />

        <FinishingVisual
          visual={embossDetail.visual}
          className="mt-12 aspect-square sm:aspect-[1200/560]"
        />

        <p className="mt-10 text-[11px] font-bold uppercase text-muted">{traitsLabel}</p>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {embossDetail.traits.map((trait, index) => (
            <MotionCard
              as="li"
              index={index}
              key={trait.text}
              className="flex min-h-[101px] items-center gap-4 rounded-2xl border border-line px-5 py-4"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-brand-tint text-brand">
                <Icon name={trait.icon} className="size-5" />
              </span>
              <span className="text-[15px] font-bold leading-[22px]">{trait.text}</span>
            </MotionCard>
          ))}
        </ul>

        <a
          href={embossDetail.link.href}
          className="mt-9 inline-flex items-center gap-2.5 text-[15px] font-bold text-brand"
        >
          <span className="underline underline-offset-4">{embossDetail.link.label}</span>
          <Icon name="arrow-right" className="size-4" />
        </a>
      </div>
    </section>
  );
}
