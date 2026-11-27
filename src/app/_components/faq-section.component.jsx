import { faqSection } from "../_data/faq.data";
import { ButtonLink } from "@/components/button-link.component";
import { Eyebrow } from "@/components/eyebrow.component";
import { FaqAccordion } from "./faq-accordion.component";
import { Icon } from "@/components/icon.component";
import { TitleLines } from "@/components/title-lines.component";

export function FaqSection() {
  const { contactCard, cta } = faqSection;

  return (
    <section id="faq" className="bg-surface py-16 lg:pb-[110px] lg:pt-[98px]">
      <div className="container-page grid items-start gap-10 lg:grid-cols-[minmax(0,420fr)_minmax(0,720fr)] lg:gap-x-[60px]">
        <div>
          <Eyebrow>{faqSection.eyebrow}</Eyebrow>
          <h2 className="mt-[22px] text-3xl font-bold leading-tight sm:text-4xl lg:text-[30px] xl:w-[460px] xl:text-[40px] xl:leading-[50px]">
            <TitleLines lines={faqSection.title} />
          </h2>
          <div className="mt-5 space-y-3 text-[15px] leading-[26px] text-copy">
            {faqSection.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ButtonLink href={cta.href} hasArrow className="mt-7 min-h-[50px]">
            {cta.label}
          </ButtonLink>

          <div className="mt-9 min-h-[150px] rounded-[18px] bg-navy bg-linear-to-br from-navy from-35% to-[#175a86] px-7 py-[26px] text-white">
            <p className="text-lg font-bold leading-6">{contactCard.title}</p>
            <p className="mt-1 text-sm text-white/70">{contactCard.description}</p>
            <a
              href={contactCard.phoneHref}
              className="mt-[14px] inline-flex items-center gap-2.5 text-base font-bold"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-brand">
                <Icon name="phone" className="size-4" />
              </span>
              {contactCard.phoneLabel}
            </a>
          </div>
        </div>

        <FaqAccordion />
      </div>
    </section>
  );
}
