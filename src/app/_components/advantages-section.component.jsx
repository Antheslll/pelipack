import { advantages, advantagesSection } from "../_data/advantages.data";
import { Icon } from "@/components/icon.component";
import { SectionHeader } from "@/components/section-header.component";
import { MotionCard } from "@/components/motion-card.component";

export function AdvantagesSection() {
  const { cta } = advantagesSection;

  return (
    <section id="keunggulan" className="bg-surface py-16 lg:pb-[110px] lg:pt-[98px]">
      <div className="container-page">
        <SectionHeader
          content={advantagesSection}
          columnsClassName="xl:grid-cols-[700px_1fr]"
          titleClassName="lg:text-[44px] lg:leading-[54px] xl:tracking-[-0.25px] xl:[&>span]:whitespace-nowrap"
        >
          <a
            href={cta.href}
            className="group !mt-[11px] inline-flex h-[52px] overflow-hidden rounded-lg bg-brand text-sm font-bold uppercase text-white"
          >
            <span className="flex items-center px-[26px] pr-9">{cta.label}</span>
            <span className="flex w-[52px] items-center justify-center bg-brand-strong transition-colors group-hover:bg-navy">
              <Icon name="plus" />
            </span>
          </a>
        </SectionHeader>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {advantages.map((advantage, index) => (
            <MotionCard as="li" index={index}
              key={advantage.number}
              className="relative min-h-[300px] rounded-[18px] bg-white p-[26px] lg:p-5 xl:p-[26px]"
            >
              <span className="flex size-[54px] items-center justify-center rounded-[14px] bg-brand-tint text-brand">
                <Icon name={advantage.icon} className="size-6" />
              </span>
              <span className="absolute right-[26px] top-[34px] text-sm font-bold text-[#c3cbd2]">
                {advantage.number}
              </span>
              <h3 className="mt-[27px] text-lg font-bold leading-[26px]">
                {advantage.title.map((line) => (
                  <span key={line} className="xl:block">
                    {line}{" "}
                  </span>
                ))}
              </h3>
              <p className="mt-[22px] text-sm leading-[23px] text-copy">{advantage.description}</p>
            </MotionCard>
          ))}
        </ul>
      </div>
    </section>
  );
}
