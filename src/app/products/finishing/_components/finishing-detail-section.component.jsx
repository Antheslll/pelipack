import { Eyebrow } from "@/components/eyebrow.component";
import { Icon } from "@/components/icon.component";
import { TitleLines } from "@/components/title-lines.component";

import { traitsLabel } from "../_data/finishing-page.data";
import { FinishingVisual } from "./finishing-visual.component";

const LIGHT_TONE = {
  title: "text-ink",
  accent: "text-brand",
  text: "text-copy",
  label: "text-muted",
  divider: "divide-line border-line",
  check: "bg-brand-tint text-brand",
  link: "text-brand",
};

const TONES = {
  white: { ...LIGHT_TONE, section: "bg-white" },
  surface: { ...LIGHT_TONE, section: "bg-surface" },
  dark: {
    section: "bg-linear-to-br from-navy to-[#0c2132] text-white",
    title: "text-white",
    accent: "text-brand-light",
    text: "text-white/70",
    label: "text-brand-light",
    divider: "divide-white/15 border-white/15",
    check: "bg-white/10 text-brand-light",
    link: "text-brand-light",
  },
};

/** Penjelasan satu finishing: teks di satu sisi, gambar di sisi lain. */
export function FinishingDetailSection({ content, tone = "white", isImageLeft = false }) {
  const styles = TONES[tone];

  return (
    <section id={content.id} className={`scroll-mt-4 py-16 lg:py-[130px] ${styles.section}`}>
      <div className="container-page grid items-start gap-10 lg:grid-cols-2 lg:gap-x-[72px]">
        <FinishingVisual
          visual={content.visual}
          insetSide={isImageLeft ? "right" : "left"}
          className={`aspect-square sm:aspect-[600/500] ${isImageLeft ? "" : "lg:order-last"}`}
        />

        <div className="lg:pt-1.5">
          <Eyebrow tone={tone === "dark" ? "dark" : "light"}>{content.eyebrow}</Eyebrow>
          <h2
            className={`mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-[32px] xl:text-[40px] xl:leading-[48px] ${styles.title}`}
          >
            <TitleLines lines={content.title} accentClassName={styles.accent} />
          </h2>
          <div className={`mt-4 space-y-3 text-base leading-[27px] ${styles.text}`}>
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <p className={`mt-8 text-[11px] font-bold uppercase ${styles.label}`}>{traitsLabel}</p>
          <ul className={`mt-3 divide-y border-y ${styles.divider}`}>
            {content.traits.map((trait) => (
              <li key={trait} className="flex min-h-[52px] items-center gap-3 py-2 text-[15px] font-bold">
                <span
                  aria-hidden="true"
                  className={`flex size-6 shrink-0 items-center justify-center rounded-full ${styles.check}`}
                >
                  <Icon name="check" className="size-3.5 [stroke-width:3]" />
                </span>
                {trait}
              </li>
            ))}
          </ul>

          <a
            href={content.link.href}
            className={`mt-8 inline-flex items-center gap-2.5 text-[15px] font-bold ${styles.link}`}
          >
            <span className="underline underline-offset-4">{content.link.label}</span>
            <Icon name="arrow-right" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
