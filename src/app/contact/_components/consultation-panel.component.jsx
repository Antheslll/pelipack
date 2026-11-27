import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { TitleLines } from "@/components/title-lines.component";

import { consultationPanel } from "../_data/contact-page.data";

export function ConsultationPanel() {
  const { cta } = consultationPanel;

  return (
    <aside className="overflow-hidden rounded-[20px] bg-navy bg-[radial-gradient(ellipse_420px_340px_at_100%_0%,#175a86,transparent)] text-white">
      <div className="px-6 pt-[43px] sm:px-10">
        <div className="relative h-[30px] w-[116px]">
          <ImagePlaceholder
            image={consultationPanel.logo}
            tone="dark"
            sizes="116px"
            fit="contain"
            isLabelHidden
            placeholderClassName="rounded-md !p-0"
          />
        </div>
        <p className="mt-[43px] text-[11px] font-bold uppercase text-brand-light">
          {consultationPanel.eyebrow}
        </p>
        <h2 className="mt-2 text-[28px] font-bold leading-[1.25] sm:text-[34px] sm:leading-[42px]">
          <TitleLines lines={consultationPanel.title} accentClassName="text-brand-light" />
        </h2>
        <div className="mt-2.5 space-y-2.5 text-[15px] leading-[25px] text-white/75">
          {consultationPanel.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-[27px] min-h-[150px] rounded-2xl bg-white/6 pb-[18px] pl-[18px] pr-[18px] pt-4">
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
          className="mt-[26px] flex min-h-14 items-center gap-3.5 rounded-[10px] bg-[#1faa55] px-6 py-2 text-base font-bold transition-colors hover:bg-[#178a44]"
        >
          <Icon name="whatsapp" className="size-[22px]" />
          <span className="flex-1">{cta.label}</span>
          <Icon name="arrow-right" className="size-[18px]" />
        </a>
        <a href={consultationPanel.phoneHref} className="mt-[18px] block text-base font-bold">
          {consultationPanel.phoneLabel}
        </a>
        <p className="mt-1 text-[13px] leading-[22px] text-white/60">{consultationPanel.note}</p>
      </div>

      <div className="relative mt-8 h-[330px]">
        <ImagePlaceholder
          image={consultationPanel.image}
          tone="dark"
          sizes="450px"
          placeholderClassName="!bg-linear-to-b !from-transparent !to-[#04101f]"
        />
      </div>
    </aside>
  );
}
