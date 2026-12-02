import { ImagePlaceholder } from "@/components/image-placeholder.component";

import { sampleBadge } from "../_data/product-page.data";

const CAPTION_CLASSES = {
  light: "bg-white/95 text-ink",
  navy: "bg-navy/90 text-white",
};

/** Gambar galeri produk dengan keterangan di kiri bawah. */
export function CaptionedImage({
  item,
  captionTone = "light",
  tone = "light",
  hasSampleBadge = false,
  className = "",
}) {
  return (
    <figure className={`relative overflow-hidden rounded-2xl ${className}`}>
      <ImagePlaceholder
        image={item.image}
        tone={tone}
        sizes="(min-width: 1024px) 760px, 100vw"
        labelClassName="items-center justify-center pb-12"
      />
      {hasSampleBadge && (
        <span className="absolute right-[18px] top-[18px] flex h-[26px] items-center rounded-full bg-white/90 px-3 text-xs font-bold text-copy">
          {sampleBadge}
        </span>
      )}
      <figcaption
        className={`absolute bottom-5 left-4 flex min-h-7 items-center rounded-full px-[13px] py-1 text-[10px] md:text-xs font-bold ${CAPTION_CLASSES[captionTone]}`}
      >
        {item.caption}
      </figcaption>
    </figure>
  );
}
