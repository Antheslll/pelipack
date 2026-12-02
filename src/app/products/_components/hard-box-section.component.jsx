import { ButtonLink } from "@/components/button-link.component";
import { Eyebrow } from "@/components/eyebrow.component";
import { TitleLines } from "@/components/title-lines.component";

import { hardBox } from "../_data/product-page.data";
import { CaptionedImage } from "./captioned-image.component";
import { SpecificationList } from "./specification-list.component";

export function HardBoxSection() {
  const [mainItem, ...detailItems] = hardBox.gallery;

  return (
    <section
      id="hard-box"
      className="bg-navy bg-[radial-gradient(ellipse_760px_480px_at_10%_0%,#164f73,transparent)] py-16 lg:pb-[110px] lg:pt-[102px]"
    >
      <div className="container-page grid items-start gap-12 lg:grid-cols-[620fr_520fr] lg:gap-x-[60px]">
        <div className="grid grid-cols-2 gap-5 max-lg:order-last lg:pt-2">
          <CaptionedImage
            item={mainItem}
            tone="dark"
            hasSampleBadge
            className="col-span-2 aspect-[620/470]"
          />
          {detailItems.map((item) => (
            <CaptionedImage key={item.caption} item={item} tone="dark" className="aspect-[300/240]" />
          ))}
        </div>

        <div>
          <Eyebrow tone="dark">{hardBox.eyebrow}</Eyebrow>
          <h2 className="mt-[19px] text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[32px] xl:text-[40px] xl:leading-[49px]">
            <TitleLines lines={hardBox.title} accentClassName="text-brand-light" />
          </h2>
          {/* Tablet: deskripsi di kiri; contoh konstruksi dan tabel di kanan. Ukuran lain tetap bertumpuk. */}
          <div className="md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-start md:max-lg:gap-x-8">
            <div className="mt-6 space-y-3.5 text-base leading-[27px] text-white/70">
              {hardBox.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="md:max-lg:mt-6">
              <p className="mt-[31px] text-[11px] font-bold uppercase text-white/50 md:max-lg:mt-0">
                {hardBox.constructionLabel}
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {hardBox.constructions.map((construction) => (
                  <li
                    key={construction}
                    className="flex h-8 items-center rounded-full border border-white/80 px-3.5 text-[13px] font-bold text-white"
                  >
                    {construction}
                  </li>
                ))}
              </ul>
              <div className="mt-[26px]">
                <SpecificationList items={hardBox.specifications} tone="dark" isTabletCompact />
              </div>
            </div>
            <div className="md:max-lg:col-span-2">
              <ButtonLink href={hardBox.cta.href} hasArrow className="mt-[34px] min-h-[52px]">
                {hardBox.cta.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
