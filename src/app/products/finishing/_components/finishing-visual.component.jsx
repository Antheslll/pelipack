import { ImagePlaceholder } from "@/components/image-placeholder.component";

import { sampleBadge } from "../_data/finishing-page.data";

const BADGE_CLASSES = "rounded-full bg-white px-3 py-1 text-xs font-bold leading-4 text-ink";

/**
 * Gambar besar dengan keterangan, penanda contoh, dan gambar sisipan di pojok bawah.
 * `insetSide`: "left" atau "right".
 */
export function FinishingVisual({ visual, insetSide = "right", className = "" }) {
  return (
    <figure className={`relative overflow-hidden rounded-[20px] ${className}`}>
      <ImagePlaceholder
        image={visual.image}
        tone="dark"
        sizes="(min-width: 1024px) 600px, 100vw"
        labelClassName="items-center justify-center pb-24"
      />
      <figcaption className="absolute left-5 right-5 top-5 flex flex-wrap items-start justify-between gap-2">
        <span className={BADGE_CLASSES}>{visual.label}</span>
        <span className={BADGE_CLASSES}>{sampleBadge}</span>
      </figcaption>
      <div
        className={`absolute bottom-0 w-[44%] max-w-[222px] rounded-2xl bg-white p-1.5 ${insetSide === "left" ? "left-[18px]" : "right-[18px]"}`}
      >
        <div className="relative aspect-[210/158] overflow-hidden rounded-[10px]">
          <ImagePlaceholder image={visual.insetImage} sizes="222px" isLabelHidden />
        </div>
        <p className="px-0.5 pb-1.5 pt-3 text-[11px] font-bold leading-4 text-ink sm:text-xs">
          {visual.insetCaption}
        </p>
      </div>
    </figure>
  );
}
