import { logo } from "@/data/site.data";

import { ButtonLink } from "./button-link.component";
import { Icon } from "./icon.component";
import { ImagePlaceholder } from "./image-placeholder.component";
import { TitleLines } from "./title-lines.component";

const THEME_CLASSES = {
  navy: {
    section: "bg-linear-to-r from-navy from-35% via-[#041f3f] via-65% to-[#04418a]",
    accent: "text-brand-light",
    text: "text-white/70",
  },
  blue: {
    section: "bg-linear-to-r from-[#0063ad] from-40% to-[#0f86cb]",
    accent: "text-white",
    text: "text-white/80",
  },
};

/**
 * Section ajakan di akhir halaman.
 * content: { image, title, paragraphs, actions: [{label, href, variant, hasArrow, icon}],
 *            footnote?, contacts?: [{icon, label, href}] }
 */
export function ClosingCta({
  content,
  theme = "navy",
  isImageLeft = false,
  className = "lg:min-h-[640px]",
}) {
  const styles = THEME_CLASSES[theme];

  return (
    <section className={`relative overflow-hidden ${styles.section}`}>
      <div className={`container-page relative z-10 flex flex-col justify-center py-16 ${className}`}>
        <div className={isImageLeft ? "lg:ml-auto lg:w-1/2 xl:w-[580px]" : ""}>
          <div className="relative h-8 w-[141px]">
            <ImagePlaceholder
              image={logo.footer}
              tone="dark"
              sizes="141px"
              fit="contain"
              isLabelHidden
              placeholderClassName="rounded-md !p-0"
            />
          </div>
          <h2
            className={`mt-9 text-3xl font-bold leading-tight text-white sm:text-4xl xl:text-[44px] xl:leading-[56px] ${isImageLeft ? "" : "lg:max-w-[58%] xl:max-w-[700px]"}`}
          >
            <TitleLines lines={content.title} accentClassName={styles.accent} />
          </h2>
          <div
            className={`mt-6 max-w-[580px] space-y-3.5 text-base leading-7 ${styles.text}`}
          >
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-[34px] flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
            {content.actions.map(({ label, icon, ...action }) => (
              <ButtonLink
                key={label}
                {...action}
                icon={icon ? <Icon name={icon} className="size-[18px]" /> : null}
                className="min-h-[54px]"
              >
                {label}
              </ButtonLink>
            ))}
          </div>
          {content.footnote && (
            <p className="mt-6 text-[13px] font-bold leading-5 text-white/60">{content.footnote}</p>
          )}
          {content.contacts && (
            <ul
              className={`flex flex-col gap-3 text-[15px] font-bold text-white sm:flex-row sm:gap-16 ${isImageLeft ? "mt-8 border-t border-white/15 pt-5" : "mt-6"}`}
            >
              {content.contacts.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="flex items-center gap-3">
                    <Icon
                      name={item.icon}
                      className={`size-4 ${theme === "blue" ? "text-white" : "text-brand-light"}`}
                    />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div
        className={`relative aspect-[16/10] lg:absolute lg:inset-y-0 lg:aspect-auto ${isImageLeft ? "max-lg:order-last lg:left-0 lg:w-[46%]" : "lg:right-0 lg:w-[40%]"}`}
      >
        <ImagePlaceholder
          image={content.image}
          tone="dark"
          sizes="(min-width: 1024px) 46vw, 100vw"
          placeholderClassName="!bg-none"
        />
      </div>
    </section>
  );
}
