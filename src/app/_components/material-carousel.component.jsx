"use client";

import { useRef, useState } from "react";

import { materialFilterOrder, materials, materialsSection } from "../_data/materials.data";
import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";

const formatCount = (value) => String(value).padStart(2, "0");

const ARROW_CLASSES =
  "flex size-11 items-center justify-center rounded-full border transition-colors disabled:cursor-default disabled:border-border disabled:bg-white disabled:text-ink";

export function MaterialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);
  // Selama scroll dipicu tombol, posisi scroll tidak boleh menimpa pilihan user.
  const isSelectingRef = useRef(false);

  const lastIndex = materials.length - 1;

  const handleSelect = (index) => {
    const nextIndex = Math.min(Math.max(index, 0), lastIndex);
    const track = trackRef.current;
    const card = track.children[nextIndex];

    isSelectingRef.current = true;
    setActiveIndex(nextIndex);
    track.scrollTo({
      left: card.offsetLeft - track.children[0].offsetLeft,
      behavior: "smooth",
    });
  };

  const handleUserScroll = () => {
    isSelectingRef.current = false;
  };

  const handleScroll = () => {
    if (isSelectingRef.current) return;

    const track = trackRef.current;
    const [firstCard, secondCard] = track.children;
    const step = secondCard.offsetLeft - firstCard.offsetLeft;
    const isAtEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;

    setActiveIndex(isAtEnd ? lastIndex : Math.round(track.scrollLeft / step));
  };

  return (
    <>
      <div className="container-page mt-12 flex items-center justify-between gap-6 lg:mt-[72px]">
        <div
          role="group"
          aria-label={materialsSection.eyebrow}
          className="scrollbar-none flex min-w-0 gap-2.5 overflow-x-auto"
        >
          {materialFilterOrder.map((id) => {
            const index = materials.findIndex((material) => material.id === id);
            const isActive = index === activeIndex;

            return (
              <button
                key={id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelect(index)}
                className={`h-9 shrink-0 rounded-full border px-[14px] text-[13px] font-bold transition-colors ${isActive ? "border-brand bg-brand text-white" : "border-border hover:border-brand hover:text-brand"}`}
              >
                {materials[index].name}
              </button>
            );
          })}
        </div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button
            type="button"
            aria-label="Material sebelumnya"
            disabled={activeIndex === 0}
            onClick={() => handleSelect(activeIndex - 1)}
            className={`${ARROW_CLASSES} border-brand bg-brand text-white`}
          >
            <Icon name="arrow-left" className="size-[18px]" />
          </button>
          <button
            type="button"
            aria-label="Material berikutnya"
            disabled={activeIndex === lastIndex}
            onClick={() => handleSelect(activeIndex + 1)}
            className={`${ARROW_CLASSES} border-brand bg-brand text-white`}
          >
            <Icon name="arrow-right" className="size-[18px]" />
          </button>
        </div>
      </div>

      {/* Track melebar sampai tepi layar agar kartu berikutnya terlihat sebagian. */}
      <div className="relative mt-8">
        <ul
          ref={trackRef}
          onScroll={handleScroll}
          onPointerDown={handleUserScroll}
          onTouchStart={handleUserScroll}
          onWheel={handleUserScroll}
          className="scrollbar-none flex snap-x snap-mandatory scroll-px-[max(1.5rem,calc((100%-1200px)/2))] gap-6 overflow-x-auto px-[max(1.5rem,calc((100%-1200px)/2))]"
        >
          {materials.map((material) => (
            <li
              key={material.id}
              className="flex w-[282px] max-w-[82%] shrink-0 snap-start flex-col rounded-2xl bg-surface p-2.5 pb-3.5"
            >
              <div className="relative aspect-[262/230] overflow-hidden rounded-[10px]">
                <ImagePlaceholder image={material.image} sizes="282px" />
              </div>
              <div className="flex flex-1 flex-col px-3.5 pt-5">
                <h3 className="text-xl font-bold leading-7">{material.name}</h3>
                <p className="mb-5 mt-1.5 min-h-11 text-sm leading-[22px] text-copy">
                  {material.description}
                </p>
                <dl className="mt-auto">
                  <div className="border-t border-line pt-2.5">
                    <dt className="text-[11px] font-bold uppercase text-muted">
                      {materialsSection.applicationLabel}
                    </dt>
                    <dd className="pb-1 text-sm font-bold">{material.application}</dd>
                  </div>
                  <div className="border-t border-line pt-2.5">
                    <dt className="text-[11px] font-bold uppercase text-muted">
                      {materialsSection.grammageLabel}
                    </dt>
                    <dd className="text-sm font-bold">{material.grammage}</dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ul>
        {activeIndex < lastIndex && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-linear-to-l from-white to-transparent"
          />
        )}
      </div>

      <div className="container-page mt-9 flex items-center gap-6 lg:gap-20">
        <div aria-hidden="true" className="h-[3px] flex-1 rounded-full bg-line">
          <div
            className="h-full rounded-full bg-brand transition-[width] duration-300"
            style={{ width: `${((activeIndex + 1) / materials.length) * 100}%` }}
          />
        </div>
        <p aria-live="polite" className="text-[13px] font-bold">
          {formatCount(activeIndex + 1)} / {formatCount(materials.length)}
        </p>
      </div>
    </>
  );
}
