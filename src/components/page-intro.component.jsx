import Link from "next/link";

import { Eyebrow } from "./eyebrow.component";
import { TitleLines } from "./title-lines.component";

/** Blok pembuka halaman dalam: breadcrumb, eyebrow, h1, deskripsi, lalu konten tambahan. */
export function PageIntro({
  content,
  titleClassName = "xl:text-[52px] xl:leading-[62px]",
  descriptionClassName = "mt-3.5 max-w-[590px] text-[17px] leading-[29px]",
  eyebrowClassName = "mt-8 lg:mt-[54px]",
  children,
}) {
  return (
    <div>
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-3 text-sm font-bold">
          <li>
            <Link href="/" className="text-muted hover:text-brand">
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="font-normal text-muted">
            /
          </li>
          {content.parent && (
            <>
              <li>
                <Link href={content.parent.href} className="text-muted hover:text-brand">
                  {content.parent.label}
                </Link>
              </li>
              <li aria-hidden="true" className="font-normal text-muted">
                /
              </li>
            </>
          )}
          <li aria-current="page" className="text-brand">
            {content.breadcrumb}
          </li>
        </ol>
      </nav>
      <div className={eyebrowClassName}>
        <Eyebrow>{content.eyebrow}</Eyebrow>
      </div>
      <h1
        className={`mt-[23px] text-[34px] font-bold leading-[1.2] sm:text-[42px] ${titleClassName}`}
      >
        <TitleLines lines={content.title} />
      </h1>
      <p className={`text-copy ${descriptionClassName}`}>{content.description}</p>
      {children}
    </div>
  );
}
