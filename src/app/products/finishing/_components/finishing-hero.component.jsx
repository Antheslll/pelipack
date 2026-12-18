import { ButtonLink } from "@/components/button-link.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { PageIntro } from "@/components/page-intro.component";

import { finishingHero, finishingTypes } from "../_data/finishing-page.data";

export function FinishingHero() {
  const { primaryCta, secondaryCta, listTitle, image } = finishingHero;

  return (
    <section className="relative overflow-hidden pt-10 lg:min-h-[766px] lg:pt-[51px]">
      <div className="container-page">
        <div className="relative z-10 lg:w-[52%]">
          <PageIntro
            content={finishingHero}
            titleClassName="lg:text-[46px] lg:leading-[56px] xl:text-[60px] xl:leading-[68px]"
            descriptionClassName="mt-4 max-w-[545px] text-[17px] leading-[29px]"
          >
            <div className="mt-[34px] flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href={primaryCta.href} hasArrow className="min-h-[50px]">
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink href={secondaryCta.href} variant="outline" className="min-h-[50px]">
                {secondaryCta.label}
              </ButtonLink>
            </div>
            <p className="portrait:hidden md:[@media(orientation:portrait)]:block mt-8 text-[11px] font-bold uppercase text-muted">{listTitle}</p>
            <ul className="portrait:hidden md:[@media(orientation:portrait)]:flex mt-2 flex flex-wrap gap-[7px]">
              {finishingTypes.map((type) => (
                <li
                  key={type.id}
                  className="flex h-[29px] items-center rounded-full border border-border px-3 text-xs font-bold"
                >
                  {type.shortName}
                </li>
              ))}
            </ul>
          </PageIntro>
        </div>
      </div>

      {/* Desktop: gambar 1:1 mulai dari tengah halaman, mentok ke tepi kanan; lebarnya berhenti di 680px (layar > 1440px). */}
      <div className="relative mt-10 aspect-[4/3] overflow-hidden lg:absolute lg:left-[calc(50%+40px)] lg:right-[max(0px,calc(50%-720px))] lg:top-10 lg:mt-0 lg:aspect-square lg:rounded-l-[20px] min-[1441px]:rounded-r-[20px]">
        <ImagePlaceholder
          image={image}
          tone="dark"
          sizes="(min-width: 1024px) 50vw, 100vw"
          isPriority
        />
      </div>
      
      <div className="container-page mt-12 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0">
        <div className="border-b border-line" />
      </div>
    </section>
  );
}
