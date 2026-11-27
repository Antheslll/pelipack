import { hero } from "../_data/hero.data";
import { ButtonLink } from "@/components/button-link.component";
import { HeroHighlights } from "./hero-highlights.component";
import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { TitleLines } from "@/components/title-lines.component";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-white">
      <div className="container-page relative z-10 pt-10 lg:pt-[59px]">
        <p className="inline-flex min-h-[34px] items-center gap-2.5 rounded-full bg-brand-tint px-[14px] py-1.5 text-xs font-bold uppercase text-brand sm:min-w-[352px]">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-brand" />
          {hero.badge}
        </p>
        <h1 className="mt-6 text-[38px] font-bold leading-[1.18] sm:text-5xl sm:leading-[1.18] lg:mt-[27px] lg:text-[58px] lg:leading-[68px]">
          <TitleLines lines={hero.title} />
        </h1>
        <p className="mt-3 max-w-[580px] text-base leading-[29px] text-copy lg:mt-2 lg:text-[17px]">
          {hero.description}
        </p>
        <div className="mt-8 flex flex-col gap-3.5 sm:flex-row lg:mt-[72px]">
          <ButtonLink href={hero.primaryCta.href} hasArrow className="min-h-[52px]">
            {hero.primaryCta.label}
          </ButtonLink>
          <ButtonLink href={hero.secondaryCta.href} variant="outline" className="min-h-[52px]">
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>
        <p className="mt-10 text-xs font-bold uppercase leading-4 text-muted">
          {hero.productsLabel}
        </p>
        <ul className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] font-bold leading-[22px]">
          {hero.products.map((product, index) => (
            <li key={product} className="flex items-center gap-2">
              {product}
              {index < hero.products.length - 1 && (
                <span aria-hidden="true" className="size-[5px] rounded-full bg-brand" />
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-8 h-[360px] sm:h-auto sm:aspect-[16/9] lg:absolute lg:right-0 lg:top-0 lg:mt-0 lg:aspect-auto lg:h-[800px] lg:w-[67%]">
        <ImagePlaceholder
          image={hero.image}
          sizes="(min-width: 1024px) 67vw, 100vw"
          isPriority
          placeholderClassName="!bg-linear-to-bl !from-[#a9b6bf] !to-[#eef1f3] lg:pl-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-white via-white/10 via-35% to-transparent lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-white to-transparent"
        />

        <div
          className="absolute right-4 top-4 min-w-[190px] whitespace-nowrap rounded-2xl bg-white/90 p-5 shadow-float backdrop-blur lg:right-[max(1.5rem,calc((100vw-1200px)/2))] lg:top-[47px] lg:h-[132px]"
        >
          <span className="flex size-10 items-center justify-center rounded-[10px] bg-brand-tint text-brand">
            <Icon name="box" />
          </span>
          <p className="mt-[15px] text-[15px] font-bold leading-5">{hero.categoryCard.title}</p>
          <p className="mt-1 text-xs text-copy">{hero.categoryCard.caption}</p>
        </div>

        <a
          href={hero.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-6 right-6 flex flex-col items-end gap-3 lg:bottom-auto lg:right-[max(0.75rem,calc((100vw-1200px)/2-34px))] lg:top-[264px]"
        >
          <span className="flex size-[72px] items-center justify-center rounded-full bg-brand text-white shadow-float lg:mr-14">
            <Icon name="phone" className="size-7" />
          </span>
          <span className="rounded-full bg-white px-3.5 py-2 text-[13px] font-bold shadow-float">
            {hero.whatsapp.label}
          </span>
        </a>
      </div>

      <HeroHighlights />
    </section>
  );
}
