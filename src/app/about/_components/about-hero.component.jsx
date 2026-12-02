import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { Icon } from "@/components/icon.component";
import { PageIntro } from "@/components/page-intro.component";

import { aboutHero } from "../_data/about-page.data";

export function AboutHero() {
  const { foundedCard, tags } = aboutHero;

  return (
    <section className="relative lg:min-h-[780px]">
      <div className="container-page pt-10 md:max-lg:relative md:max-lg:z-10 md:max-lg:pb-60 lg:pt-[82px]">
        <div className="lg:w-1/2">
          <PageIntro
            content={aboutHero}
            titleClassName="lg:text-5xl xl:text-[60px] xl:leading-[70px]"
            descriptionClassName="mt-[19px] max-w-[440px] text-[17px] leading-8 xl:text-[19px]"
          >
            <ul className="mt-9 flex max-w-[440px] flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-[55px] text-[15px] font-bold max-lg:pt-6 lg:max-xl:max-w-[360px] xl:flex-nowrap">
              {tags.map((tag, index) => (
                <li key={tag} className="flex items-center gap-2 whitespace-nowrap">
                  {tag}
                  {index < tags.length - 1 && (
                    <span aria-hidden="true" className="size-[5px] rounded-full bg-brand" />
                  )}
                </li>
              ))}
            </ul>
          </PageIntro>
        </div>
      </div>

      {/* Di tablet gambar menjadi latar teks hero; di ukuran lain letaknya tidak berubah. */}
      <div className="relative mt-10 h-[420px] max-lg:mb-16 sm:h-[520px] md:max-lg:absolute md:max-lg:inset-0 md:max-lg:mb-0 md:max-lg:mt-0 md:max-lg:!h-auto lg:absolute lg:left-1/2 lg:top-[41px] lg:mt-0 lg:h-[640px] lg:w-1/2 lg:max-w-[720px]">
        <div className="relative h-full overflow-hidden lg:rounded-l-3xl min-[1441px]:rounded-r-3xl">
          <ImagePlaceholder image={aboutHero.image} sizes="(min-width: 1024px) 50vw, 100vw" isPriority />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-white from-30% via-white/80 via-65% to-white/20 md:max-lg:block"
        />
        <p className="absolute right-4 top-[30px] flex min-h-11 items-center gap-3 rounded-full bg-white/95 pl-4 pr-7 text-sm font-bold lg:right-[29px]">
          <Icon name="box" className="size-[18px] text-brand" />
          {aboutHero.badge}
        </p>
        <div className="absolute -bottom-10 left-6 w-[260px] md:max-lg:bottom-8 rounded-2xl bg-navy bg-linear-to-bl from-[#17608f] to-navy to-60% px-7 pb-[22px] pt-[30px] text-white lg:-left-20 lg:bottom-10">
          <p className="text-xs font-bold uppercase text-brand-light">{foundedCard.label}</p>
          <p className="mt-1 text-5xl font-bold leading-[60px]">{foundedCard.year}</p>
          <p className="mt-2 whitespace-nowrap border-t border-white/15 pt-3.5 text-[13px] text-white/75">
            {foundedCard.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
