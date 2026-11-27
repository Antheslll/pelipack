import { ButtonLink } from "@/components/button-link.component";
import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { PageIntro } from "@/components/page-intro.component";

import { productHero } from "../_data/product-page.data";

export function ProductHero() {
  const { categoryCard, primaryCta, secondaryCta } = productHero;

  return (
    <section className="relative lg:h-[755px]">
      <div className="container-page pt-10 lg:pt-[82px]">
        <div className="lg:w-[52%] xl:w-[600px]">
          <PageIntro
            content={productHero}
            titleClassName="lg:text-[42px] xl:text-[54px] xl:leading-[63px]"
            descriptionClassName="mt-4 max-w-[570px] text-[17px] leading-[29px]"
          >
            <div className="mt-[31px] flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
              <ButtonLink href={primaryCta.href} hasArrow className="min-h-[52px]">
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink href={secondaryCta.href} variant="outline" className="min-h-[52px]">
                {secondaryCta.label}
              </ButtonLink>
            </div>
          </PageIntro>
        </div>
      </div>

      <div className="relative mt-10 h-[360px] sm:h-[480px] lg:absolute lg:right-0 lg:top-[41px] lg:mt-0 lg:h-[680px] lg:w-[44%] xl:w-[calc(50%-40px)]">
        <div className="relative h-full overflow-hidden lg:rounded-tl-3xl">
          <ImagePlaceholder image={productHero.image} sizes="(min-width: 1024px) 50vw, 100vw" isPriority />
        </div>
        <div className="absolute right-4 top-4 w-[230px] rounded-2xl bg-white/95 px-[22px] pb-3 pt-[25px] lg:right-6 lg:top-[34px] xl:right-[90px]">
          <p className="text-[11px] font-bold uppercase text-muted">{categoryCard.title}</p>
          <ul className="mt-1.5 divide-y divide-line">
            {categoryCard.items.map((item) => (
              <li key={item.number}>
                <a
                  href={item.href}
                  className="flex h-10 items-center gap-4 text-[15px] font-bold hover:text-brand"
                >
                  <span className="w-3.5 text-xs text-brand">{item.number}</span>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <nav aria-label={productHero.jumpLabel} className="container-page relative z-10 lg:absolute lg:inset-x-0 lg:bottom-0">
        <div className="flex items-center gap-x-[26px] overflow-x-auto rounded-tr-[18px] bg-white py-3 scrollbar-none lg:h-[66px] lg:px-7 lg:py-0">
          <span className="mr-6 hidden shrink-0 text-[11px] font-bold uppercase text-muted xl:block">
            {productHero.jumpLabel}
          </span>
          {productHero.jumpLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`flex shrink-0 items-center gap-2 py-1 text-[15px] font-bold hover:text-brand lg:max-xl:text-[13px] ${link.isHighlighted ? "text-brand" : ""}`}
            >
              {link.label}
              <Icon
                name="arrow-right"
                className={`size-3.5 ${link.isHighlighted ? "text-brand" : "text-muted"}`}
              />
            </a>
          ))}
        </div>
      </nav>
    </section>
  );
}
