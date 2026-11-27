import Image from "next/image";

import { Icon } from "./icon.component";

const TONE_CLASSES = {
  light: "bg-linear-to-br from-[#e6ecf1] to-[#cdd8e0] text-[#667786]",
  dark: "bg-linear-to-br from-[#1b4561] to-[#0d2a40] text-white/55",
};

/**
 * Slot gambar. Selama `src` kosong, yang tampil adalah placeholder.
 * Isi `src` di file `_data/` (mis. "/images/hero.webp") untuk menampilkan gambar.
 * Parent wajib `relative` (atau `absolute`) dan punya ukuran.
 */
export function ImagePlaceholder({
  image,
  tone = "light",
  sizes = "100vw",
  isPriority = false,
  isLabelHidden = false,
  fit = "cover",
  placeholderClassName = "",
  labelClassName = "items-center justify-center",
}) {
  if (image.src) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        preload={isPriority}
        className={fit === "contain" ? "object-contain" : "object-cover"}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={image.alt}
      className={`absolute inset-0 flex p-4 ${TONE_CLASSES[tone]} ${labelClassName} ${placeholderClassName}`}
    >
      {!isLabelHidden && (
        <span aria-hidden="true" className="flex flex-col items-center gap-1.5 text-center">
          <Icon name="image" className="size-6" />
          <span className="text-xs font-semibold">{image.alt}</span>
        </span>
      )}
    </div>
  );
}
