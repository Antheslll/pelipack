import { portfolioItems, portfolioSection } from "../_data/portfolio.data";
import { ButtonLink } from "@/components/button-link.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { SectionHeader } from "@/components/section-header.component";
import { MotionCard } from "@/components/motion-card.component";

export function PortfolioSection() {
  const { cta, imageBadge } = portfolioSection;

  return (
    <section id="portofolio" className="py-16 lg:pb-[120px] lg:pt-[98px]">
      <div className="container-page">
        <SectionHeader content={portfolioSection}>
          <ButtonLink href={cta.href} variant="ghost" hasArrow className="!mt-[11px] min-h-[50px]">
            {cta.label}
          </ButtonLink>
        </SectionHeader>

        <ul className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-[52px] lg:grid-cols-[590fr_285fr_285fr]">
          {portfolioItems.map((item, index) => (
            <MotionCard as="li" index={index} key={item.name} className={index === 0 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <div
                className={`relative overflow-hidden rounded-[18px] lg:h-[470px] ${index === 0 ? "aspect-[4/3] lg:aspect-auto" : "aspect-[285/400] lg:aspect-auto"}`}
              >
                <ImagePlaceholder image={item.image} sizes="(min-width: 1024px) 590px, 100vw" />
                <span className="absolute right-[18px] top-[18px] flex h-[26px] items-center rounded-full bg-white/90 px-3 text-xs font-bold text-copy">
                  {imageBadge}
                </span>
              </div>
              <p className="mt-6 text-xs font-bold uppercase leading-4 text-brand">
                {item.category}
              </p>
              <h3 className="mt-1.5 text-xl font-bold leading-7">{item.name}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="flex h-7 items-center rounded-full border border-border px-3.5 text-xs font-bold"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </MotionCard>
          ))}
        </ul>
      </div>
    </section>
  );
}
