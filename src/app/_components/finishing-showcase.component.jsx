"use client";

import { useState } from "react";

import { defaultFinishingId, finishings, finishingSection } from "../_data/finishing.data";
import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";

export function FinishingShowcase() {
  const [activeId, setActiveId] = useState(defaultFinishingId);

  const activeFinishing = finishings.find((finishing) => finishing.id === activeId);
  const otherFinishings = finishings.filter((finishing) => finishing.id !== activeId);

  return (
    <div className="mt-12 grid items-start gap-10 lg:mt-[70px] lg:grid-cols-[440fr_720fr]">
      <ul>
        {finishings.map((finishing) => {
          const isActive = finishing.id === activeId;
          const panelId = `finishing-panel-${finishing.id}`;

          return (
            <li
              key={finishing.id}
              className={
                isActive
                  ? "relative my-1 rounded-2xl bg-navy-soft before:absolute before:bottom-[22px] before:left-0 before:top-[22px] before:w-[3px] before:rounded-full before:bg-brand-light"
                  : "border-b border-white/10"
              }
            >
              <h3>
                <button
                  type="button"
                  onClick={() => setActiveId(finishing.id)}
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  className="flex h-[79px] w-full items-center gap-4 pl-7 pr-[19px] text-left text-white"
                >
                  <span
                    className={`w-[26px] text-[13px] font-bold ${isActive ? "text-brand-light" : "text-white/50"}`}
                  >
                    {finishing.number}
                  </span>
                  <span className="flex-1 text-lg font-bold sm:text-[19px]">{finishing.name}</span>
                  <span
                    className={`flex size-[33px] shrink-0 items-center justify-center rounded-full border ${isActive ? "border-brand bg-brand" : "border-white/25"}`}
                  >
                    <Icon name={isActive ? "minus" : "plus"} className="size-4" />
                  </span>
                </button>
              </h3>
              <div id={panelId} hidden={!isActive} className="-mt-4 pb-3.5 pl-[70px] pr-6">
                <p className="max-w-[300px] text-sm leading-[23px] text-white/70">
                  {finishing.description}
                </p>
                <a
                  href={finishingSection.detailLink.href}
                  className="mt-3.5 inline-flex items-center gap-2.5 text-sm font-bold text-brand-light"
                >
                  {finishingSection.detailLink.label}
                  <Icon name="arrow-right" className="size-4" />
                </a>
              </div>
            </li>
          );
        })}
      </ul>

      <div>
        <div id="to-finishing-appear" className="relative aspect-[720/420] overflow-hidden rounded-2xl">
          <ImagePlaceholder
            image={activeFinishing.image}
            tone="dark"
            sizes="(min-width: 1024px) 720px, 100vw"
          />
          <p className="absolute bottom-[22px] left-6 flex h-[34px] items-center rounded-full bg-white/95 px-4 text-[13px] font-bold">
            {activeFinishing.number} · {activeFinishing.name}
          </p>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {otherFinishings.map((finishing) => (
            <li key={finishing.id}>
              <button
                type="button"
                onClick={() => setActiveId(finishing.id)}
                className="group block w-full text-left"
              >
                <span className="relative block aspect-[165/118] overflow-hidden rounded-xl ring-brand-light group-hover:ring-2">
                  <ImagePlaceholder
                    image={finishing.image}
                    tone="dark"
                    sizes="165px"
                    isLabelHidden
                  />
                </span>
                <span className="mt-[13px] block text-[13px] font-bold leading-5 text-white/80">
                  {finishing.name}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
