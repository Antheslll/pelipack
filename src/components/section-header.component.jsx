import { Eyebrow } from "./eyebrow.component";
import { TitleLines } from "./title-lines.component";

/** Header section dua kolom: judul di kiri, paragraf di kanan. */
export function SectionHeader({
  content,
  tone = "light",
  columnsClassName = "xl:grid-cols-[680px_1fr]",
  titleClassName = "lg:text-[42px] lg:leading-[52px]",
  bodyClassName = "xl:-mt-1",
  children,
}) {
  const isDark = tone === "dark";

  return (
    <div className={`grid items-start gap-6 xl:gap-x-0 ${columnsClassName}`}>
      <div>
        <Eyebrow tone={tone}>{content.eyebrow}</Eyebrow>
        <h2
          className={`mt-[19px] text-3xl font-bold leading-tight sm:text-4xl ${titleClassName} ${isDark ? "text-white" : "text-ink"}`}
        >
          <TitleLines
            lines={content.title}
            accentClassName={isDark ? "text-brand-light" : "text-brand"}
          />
        </h2>
      </div>
      <div
        className={`max-w-[680px] space-y-3.5 text-base leading-[27px] xl:max-w-none ${bodyClassName} ${isDark ? "text-white/70" : "text-copy"}`}
      >
        {content.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {children}
      </div>
    </div>
  );
}
