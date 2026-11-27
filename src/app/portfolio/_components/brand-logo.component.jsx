import { ImagePlaceholder } from "@/components/image-placeholder.component";

import { brandSection } from "../_data/portfolio-page.data";

/** Slot logo brand: kotak putus-putus selama `logo.src` kosong. */
export function BrandLogo({ logo, className = "h-[62px] w-[151px]" }) {
  return (
    <span className={`relative block max-w-full ${className}`}>
      {logo.src ? (
        <ImagePlaceholder image={logo} sizes="151px" fit="contain" />
      ) : (
        <span className="flex size-full items-center justify-center rounded-[10px] border border-dashed border-[#c3cbd2] text-center text-xs font-bold uppercase text-muted">
          {brandSection.logoPlaceholder}
        </span>
      )}
    </span>
  );
}
