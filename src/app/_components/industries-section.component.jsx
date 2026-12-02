import { industries, industriesSection } from "../_data/industries.data";
import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { SectionHeader } from "@/components/section-header.component";
import { MotionCard } from "@/components/motion-card.component";

export function IndustriesSection() {
  return (
    <section id="industri" className="py-16 lg:pb-[120px] lg:pt-[98px]">
      <div className="container-page">
        <SectionHeader content={industriesSection} />

        <ul className="mt-12 grid auto-rows-[270px] gap-5 sm:grid-cols-2 lg:mt-[90px] lg:grid-cols-[460fr_350fr_350fr]">
          {industries.map((industry, index) => {
            const isFeatured = index === 0;

            return (
              <MotionCard as="li" index={index}
                key={industry.name}
                className={`group/card relative isolate overflow-hidden rounded-2xl ${isFeatured ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}`}
              >
                <div className="absolute inset-0 transition-transform duration-500 ease-out group-focus-within/card:scale-110 group-hover/card:scale-110 motion-reduce:transition-none">
                  <ImagePlaceholder
                    image={industry.image}
                    sizes="(min-width: 1024px) 460px, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-navy/80 via-navy/20 via-45% to-transparent"
                />
                <span className="absolute left-5 top-5 flex h-7 min-w-[46px] items-center justify-center rounded-full bg-white text-xs font-bold text-brand">
                  {industry.number}
                </span>

                <a
                  href={industry.href}
                  className={`group absolute inset-0 flex items-end justify-between text-white ${isFeatured ? "p-6 lg:pb-[22px]" : "py-5 pl-6 pr-[22px]"}`}
                >
                  <span className={isFeatured ? "lg:pb-1.5" : ""}>
                    <span
                      className={`block font-bold ${isFeatured ? "text-[26px] leading-9" : "text-xl leading-7 lg:text-lg xl:whitespace-nowrap xl:text-xl xl:tracking-[-0.25px]"}`}
                    >
                      {industry.name}
                    </span>
                    <span className="mt-1 block text-[13px] leading-5 text-white/75">
                      {industry.description}
                    </span>
                  </span>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon name="arrow-up-right" className="size-[18px]" />
                  </span>
                </a>
              </MotionCard>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
