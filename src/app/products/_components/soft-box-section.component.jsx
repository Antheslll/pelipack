import { ButtonLink } from "@/components/button-link.component";
import { Eyebrow } from "@/components/eyebrow.component";
import { TitleLines } from "@/components/title-lines.component";

import { softBox } from "../_data/product-page.data";
import { CaptionedImage } from "./captioned-image.component";
import { SpecificationList } from "./specification-list.component";

export function SoftBoxSection() {
  const [mainItem, ...detailItems] = softBox.gallery;

  return (
    <section id="soft-box" className="bg-surface py-16 lg:pb-[110px] lg:pt-[98px]">
      <div className="container-page grid items-start gap-10 lg:grid-cols-[520fr_620fr] lg:gap-x-[60px]">
        <div>
          <Eyebrow>{softBox.eyebrow}</Eyebrow>
          <h2 className="mt-[19px] text-3xl font-bold leading-tight sm:text-4xl lg:text-[32px] xl:text-[40px] xl:leading-[49px]">
            <TitleLines lines={softBox.title} />
          </h2>
          {/* Tablet: deskripsi di kiri, tabel spesifikasi di kanan. Ukuran lain tetap bertumpuk. */}
          <div className="md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-start md:max-lg:gap-x-8">
            <div className="mt-6 space-y-3.5 text-base leading-[27px] text-copy">
              {softBox.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6">
              <SpecificationList items={softBox.specifications} isTabletCompact />
            </div>
            <div className="md:max-lg:col-span-2">
              <ButtonLink href={softBox.cta.href} hasArrow className="mt-9 min-h-[52px]">
                {softBox.cta.label}
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5 lg:pt-[10px]">
          <CaptionedImage item={mainItem} hasSampleBadge className="col-span-2 aspect-[620/494]" />
          {detailItems.map((item) => (
            <CaptionedImage key={item.caption} item={item} className="aspect-[300/240]" />
          ))}
        </div>
      </div>
    </section>
  );
}
