"use client";

import { useState } from "react";

import { ButtonLink } from "@/components/button-link.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";

import { printingSection, productFinishings } from "../_data/product-page.data";

export function FinishingPicker() {
  const [activeId, setActiveId] = useState(productFinishings[0].id);

  return (
    <div>
      <p className="text-xs font-bold uppercase leading-5 text-muted">
        {printingSection.finishingLabel}
      </p>
      <div
        role="group"
        aria-label={printingSection.finishingLabel}
        className="hidden mt-3 md:grid gap-1 rounded-[10px] bg-white p-1.5 sm:grid-cols-3"
      >
        {productFinishings.map((finishing) => {
          const isActive = finishing.id === activeId;

          return (
            <button
              key={finishing.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveId(finishing.id)}
              className={`min-h-[38px] rounded-lg px-2 text-sm font-bold transition-colors ${isActive ? "bg-brand text-white" : "hover:text-brand"}`}
            >
              {finishing.tabLabel}
            </button>
          );
        })}
      </div>

      <ul className="mt-3.5 grid gap-x-5 gap-y-6 sm:grid-cols-3">
        {productFinishings.map((finishing) => {
          const isActive = finishing.id === activeId;

          return (
            <li key={finishing.id}>
              <button
                type="button"
                aria-label={finishing.name}
                aria-pressed={isActive}
                onClick={() => setActiveId(finishing.id)}
                className={`block w-full rounded-[18px] border-2 p-1 transition-colors ${isActive ? "border-brand" : "border-transparent"}`}
              >
                <span className="relative block aspect-[226/312] overflow-hidden rounded-xl max-sm:aspect-[4/3]">
                  <ImagePlaceholder image={finishing.image} sizes="(min-width: 640px) 226px, 100vw" />
                </span>
              </button>
              <h3 className="mt-[23px] flex items-baseline gap-4 text-[17px] font-bold leading-6">
                <span className="text-[13px] text-brand">{finishing.number}</span>
                {finishing.name}
              </h3>
              <p className="mt-1 text-sm leading-[22px] text-copy">{finishing.description}</p>
            </li>
          );
        })}
      </ul>

      <ButtonLink
        href={printingSection.finishingLink.href}
        hasArrow
        className="mt-[18px] max-sm:w-full"
      >
        {printingSection.finishingLink.label}
      </ButtonLink>
    </div>
  );
}
