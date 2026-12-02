import { capabilities, capabilitiesSection, capabilityStats } from "../_data/capabilities.data";
import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { SectionHeader } from "@/components/section-header.component";
import { MotionCard } from "@/components/motion-card.component";

export function CapabilitiesSection() {
  const { overlay, note } = capabilitiesSection;

  return (
    <section id="kapabilitas" className="bg-surface py-16 lg:pb-[110px] lg:pt-[98px]">
      <div className="container-page">
        <SectionHeader content={capabilitiesSection} />

        <ul className="mt-12 grid auto-rows-[240px] gap-5 sm:grid-cols-2 lg:mt-[71px] lg:grid-cols-[720fr_460fr]">
          {capabilities.map((capability, index) => {
            const isFeatured = index === 0;

            return (
              <MotionCard as="li" index={index}
                key={capability.label}
                className={`relative overflow-hidden rounded-2xl ${isFeatured ? "row-span-2 sm:col-span-2 lg:col-span-1" : ""}`}
              >
                <ImagePlaceholder
                  image={capability.image}
                  sizes="(min-width: 1024px) 720px, 100vw"
                />
                <p className="absolute left-5 top-5 flex h-[38px] min-w-[150px] items-center gap-2.5 rounded-full bg-white/95 pl-3.5 pr-5 text-sm font-bold">
                  <Icon name={capability.icon} className="size-[18px] text-brand" />
                  {capability.label}
                </p>
                {isFeatured && (
                  <div className="absolute bottom-5 left-5 w-[330px] max-w-[calc(100%-2.5rem)] rounded-[14px] bg-navy/90 px-6 py-6 text-white">
                    <p className="max-w-[240px] text-sm leading-[22px] text-white/80">
                      {overlay.text}
                    </p>
                    <a
                      href={overlay.link.href}
                      className="mt-1.5 inline-flex items-center gap-2.5 text-sm font-bold text-brand-light"
                    >
                      {overlay.link.label}
                      <Icon name="arrow-right" className="size-4" />
                    </a>
                  </div>
                )}
              </MotionCard>
            );
          })}
        </ul>

        <p className="mt-5 flex items-start gap-2 text-xs leading-[18px] text-muted">
          <Icon name="info" className="mt-px size-4" />
          {note}
        </p>

        <ul className="mt-[35px] grid rounded-[18px] bg-white py-3 sm:grid-cols-2 xl:grid-cols-4 xl:py-8">
          {capabilityStats.map((stat) => (
            <li
              key={stat.title}
              className="flex items-center gap-4 border-line px-[30px] py-3 xl:h-[72px] xl:py-0 xl:pr-2 xl:not-first:border-l"
            >
              <span className="flex size-[52px] shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand">
                <Icon name={stat.icon} className="size-[22px]" />
              </span>
              <span className="text-4xl font-bold">{stat.value}</span>
              <p className="-ml-1.5 xl:whitespace-nowrap">
                <span className="block text-[15px] font-bold leading-5">{stat.title}</span>
                <span className="block text-xs leading-5 text-copy">{stat.caption}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
