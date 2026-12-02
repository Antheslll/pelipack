import { Icon } from "@/components/icon.component";
import { SectionHeader } from "@/components/section-header.component";

import { contactCards, contactInfoSection } from "../_data/contact-page.data";
import { LocationMap } from "./location-map.component";
import { MotionCard } from "@/components/motion-card.component";

export function ContactInfoSection() {
  return (
    <section className="bg-surface py-16 lg:pb-[110px] lg:pt-[98px]">
      <div className="container-page">
        <SectionHeader content={contactInfoSection} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-[43px] lg:grid-cols-4">
          {contactCards.map((card, index) => (
            <MotionCard as="li" index={index}
              key={card.number}
              className="relative rounded-[18px] lg:min-h-[300px] bg-white px-6 pb-5 pt-6 lg:px-4 xl:px-6"
            >
              <span className="flex size-[52px] items-center justify-center rounded-[14px] bg-brand-tint text-brand">
                <Icon name={card.icon} className="size-[22px]" />
              </span>
              <span className="absolute right-6 top-8 text-[13px] font-bold text-[#c3cbd2]">
                {card.number}
              </span>
              <h3 className="mt-[25px] text-[11px] font-bold uppercase leading-4 text-muted">
                {card.label}
              </h3>
              <div
                className={`mt-2.5 break-words font-bold leading-6 ${card.isLarge ? "text-lg lg:text-[15px] xl:text-lg" : "text-base lg:text-sm xl:text-base"}`}
              >
                {card.values.map((value) =>
                  value.href ? (
                    <a key={value.text} href={value.href} className="block hover:text-brand">
                      {value.text}
                    </a>
                  ) : (
                    <p key={value.text}>{value.text}</p>
                  ),
                )}
              </div>
              <p className="mt-[18px] text-[13.5px] leading-[21.5px] text-copy">{card.description}</p>
            </MotionCard>
          ))}
        </ul>
        <LocationMap />
      </div>
    </section>
  );
}
