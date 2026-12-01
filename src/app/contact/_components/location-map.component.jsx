import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";

import { locationMap } from "../_data/contact-page.data";

/** Ilustrasi jalan sesuai desain; dipakai selama `embedUrl` kosong. */
function MapIllustration() {
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        <rect width="1200" height="300" fill="#e5eaf0" />
        <g fill="#dae6de">
          <rect x="560" y="30" width="150" height="50" rx="8" />
          <rect x="600" y="140" width="110" height="40" rx="8" />
          <rect x="900" y="170" width="200" height="70" rx="8" />
        </g>
        <g stroke="#ffffff" fill="none" strokeLinecap="round">
          <path d="M0 210 1200 120" strokeWidth="22" />
          <path d="M300 0 520 300M820 0 760 300" strokeWidth="14" />
          <path d="M0 60 700 95M560 230 1200 282M950 40 1200 260M120 300 260 140" strokeWidth="8" />
        </g>
      </svg>
      <span aria-hidden="true" className="absolute left-[54%] top-[100px] -translate-x-1/2 max-lg:top-auto max-lg:bottom-8 max-sm:left-1/3">
        <span className="absolute -bottom-2 left-1/2 size-[52px] -translate-x-1/2 rounded-full bg-brand/20" />
        <svg viewBox="0 0 24 32" className="relative h-[46px] w-[34px] fill-brand">
          <path d="M12 0C5.400 0 0 5.200 0 11.600 0 20 12 32 12 32s12-12 12-20.400C24 5.200 18.600 0 12 0Z" />
          <circle cx="12" cy="11.500" r="4.500" fill="#ffffff" />
        </svg>
      </span>
      {/* Hiasan sesuai desain; peta embed asli membawa kontrol zoom sendiri. */}
      <span
        aria-hidden="true"
        className="absolute right-6 top-6 hidden w-9 flex-col items-center rounded-[10px] bg-white py-1 sm:flex"
      >
        <Icon name="plus" className="my-1.5 size-4 [stroke-width:2.5]" />
        <span className="h-px w-5 bg-line" />
        <Icon name="minus" className="my-1.5 size-4 [stroke-width:2.5]" />
      </span>
      <p className="absolute bottom-3 right-5 text-xs font-bold text-muted">
        {locationMap.placeholderLabel}
      </p>
    </>
  );
}

export function LocationMap() {
  return (
    <div className="relative mt-6 h-[420px] overflow-hidden rounded-[18px] bg-[#e5eaf0] sm:h-[300px]">
      {locationMap.embedUrl ? (
        <iframe
          src={locationMap.embedUrl}
          title={locationMap.embedTitle}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <MapIllustration />
      )}

      <div className="absolute left-1.5 right-1.5 top-1.5 min-h-[150px] rounded-[14px] bg-white px-6 py-5 shadow-float sm:left-1.5 sm:right-auto sm:top-1.5 sm:w-[360px]">
        <div className="relative h-[30px] w-[100px]">
          <ImagePlaceholder
            image={locationMap.logo}
            sizes="100px"
            fit="contain"
            isLabelHidden
            placeholderClassName="rounded-md !p-0"
          />
        </div>
        <address className="mt-2.5 text-sm not-italic leading-[21px] text-copy">
          {locationMap.addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
        <a
          href={locationMap.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 inline-flex items-center gap-2 text-sm font-bold text-brand"
        >
          {locationMap.link.label}
          <Icon name="arrow-up-right" className="size-4" />
        </a>
      </div>
    </div>
  );
}
