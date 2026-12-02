import { ButtonLink } from "@/components/button-link.component";
import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { PageIntro } from "@/components/page-intro.component";

import { portfolioHero } from "../_data/portfolio-page.data";
import { MotionCard } from "@/components/motion-card.component";

export function PortfolioHero() {
  const { documentationCard, primaryCta, secondaryCta, sideImages } = portfolioHero;

  return (
    <section className="py-10 lg:min-h-[750px] lg:pb-[109px] lg:pt-[41px]">
      <div className="container-page grid items-start gap-12 lg:grid-cols-[minmax(0,540fr)_minmax(0,640fr)] lg:gap-x-5">
        <div className="lg:pt-[41px]">
          <PageIntro
            content={portfolioHero}
            titleClassName="lg:text-[42px] xl:text-[58px] xl:leading-[68px]"
            descriptionClassName="mt-1.5 max-w-[500px] text-[17px] leading-[29px] max-lg:mt-4"
          >
            <div className="mt-[33px] flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
              <ButtonLink href={primaryCta.href} hasArrow className="min-h-[52px]">
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink
                href={secondaryCta.href}
                variant="outline"
                className="min-h-[52px] !px-[21px]"
              >
                {secondaryCta.label}
              </ButtonLink>
            </div>
          </PageIntro>
        </div>

        <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-[400fr_220fr] sm:grid-rows-2 sm:gap-5 lg:h-[600px]">
          <div className="relative col-span-2 aspect-[4/5] overflow-hidden rounded-[20px] sm:col-span-1 sm:row-span-2 sm:aspect-[400/600] lg:aspect-auto">
            <ImagePlaceholder
              image={portfolioHero.mainImage}
              sizes="(min-width: 1024px) 400px, 65vw"
              isPriority
            />
            <span className="absolute left-4 top-4 flex min-h-7 items-center rounded-full bg-white/95 px-[13px] py-1 text-xs font-bold">
              {portfolioHero.mainBadge}
            </span>
            <span className="absolute right-4 top-4 flex h-[26px] items-center rounded-full bg-white/90 px-[11px] text-xs font-bold text-copy max-xl:top-14">
              {portfolioHero.sampleBadge}
            </span>
          </div>
          {sideImages.map((item, index) => (
            <MotionCard as="div" index={index} key={item.label} className="relative overflow-hidden rounded-2xl max-sm:aspect-square">
              <ImagePlaceholder image={item.image} sizes="(min-width: 1024px) 220px, 50vw" labelClassName="items-center justify-center pb-12" />
              <span className="absolute bottom-4 left-3.5 flex h-[26px] items-center rounded-full bg-white/95 px-3 text-xs font-bold">
                {item.label}
              </span>
            </MotionCard>
          ))}

          <div className="flex min-h-[104px] w-full max-sm:col-span-2 sm:absolute sm:-bottom-8 sm:left-3 sm:w-[230px] items-center gap-4 rounded-r-2xl rounded-l-lg bg-white pr-2.5 shadow-float lg:-left-[60px] lg:bottom-[26px] lg:bg-white lg:shadow-none">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand max-lg:ml-3">
              <Icon name="grid" className="size-[22px]" />
            </span>
            <p>
              <span className="block text-base font-bold">{documentationCard.title}</span>
              <span className="block text-[13px] text-copy">{documentationCard.caption}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
