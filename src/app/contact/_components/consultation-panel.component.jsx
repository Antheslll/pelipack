import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { TitleLines } from "@/components/title-lines.component";

import { consultationPanel } from "../_data/contact-page.data";
import { MotionCard } from "@/components/motion-card.component";

// Gradasi berakhir pada warna gelap yang sama dengan latar gambar, agar keduanya menyatu.
const PANEL_CLASSES =
  "bg-[#010713] bg-[radial-gradient(ellipse_420px_340px_at_100%_0%,#175a86,transparent),linear-gradient(to_bottom,#12334a_0%,#0b2541_34%,#031025_58%,#02091b_76%,#010713_100%)]";

export function ConsultationPanel() {
  const { cta } = consultationPanel;

  return (
    <MotionCard as="aside" isHoverable={false} className={`overflow-hidden rounded-[20px] text-white ${PANEL_CLASSES}`}>
      {/* Tablet: dua kolom. Kotak pesan di kanan, semua elemen lain berurutan di kiri. */}
      <div className="px-6 pt-[43px] sm:px-10 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-8">
        <div className="relative h-[30px] w-[116px] md:max-lg:col-start-1">
          <ImagePlaceholder
            image={consultationPanel.logo}
            tone="dark"
            sizes="116px"
            fit="contain"
            isLabelHidden
            placeholderClassName="rounded-md !p-0"
          />
        </div>
        <p className="mt-[43px] text-[11px] font-bold uppercase text-brand-light md:max-lg:col-start-1">
          {consultationPanel.eyebrow}
        </p>
        <h2 className="mt-2 text-[28px] font-bold leading-[1.25] sm:text-[34px] sm:leading-[42px] md:max-lg:col-start-1">
          <TitleLines lines={consultationPanel.title} accentClassName="text-brand-light" />
        </h2>
        <div className="mt-2.5 space-y-2.5 text-[15px] leading-[25px] text-white/75 md:max-lg:col-start-1">
          {consultationPanel.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-[27px] min-h-[150px] rounded-2xl bg-white/6 pb-[18px] pl-[18px] pr-[18px] pt-4 md:max-lg:col-start-2 md:max-lg:row-span-7 md:max-lg:row-start-1 md:max-lg:mt-0 md:max-lg:self-center">
          <p className="text-[11px] font-bold uppercase text-white/55">
            {consultationPanel.messageLabel}
          </p>
          <blockquote className="ml-[22px] mt-2.5 rounded-2xl rounded-tl-sm bg-[#dcf5e3] px-4 py-3 text-sm leading-[21px] text-ink">
            &ldquo;{consultationPanel.openingMessage}&rdquo;
          </blockquote>
        </div>

        <a
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-[26px] flex min-h-14 md:max-lg:col-start-1 items-center gap-3.5 rounded-[10px] bg-[#1faa55] px-6 py-2 text-base font-bold transition-colors hover:bg-[#178a44]"
        >
          <Icon name="whatsapp" className="size-[22px]" />
          <span className="flex-1">{cta.label}</span>
          <Icon name="arrow-right" className="size-[18px]" />
        </a>
        <a href={consultationPanel.phoneHref} className="mt-[18px] block text-base font-bold md:max-lg:col-start-1">
          {consultationPanel.phoneLabel}
        </a>
        <p className="mt-1 text-[13px] leading-[22px] text-white/60 md:max-lg:col-start-1">{consultationPanel.note}</p>
      </div>

      {/* Area kosong di atas gambar dipotong agar fokus ke kemasan; tepinya dibuat transparan. */}
      <div className="relative mt-2 aspect-[20/17] overflow-hidden mask-t-from-78% mask-x-from-88%">
        <div className="absolute inset-0 origin-bottom scale-110 [&>img]:object-bottom">
          <ImagePlaceholder
            image={consultationPanel.image}
            tone="dark"
            sizes="(min-width: 1024px) 500px, 100vw"
            placeholderClassName="!bg-none"
          />
        </div>
      </div>
    </MotionCard>
  );
}
