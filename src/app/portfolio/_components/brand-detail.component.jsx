"use client";

import { useState } from "react";

import { ButtonLink } from "@/components/button-link.component";
import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";

import { brandDetail } from "../_data/portfolio-page.data";
import { BrandLogo } from "./brand-logo.component";

export function BrandDetail({ id, brand, onClose }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  return (
    <section
      id={id}
      aria-label={`${brandDetail.eyebrow} ${brand.name}`}
      className="grid gap-6 rounded-[20px] bg-white p-5 sm:p-[30px] lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-x-[50px] lg:pl-10 lg:pr-5"
    >
      <div className="relative lg:pt-2.5">
        <BrandLogo logo={brand.logo} className="h-[65px] w-[151px]" />
        <button
          type="button"
          onClick={onClose}
          aria-label={brandDetail.closeLabel}
          className="absolute right-0 top-5 flex size-9 items-center justify-center rounded-full bg-surface hover:bg-brand-tint"
        >
          <Icon name="close" className="size-4 [stroke-width:2.5]" />
        </button>
        <p className="mt-8 text-xs font-bold uppercase text-brand">{brandDetail.eyebrow}</p>
        <h3 className="mt-1 text-[26px] font-bold leading-9">{brand.name}</h3>
        <dl className="mt-3.5 border-t border-line">
          {brandDetail.fields.map((field) => (
            <div
              key={field.key}
              className="grid min-h-12 grid-cols-[110px_1fr] items-center gap-x-2 border-b border-line py-2 sm:grid-cols-[140px_1fr] sm:gap-x-0"
            >
              <dt className="text-[11px] font-bold uppercase text-muted">{field.label}</dt>
              <dd className="text-[15px] font-bold">{brand[field.key]}</dd>
            </div>
          ))}
        </dl>
        <ButtonLink href={brandDetail.cta.href} hasArrow className="mt-[29px] !text-sm">
          {brandDetail.cta.label}
        </ButtonLink>
      </div>

      <div className="grid gap-3 sm:grid-cols-[470fr_220fr] sm:gap-5">
        <div className="relative aspect-[470/410] overflow-hidden rounded-[14px]">
          <ImagePlaceholder
            image={brand.images[activeImageIndex]}
            sizes="(min-width: 1024px) 470px, 100vw"
          />
          <span className="absolute right-[14px] top-3.5 flex h-[26px] items-center rounded-full bg-white/90 px-[11px] text-xs font-bold text-copy">
            {brandDetail.sampleBadge}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-1 sm:grid-rows-3">
          {brand.images.map((image, index) => (
            <button
              key={image.alt}
              type="button"
              onClick={() => setActiveImageIndex(index)}
              aria-label={`${brandDetail.thumbnailLabel} ${index + 1}`}
              aria-pressed={index === activeImageIndex}
              className={`relative min-h-[70px] rounded-[14px] border-2 p-0.5 ${index === activeImageIndex ? "border-brand" : "border-transparent"}`}
            >
              <span className="relative block size-full overflow-hidden rounded-[10px]">
                <ImagePlaceholder image={image} sizes="220px" isLabelHidden />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
