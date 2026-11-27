import Link from "next/link";

import { about } from "../_data/about.data";
import { Eyebrow } from "@/components/eyebrow.component";
import { Icon } from "@/components/icon.component";
import { ImagePlaceholder } from "@/components/image-placeholder.component";
import { TitleLines } from "@/components/title-lines.component";

export function AboutSection() {
  return (
    <section id="tentang" className="py-16 lg:py-[120px]">
      <div className="container-page grid items-start gap-10 lg:grid-cols-[520fr_580fr] lg:gap-x-12 xl:gap-x-[100px]">
        <div className="relative aspect-[520/640] w-full max-w-[520px] overflow-hidden rounded-[20px] max-lg:mx-auto">
          <ImagePlaceholder image={about.image} sizes="(min-width: 1024px) 520px, 100vw" />
          <p className="absolute left-[22px] top-[22px] flex h-8 items-center gap-3.5 rounded-lg bg-[#15191d]/85 pl-3.5 pr-[52px] text-[11px] font-bold uppercase text-white">
            <span className="text-brand-light">{about.imageBadge.number}</span>
            {about.imageBadge.label}
          </p>
          <div className="absolute bottom-[30px] right-[30px] flex w-[290px] max-w-[calc(100%-3rem)] items-center gap-3.5 rounded-2xl bg-white p-5 shadow-float">
            <span className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand">
              <Icon name="chat" />
            </span>
            <p>
              <span className="block text-base font-bold">{about.imageCard.title}</span>
              <span className="block text-sm text-copy">{about.imageCard.caption}</span>
            </p>
          </div>
        </div>

        <div className="lg:pt-2.5 xl:-mb-3">
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <h2 className="mt-[22px] text-3xl font-bold leading-tight sm:text-4xl xl:text-[42px] xl:leading-[52px]">
            <TitleLines lines={about.title} />
          </h2>
          <div className="mt-1.5 space-y-3.5 text-base leading-[27px] text-copy max-xl:mt-4 xl:pr-1.5">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-6 grid gap-y-5 border-t border-line pt-[25px] sm:grid-cols-2">
            {about.highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2.5 text-[15px] font-bold">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand">
                  <Icon name="check" className="size-3.5 [stroke-width:3]" />
                </span>
                {highlight}
              </li>
            ))}
          </ul>
          <div className="mt-12 flex items-start gap-3 text-brand">
            <Link href={about.link.href} className="border-b-2 border-brand pb-1.5 text-[15px] font-bold">
              {about.link.label}
            </Link>
            <Icon name="arrow-right" className="size-[18px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
