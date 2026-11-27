import { closingCta } from "../_data/cta.data";
import { ButtonLink } from "@/components/button-link.component";
import { Eyebrow } from "@/components/eyebrow.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { TitleLines } from "@/components/title-lines.component";

export function CtaSection() {
  const { primaryCta, secondaryCta } = closingCta;

  return (
    <section
      id="penawaran"
      className="relative overflow-hidden bg-linear-to-r from-navy from-30% via-[#0b2a44] via-70% to-[#084274]"
    >
      <div className="container-page relative z-10 pt-16 lg:min-h-[600px] lg:pb-[58px] lg:pt-[108px]">
        <Eyebrow tone="dark">{closingCta.eyebrow}</Eyebrow>
        <h2 className="mt-[19px] text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-4xl xl:text-5xl xl:leading-[58px]">
          <TitleLines lines={closingCta.title} accentClassName="text-brand-light" />
        </h2>
        <p className="mt-6 max-w-[560px] text-base leading-7 text-white/70">
          {closingCta.description}
        </p>
        <div className="mt-[35px] flex flex-col gap-3.5 sm:flex-row">
          <ButtonLink
            href={primaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            hasArrow
            className="min-h-[54px]"
          >
            {primaryCta.label}
          </ButtonLink>
          <ButtonLink
            href={secondaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline-light"
            className="min-h-[54px]"
          >
            {secondaryCta.label}
          </ButtonLink>
        </div>
      </div>

      <div className="relative mt-10 aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-[42%]">
        <ImagePlaceholder
          image={closingCta.image}
          tone="dark"
          sizes="(min-width: 1024px) 42vw, 100vw"
          placeholderClassName="!bg-none"
        />
      </div>
      <div className="h-16 lg:hidden" />
    </section>
  );
}
