import { ButtonLink } from "@/components/button-link.component";
import { Eyebrow } from "@/components/eyebrow.component";
import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { TitleLines } from "@/components/title-lines.component";

import { specificationGuide } from "../_data/product-page.data";
import { MotionCard } from "@/components/motion-card.component";

export function SpecificationGuideSection() {
  const { checklist, cta } = specificationGuide;

  return (
    <section id="panduan" className="py-16 lg:pb-[110px] lg:pt-[98px]">
      <div className="container-page grid items-start gap-10 lg:grid-cols-[460fr_680fr] lg:gap-x-[60px]">
        <div className="relative w-full max-w-[460px] overflow-hidden rounded-[20px] max-lg:mx-auto max-lg:aspect-[460/560] lg:mt-3 lg:h-[860px]">
          <ImagePlaceholder
            image={specificationGuide.image}
            sizes="(min-width: 1024px) 460px, 100vw"
          />
          <div className="absolute bottom-8 right-0 w-[260px] rounded-l-2xl bg-white px-6 py-[22px] shadow-float">
            <p className="text-base font-bold">{checklist.title}</p>
            <ul className="mt-3 space-y-3">
              {checklist.items.map((item) => (
                <li
                  key={item.label}
                  className={`flex items-center gap-2.5 text-sm font-bold leading-5 ${item.isDone ? "" : "text-muted"}`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex size-5 items-center justify-center rounded-full ${item.isDone ? "bg-brand text-white" : "border-2 border-border"}`}
                  >
                    {item.isDone && <Icon name="check" className="size-3 [stroke-width:3.5]" />}
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <Eyebrow>{specificationGuide.eyebrow}</Eyebrow>
          <h2 className="mt-[19px] text-3xl font-bold leading-tight sm:text-4xl lg:text-[32px] xl:text-[40px] xl:leading-[49px]">
            <TitleLines lines={specificationGuide.title} />
          </h2>
          <p className="mt-[17px] text-base leading-[27px] text-copy">
            {specificationGuide.description}
          </p>
          <ul className="mt-[35px] grid gap-x-5 gap-y-4 sm:grid-cols-2">
            {specificationGuide.items.map((item, index) => (
              <MotionCard as="li" index={index}
                key={item.number}
                className="relative min-h-[156px] rounded-2xl border border-line p-[21px]"
              >
                <div className="flex items-center gap-4 pr-6">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-brand-tint text-brand">
                    <Icon name={item.icon} className="size-5" />
                  </span>
                  <h3 className="text-[17px] font-bold leading-6">{item.title}</h3>
                </div>
                <span className="absolute right-[22px] top-[31px] text-[13px] font-bold text-[#c3cbd2]">
                  {item.number}
                </span>
                <p className="mt-3.5 text-sm leading-[22px] text-copy">{item.description}</p>
              </MotionCard>
            ))}
          </ul>
          <ButtonLink href={cta.href} hasArrow className="mt-[29px] min-h-[52px]">
            {cta.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
