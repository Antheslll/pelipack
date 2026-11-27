import Link from "next/link";

import { products, productsSection } from "../_data/products.data";
import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { SectionHeader } from "@/components/section-header.component";

export function ProductsSection() {
  const detailRows = [
    { key: "application", label: productsSection.applicationLabel },
    { key: "material", label: productsSection.materialLabel },
  ];

  return (
    <section id="produk" className="bg-surface py-16 lg:pb-[110px] lg:pt-[98px]">
      <div className="container-page">
        <SectionHeader content={productsSection} bodyClassName="xl:mt-3.5" />

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-[72px] lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.name} className="flex flex-col rounded-[18px] bg-white p-3">
              <div className="relative aspect-[362/250] overflow-hidden rounded-xl">
                <ImagePlaceholder image={product.image} sizes="(min-width: 1024px) 362px, 100vw" />
                <span className="absolute left-4 top-4 flex h-7 min-w-[46px] items-center justify-center rounded-full bg-white text-xs font-bold text-brand">
                  {product.number}
                </span>
                {product.tag && (
                  <span className="absolute right-4 top-4 flex h-7 items-center rounded-full bg-navy/90 px-3 text-[11px] font-bold text-white">
                    {product.tag}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col px-4 pb-1 pt-[27px]">
                <h3 className="text-2xl font-bold leading-8">{product.name}</h3>
                <p className="mb-[17px] mt-1.5 text-[15px] leading-6 text-copy">
                  {product.description}
                </p>

                <dl className="mt-auto border-t border-line">
                  {detailRows.map((row) => (
                    <div
                      key={row.key}
                      className="grid min-h-[46px] grid-cols-[92px_1fr] items-center border-b border-line py-2 lg:grid-cols-[76px_1fr] xl:grid-cols-[92px_1fr]"
                    >
                      <dt className="text-[11px] font-bold uppercase text-muted">{row.label}</dt>
                      <dd className="text-sm font-bold xl:whitespace-nowrap xl:tracking-[-0.1px]">{product[row.key]}</dd>
                    </div>
                  ))}
                </dl>

                <Link
                  href={product.href}
                  className="group mt-[15px] flex items-center justify-between text-[15px] font-bold text-brand"
                >
                  <span>
                    {productsSection.linkLabel}
                    <span className="sr-only"> {product.name}</span>
                  </span>
                  <span className="flex size-11 items-center justify-center rounded-full bg-brand-tint transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon name="arrow-right" className="size-[18px]" />
                  </span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
