import { hero } from "../_data/hero.data";
import { ButtonLink } from "@/components/button-link.component";
import { HeroHighlights } from "./hero-highlights.component";
import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { TitleLines } from "@/components/title-lines.component";

const DESKTOP_BACKDROP_CLASSES =
  "lg:bg-[linear-gradient(to_bottom,#eeeff3_0px,#f4f4f8_80px,#f9f9fd_160px,#f4f6fa_240px,#f0f1f6_320px,#eaebf0_385px,#ffffff_420px,#f7f6fb_480px,#fcfdfd_560px,#ffffff_100%)]";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-white">
      {/* Tablet: gambar menjadi latar teks hero. Desktop: latar disamakan dengan warna tepi kiri
          gambar agar hero tampak penuh dari tepi kiri sampai tepi kanan layar. */}
      <div className={`relative ${DESKTOP_BACKDROP_CLASSES}`}>
      <div className="container-page relative z-10 pt-10 md:max-lg:pb-10 lg:pt-[59px]">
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

      <div className="relative mt-8 h-[360px] sm:h-auto sm:aspect-[16/9] md:max-lg:absolute md:max-lg:inset-0 md:max-lg:mt-0 md:max-lg:!h-auto md:max-lg:!aspect-auto md:max-lg:[&_img]:object-right lg:absolute lg:left-[max(33%,calc(100%-1300px))] lg:right-0 lg:top-0 lg:mt-0 lg:aspect-auto lg:h-[800px]">
        <div className="absolute inset-0 lg:mask-l-from-65% lg:max-xl:mask-l-from-35% lg:[&_img]:object-right">
          <ImagePlaceholder
            image={hero.image}
            sizes="(min-width: 1280px) 1300px, (min-width: 1024px) 67vw, 100vw"
            isPriority
            placeholderClassName="!bg-linear-to-bl !from-[#a9b6bf] !to-[#eef1f3] lg:pl-24"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-white from-30% via-white/80 via-65% to-white/25 md:max-lg:block"
        />

        <div
          className="absolute right-4 top-4 min-w-[190px] whitespace-nowrap rounded-2xl bg-white/90 p-5 shadow-float backdrop-blur lg:right-[calc(max(1.5rem,(100vw-1200px)/2)+1.5rem)] lg:top-[47px] lg:h-[132px]"
        >
          <span className="flex size-10 items-center justify-center rounded-[10px] bg-brand-tint text-brand">
            <Icon name="box" />
          </span>
          <p className="mt-[15px] text-[15px] font-bold leading-5">{hero.categoryCard.title}</p>
          <p className="mt-1 text-xs text-copy">{hero.categoryCard.caption}</p>
        </div>
      </div>
      </div>

      <HeroHighlights />
    </section>
  );
}
