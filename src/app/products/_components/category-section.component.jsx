import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { SectionHeader } from "@/components/section-header.component";

import { categories, categorySection } from "../_data/product-page.data";
import { MotionCard } from "@/components/motion-card.component";

export function CategorySection() {
  return (
    <section id="kategori" className="py-16 lg:pb-[111px] lg:pt-[98px]">
      <div className="container-page">
        <SectionHeader
          content={categorySection}
          titleClassName="lg:text-[40px] lg:leading-[49px]"
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-[77px] lg:grid-cols-3">
          {categories.map((category, index) => (
            <MotionCard as="li" index={index} key={category.number} className="flex flex-col rounded-[18px] bg-surface p-3">
              <div className="relative aspect-[362/300] overflow-hidden rounded-xl">
                <ImagePlaceholder image={category.image} sizes="(min-width: 1024px) 362px, 100vw" />
                <span className="absolute left-4 top-4 flex h-7 min-w-[46px] items-center justify-center rounded-full bg-white text-xs font-bold text-brand">
                  {category.number}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-4 pb-3.5 pt-[29px]">
                <h3 className="text-2xl font-bold leading-8">{category.name}</h3>
                <p className="mb-[27px] mt-2 text-[15px] leading-6 text-copy">
                  {category.description}
                </p>
                <a
                  href={category.link.href}
                  className="mt-auto flex min-h-[49px] items-center justify-between gap-3 rounded-lg border border-border bg-white px-5 text-[15px] font-bold text-brand hover:border-brand"
                >
                  {category.link.label}
                  <Icon name="arrow-right" className="size-4" />
                </a>
              </div>
            </MotionCard>
          ))}
        </ul>
      </div>
    </section>
  );
}
