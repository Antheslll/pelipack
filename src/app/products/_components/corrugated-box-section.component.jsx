import { Icon } from "@/components/icon.component";
import { SectionHeader } from "@/components/section-header.component";

import { corrugatedBox } from "../_data/product-page.data";
import { CaptionedImage } from "./captioned-image.component";

export function CorrugatedBoxSection() {
  const [mainItem, ...detailItems] = corrugatedBox.gallery;

  return (
    <section id="corrugated-box" className="py-16 lg:pb-[105px] lg:pt-[98px]">
      <div className="container-page">
        <SectionHeader
          content={corrugatedBox}
          titleClassName="lg:text-[40px] lg:leading-[49px]"
        />

        {/* Tablet: gambar utama selebar penuh, dua gambar kecil berdampingan. */}
        <div className="mt-12 grid gap-5 md:max-lg:grid-cols-2 lg:mt-[61px] lg:grid-cols-[760fr_420fr] lg:grid-rows-[230px_230px]">
          <CaptionedImage
            item={mainItem}
            captionTone="navy"
            hasSampleBadge
            className="aspect-[760/480] md:max-lg:col-span-2 lg:row-span-2 lg:aspect-auto"
          />
          {detailItems.map((item) => (
            <CaptionedImage
              key={item.caption}
              item={item}
              captionTone="navy"
              className="aspect-[420/230] md:max-lg:aspect-[4/3] lg:aspect-auto"
            />
          ))}
        </div>

        <dl className="mt-[30px] grid gap-y-6 rounded-[18px] bg-night py-7 text-white sm:grid-cols-2 lg:grid-cols-5">
          {corrugatedBox.specifications.map((item) => (
            <div
              key={item.label}
              className="border-white/10 px-7 lg:px-4 lg:not-first:border-l xl:px-7"
            >
              <dt>
                <Icon name={item.icon} className="size-6 text-brand-light" />
                <span className="mt-[17px] block text-[11px] font-bold uppercase text-white/50">
                  {item.label}
                </span>
              </dt>
              <dd className="text-sm font-bold leading-6">{item.value}</dd>
            </div>
          ))}
        </dl>

        <a
          href={corrugatedBox.link.href}
          className="mt-[44px] inline-flex items-center gap-2.5 text-[15px] font-bold text-brand"
        >
          {corrugatedBox.link.label}
          <Icon name="arrow-right" className="size-4" />
        </a>
      </div>
    </section>
  );
}
