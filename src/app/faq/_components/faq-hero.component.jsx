import { FramedImage } from "@/components/framed-image.component";
import { PageIntro } from "@/components/page-intro.component";

import { faqCategories, faqHero } from "../_data/faq-page.data";

export function FaqHero() {
  const questionCount = faqCategories.reduce(
    (total, category) => total + category.questions.length,
    0,
  );

  return (
    <section className="bg-[#e9eef2] py-10 lg:min-h-[561px] lg:pb-[55px] lg:pt-[61px]">
      <div className="container-page grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)]">
        <div className="lg:pt-[11px]">
          <PageIntro
            content={faqHero}
            eyebrowClassName="mt-8 lg:mt-[46px]"
            titleClassName="lg:text-[34px] xl:text-[52px] xl:leading-[62px]"
          >
            <div className="mt-[29px] flex flex-wrap items-center gap-2.5 xl:w-[700px] xl:flex-nowrap">
              <p className="mr-[3px] whitespace-nowrap text-xs font-bold uppercase text-muted max-sm:w-full">
                {faqHero.jumpLabel}
              </p>
              {faqCategories.map((category) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="hidden md:flex h-[38px] items-center gap-2.5 whitespace-nowrap rounded-full bg-white px-[15px] text-[13.5px] font-bold hover:text-brand"
                >
                  <span className="text-xs text-brand">{category.number}</span>
                  {category.shortName}
                </a>
              ))}
            </div>
          </PageIntro>
        </div>

        <div className="lg:[--frame-height:420px]">
          <FramedImage image={faqHero.image} offsetClassName="bg-[#cde0ee]">
            <p className="absolute left-6 top-6 flex min-h-[92px] w-[200px] items-start gap-3 rounded-2xl bg-white px-[22px] pt-4">
              <span className="text-[34px] font-bold leading-10 text-brand">{questionCount}</span>
              <span className="pt-1.5">
                <span className="block text-sm font-bold leading-5">{faqHero.countLabel}</span>
                <span className="block text-[13px] leading-5 text-copy">
                  {faqHero.categoryCountPrefix} {faqCategories.length} {faqHero.categoryCountSuffix}
                </span>
              </span>
            </p>
          </FramedImage>
        </div>
      </div>
    </section>
  );
}
