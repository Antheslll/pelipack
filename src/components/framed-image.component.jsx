import { ImagePlaceholder } from "./image-placeholder.component";

/** Gambar dengan blok bayangan bergeser dan garis aksen di bawahnya. */
export function FramedImage({ image, offsetClassName = "bg-[#e9eef2]", children }) {
  return (
    <div className="relative mr-4 pb-6 sm:mr-6 lg:mr-0">
      <div
        aria-hidden="true"
        className={`absolute -right-4 bottom-0 left-6 top-6 rounded-[22px] sm:-right-6 ${offsetClassName}`}
      />
      <span aria-hidden="true" className="absolute -left-10 bottom-0 hidden h-0.5 w-[100px] bg-brand lg:block" />
      <div className="relative aspect-[480/400] overflow-hidden rounded-[18px] lg:aspect-auto lg:h-[var(--frame-height,400px)]">
        <ImagePlaceholder image={image} sizes="(min-width: 1024px) 480px, 100vw" isPriority />
        {children}
      </div>
    </div>
  );
}
