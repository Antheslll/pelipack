import { logo } from "@/data/site.data";

import { ButtonLink } from "./button-link.component";
import { Eyebrow } from "./eyebrow.component";
import { Icon } from "./icon.component";
import { ImagePlaceholder } from "./image-placeholder.component";
import { TitleLines } from "./title-lines.component";

// Gambar di kiri: latar di area pertemuan disamakan dengan warna tepi gambar.
const NAVY_IMAGE_LEFT_CLASSES =
  "bg-[#0a2744] lg:bg-linear-to-r lg:from-[#0a2744] lg:from-45% lg:via-[#052346] lg:via-65% lg:to-[#04418a]";

// Hanya untuk gambar di kiri: tepinya dibuat memudar agar menyatu dengan latar.
const IMAGE_FADE_CLASSES = {
  left: "mask-t-from-85% lg:mask-t-from-100% lg:mask-r-from-60% min-[1441px]:mask-l-from-85%",
};

// Gambar di kanan dengan `backdrop`: persegi utuh (tidak dipotong), menempel di bawah, dan
// tepinya memudar di atas warna yang sama sehingga tidak ada garis sambungan.
const BLENDED_IMAGE_CLASSES =
  "aspect-square mask-t-from-85% lg:bottom-0 lg:mask-l-from-88% min-[1441px]:mask-r-from-90%";

// `isImageExtended`: gambar 1420x1024 (persegi asli ditambah ruang di kanan). Posisi dan tinggi
// objek sama dengan versi persegi; di HP tablet hanya bagian persegi kirinya yang tampil.
const EXTENDED_IMAGE_CLASSES =
  "aspect-square max-lg:[&_img]:object-left mask-t-from-85% lg:aspect-[1420/1024] lg:bottom-0 lg:mask-l-from-90% min-[1441px]:mask-r-from-90%";
const IMAGE_WIDTH_CLASSES = "lg:w-[40%] lg:max-w-[576px]";
const EXTENDED_WIDTH_CLASSES = "lg:w-[55.47%] lg:max-w-[799px]";

// Sama dengan ukuran gambar di desktop: lebar 40% layar, maksimal 576px.
const IMAGE_SIZE = "min(40vw, 576px)";
// Gradasi kanan menggantikan gradasi kiri secara bertahap di sekitar tengah gambar.
const IMAGE_CENTER = "calc(min(60%, 50% + 144px) + min(20%, 288px))";

const getBackdropStyle = ({ left, right }) => {
  // Titik warna disejajarkan dengan tinggi gambar yang menempel di bawah section.
  const toGradient = (colors) => {
    const stops = colors.map(
      (color, index) =>
        `${color} calc(100% - ${IMAGE_SIZE} * ${(colors.length - 1 - index) / (colors.length - 1)})`,
    );

    return `linear-gradient(to bottom, ${stops.join(", ")})`;
  };

  const rightMask = `linear-gradient(to right, transparent calc(${IMAGE_CENTER} - 150px), black calc(${IMAGE_CENTER} + 150px))`;

  return {
    section: {
      // Di mobile gambar berada di bawah teks: latar polos sewarna tepi atas gambar.
      "--cta-top": left[0],
      "--cta-backdrop": toGradient(left),
    },
    rightLayer: { backgroundImage: toGradient(right), maskImage: rightMask },
  };
};

// Gambar latar melebar (3:2, sisi kiri kosong): setinggi section, di belakang teks.
// Di 1440px lebarnya 881px; di layar lebih lebar ukurannya tetap dan mengikuti tengah halaman.
const WIDE_SECTION_CLASSES =
  "bg-[#000d20] lg:bg-[linear-gradient(to_right,#12334a_calc(50%-300px),#05223f_calc(50%-80px),#000c22_calc(50%+160px))]";
const WIDE_IMAGE_CLASSES =
  "aspect-square mask-t-from-75% [&>img]:object-right lg:absolute lg:inset-y-0 lg:aspect-auto lg:left-[max(38.8%,calc(50%-161px))] lg:w-[61.2%] lg:max-w-[881px] lg:mask-t-from-100% lg:mask-l-from-55% min-[1441px]:mask-r-from-90%";
// Warna tepi kanan gambar (atas ke bawah), diteruskan ke sisa layar yang lebih lebar dari 1440px.
const WIDE_RIGHT_LAYER_STYLE = {
  backgroundImage:
    "linear-gradient(to bottom, #00499d, #004193, #003a87, #003174, #003178, #002965, #002f74, #00489e, #0049a4, #003b8b, #0049a0)",
  maskImage: "linear-gradient(to right, transparent calc(50% + 450px), black calc(50% + 720px))",
};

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
 * content: { image, eyebrow?, title, paragraphs, actions: [{label, href, variant, hasArrow, icon}],
 *            footnote?, contacts?: [{icon, label, href}],
 *            backdrop?: { left: string[], right: string[] } (hanya gambar di kanan),
 *            isImageExtended?: boolean (hanya bersama backdrop) }
 */
export function ClosingCta({
  content,
  theme = "navy",
  isImageLeft = false,
  isImageWide = false,
  className = "lg:min-h-[640px]",
}) {
  const styles = THEME_CLASSES[theme];
  const backdrop = !isImageLeft && content.backdrop ? getBackdropStyle(content.backdrop) : null;
  const isExtended = Boolean(backdrop && content.isImageExtended);
  const widthClasses = isExtended ? EXTENDED_WIDTH_CLASSES : IMAGE_WIDTH_CLASSES;
  const blendedClasses = isExtended ? EXTENDED_IMAGE_CLASSES : BLENDED_IMAGE_CLASSES;
  let sectionClasses = styles.section;
  if (backdrop) sectionClasses = "bg-(--cta-top) lg:[background:var(--cta-backdrop)]";
  else if (isImageLeft && theme === "navy") sectionClasses = NAVY_IMAGE_LEFT_CLASSES;
  else if (isImageWide) sectionClasses = WIDE_SECTION_CLASSES;

  let imageClasses = `relative lg:absolute ${isImageLeft ? `lg:inset-y-0 lg:aspect-auto aspect-square max-lg:order-last lg:left-[max(0px,calc(50%-720px))] lg:w-[46%] lg:max-w-[662px] ${IMAGE_FADE_CLASSES.left}` : `z-20 lg:pointer-events-none lg:left-[min(60%,calc(50%+144px))] ${widthClasses} ${backdrop ? blendedClasses : "aspect-[16/10] lg:inset-y-0 lg:aspect-auto"}`}`;
  if (isImageWide) imageClasses = `relative ${WIDE_IMAGE_CLASSES}`;

  return (
    <section
      className={`relative overflow-hidden ${sectionClasses}`}
      style={backdrop?.section}
    >
      {isImageWide && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden min-[1441px]:block"
          style={WIDE_RIGHT_LAYER_STYLE}
        />
      )}
      {backdrop && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={backdrop.rightLayer}
        />
      )}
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
          {content.eyebrow && (
            <div className="mt-10">
              <Eyebrow tone="dark">{content.eyebrow}</Eyebrow>
            </div>
          )}
          <h2
            className={`${content.eyebrow ? "mt-5" : "mt-9"} text-3xl font-bold leading-tight text-white sm:text-4xl xl:text-[44px] xl:leading-[56px] ${isImageLeft ? "" : "lg:max-w-[58%] xl:max-w-[700px]"}`}
          >
            <TitleLines lines={content.title} accentClassName={styles.accent} />
          </h2>
          <div
            className={`mt-6 max-w-[580px] space-y-3.5 text-base leading-7 ${isImageWide ? "lg:max-xl:max-w-[500px]" : ""} ${styles.text}`}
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
          
        </div>
      </div>

      <div className={imageClasses}>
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
