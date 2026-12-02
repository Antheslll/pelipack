import { ImagePlaceholder } from "@/components/image-placeholder.component";

import { brandSection } from "../_data/portfolio-page.data";
import { BrandLogo } from "./brand-logo.component";

export function BrandCard({ brand, isSelected, detailId, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-expanded={isSelected}
      aria-controls={isSelected ? detailId : undefined}
      // Di HP (<768px) kartu hanya tampilan: tanpa hover, tanpa sorotan terpilih, dan tidak bisa diketuk.
      className={`group relative flex h-[190px] w-full flex-col overflow-hidden rounded-2xl border bg-white px-3 pb-3.5 text-left max-md:pointer-events-none max-md:!border-line max-md:!ring-0 sm:h-[230px] sm:px-[19px] sm:pb-[17px] lg:max-xl:px-3 ${isSelected ? "border-brand ring-1 ring-brand" : "border-line hover:border-brand"}`}
    >
      <span className="flex flex-1 items-center justify-center">
        <BrandLogo logo={brand.logo} />
      </span>
      <span className="flex flex-col items-start gap-0.5 border-t border-line pt-3 sm:flex-row sm:items-center sm:justify-between sm:gap-1 sm:pt-4">
        <span className="text-sm font-bold">{brand.name}</span>
        <span className="text-xs font-bold text-muted sm:text-right">{brand.typeLabel}</span>
      </span>

      {/* Pratinjau saat hover atau fokus keyboard (perangkat dengan kursor). */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity [@media(hover:hover)]:block max-md:!hidden ${isSelected ? "" : "group-hover:opacity-100 group-focus-visible:opacity-100"}`}
      >
        <span className="absolute inset-0">
          <ImagePlaceholder image={brand.images[0]} sizes="285px" isLabelHidden />
        </span>
        <span className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/20 to-transparent" />
        <span className="absolute left-4 top-4 flex h-[34px] w-[86px] items-center justify-center rounded-md bg-white/95 text-[11px] font-bold uppercase text-muted">
          {brandSection.smallLogoPlaceholder}
        </span>
        <span className="absolute inset-x-[19px] bottom-5 text-white">
          <span className="block text-lg font-bold">{brand.name}</span>
          <span className="mt-1.5 flex items-center justify-between gap-2">
            <span className="flex h-6 items-center rounded-full bg-brand px-2.5 text-[11px] font-bold">
              {brand.typeLabel}
            </span>
            <span className="text-right text-xs font-bold">{brandSection.hoverLabel}</span>
          </span>
        </span>
      </span>
    </button>
  );
}
