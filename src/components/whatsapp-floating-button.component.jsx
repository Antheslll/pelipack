import { floatingWhatsapp } from "@/data/site.data";

import { Icon } from "./icon.component";

/** Tombol WhatsApp mengambang. Label muncul saat hover atau fokus keyboard. */
export function WhatsappFloatingButton() {
  return (
    <a
      href={floatingWhatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={floatingWhatsapp.label}
      className="group pointer-events-none fixed bottom-3 right-4 z-40 flex flex-col items-end gap-2 outline-none sm:right-6"
    >
      <span className="pointer-events-auto flex size-14 items-center justify-center rounded-full bg-brand text-white shadow-float transition-colors group-hover:bg-brand-strong group-focus-visible:ring-4 group-focus-visible:ring-brand/40 sm:size-[72px]">
        <Icon name="whatsapp" className="size-7 sm:size-9" />
      </span>
      <span
        aria-hidden="true"
        className="translate-y-1 whitespace-nowrap rounded-full bg-white px-3.5 py-2 text-[13px] font-bold text-ink opacity-0 shadow-float transition group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      >
        {floatingWhatsapp.label}
      </span>
    </a>
  );
}
