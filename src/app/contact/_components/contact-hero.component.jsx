import { ButtonLink } from "@/components/button-link.component";
import { FramedImage } from "@/components/framed-image.component";
import { Icon } from "@/components/icon.component";
import { PageIntro } from "@/components/page-intro.component";

import { contactHero } from "../_data/contact-page.data";

export function ContactHero() {
  const { primaryCta, whatsappCta } = contactHero;

  return (
    <section className="py-10 lg:min-h-[541px] lg:pb-[60px] lg:pt-[51px]">
      <div className="container-page grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)]">
        <div className="lg:pt-[21px]">
          <PageIntro
            content={contactHero}
            descriptionClassName="mt-2.5 max-w-[590px] text-[17px] leading-[29px]"
            eyebrowClassName="mt-8 lg:mt-[46px]"
            titleClassName="lg:text-[34px] xl:text-[52px] xl:leading-[62px] xl:tracking-[-0.3px] xl:[&>span]:whitespace-nowrap"
          >
            <div className="mt-[31px] flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
              <ButtonLink href={primaryCta.href} hasArrow className="min-h-[52px]">
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink
                href={whatsappCta.href}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                icon={<Icon name="whatsapp" className="size-[18px] text-[#1faa55]" />}
                className="min-h-[52px] !px-[23px]"
              >
                {whatsappCta.label}
              </ButtonLink>
            </div>
          </PageIntro>
        </div>
        <FramedImage image={contactHero.image} />
      </div>
    </section>
  );
}
