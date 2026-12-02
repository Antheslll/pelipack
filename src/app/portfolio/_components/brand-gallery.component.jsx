"use client";

import { Fragment, useState } from "react";

import { Icon } from "@/components/icon.component";

import {
  brands,
  brandSection,
  DEFAULT_BRAND_ID,
  packagingFilters,
  PAGE_SIZE,
} from "../_data/portfolio-page.data";
import { BrandCard } from "./brand-card.component";
import { BrandDetail } from "./brand-detail.component";
import { MotionCard } from "@/components/motion-card.component";

const DETAIL_ID = "brand-detail";

/**
 * Detail ditaruh tepat setelah kartu terpilih di DOM, lalu `order` memindahkannya
 * secara visual ke bawah baris kartu tersebut (2 kolom, atau 4 kolom mulai `lg`).
 */
const getDetailOrder = (index, columns) => (Math.floor(index / columns) + 1) * columns * 2 - 1;

export function BrandGallery() {
  const [filterId, setFilterId] = useState(packagingFilters[0].id);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedId, setSelectedId] = useState(DEFAULT_BRAND_ID);

  const filteredBrands =
    filterId === "all" ? brands : brands.filter((brand) => brand.typeId === filterId);
  const visibleBrands = filteredBrands.slice(0, visibleCount);

  const handleFilter = (id) => {
    setFilterId(id);
    setVisibleCount(PAGE_SIZE);
    setSelectedId(null);
  };

  return (
    <>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 lg:mt-[54px]">
        <div role="group" aria-label={brandSection.filterLabel} className="flex flex-wrap gap-2.5">
          {packagingFilters.map((filter) => {
            const isActive = filter.id === filterId;

            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleFilter(filter.id)}
                className={`h-10 rounded-full border px-[14px] text-sm font-bold transition-colors ${isActive ? "border-brand bg-brand text-white" : "border-border bg-white hover:border-brand hover:text-brand"}`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
        <p className="flex items-center gap-2.5 pr-2.5 text-sm text-copy max-md:hidden">
          <Icon name="info" className="size-[18px] text-muted" />
          {brandSection.hint}
        </p>
      </div>

      <ul className="mt-[34px] grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-[21px] lg:grid-cols-4">
        {visibleBrands.map((brand, index) => {
          const isSelected = brand.id === selectedId;

          return (
            <Fragment key={brand.id}>
              <MotionCard as="li" index={index}
                isHoverable={false}
                className="relative order-(--card-order)"
                style={{ "--card-order": index * 2 }}
              >
                <BrandCard
                  brand={brand}
                  isSelected={isSelected}
                  detailId={DETAIL_ID}
                  onSelect={() => setSelectedId(isSelected ? null : brand.id)}
                />
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-[calc(100%+10px)] -translate-x-1/2 border-x-[11px] max-md:hidden border-t-[11px] border-x-transparent border-t-white drop-shadow-sm"
                  />
                )}
              </MotionCard>
              {isSelected && (
                <li
                  className="order-(--order-sm) col-span-full pt-2 max-md:hidden lg:order-(--order-lg)"
                  style={{
                    "--order-sm": getDetailOrder(index, 2),
                    "--order-lg": getDetailOrder(index, 4),
                  }}
                >
                  <BrandDetail
                    key={brand.id}
                    id={DETAIL_ID}
                    brand={brand}
                    onClose={() => setSelectedId(null)}
                  />
                </li>
              )}
            </Fragment>
          );
        })}
      </ul>

      {visibleCount < filteredBrands.length && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
            className="flex min-h-[50px] items-center gap-4 rounded-lg border border-border bg-white px-[25px] text-[15px] font-bold hover:border-brand hover:text-brand"
          >
            {brandSection.loadMoreLabel}
            <Icon name="plus" className="size-[18px]" />
          </button>
        </div>
      )}
    </>
  );
}
