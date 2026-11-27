"use client";

import { useEffect, useState } from "react";

import { Eyebrow } from "@/components/eyebrow.component";
import { Icon } from "@/components/icon.component";
import { TitleLines } from "@/components/title-lines.component";

import { faqCategories, faqSidebar } from "../_data/faq-page.data";

export function FaqSidebar() {
  const [activeId, setActiveId] = useState(faqCategories[0].id);
  const { contactCard } = faqSidebar;

  // Sorot kategori yang sedang berada di area baca.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) setActiveId(visibleEntry.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );

    faqCategories.forEach((category) => observer.observe(document.getElementById(category.id)));

    return () => observer.disconnect();
  }, []);

  return (
    <aside className="lg:sticky lg:top-6">
      <Eyebrow>{faqSidebar.eyebrow}</Eyebrow>
      <h2 className="mt-[22px] text-3xl font-bold leading-tight sm:text-4xl lg:text-[32px] xl:w-[360px] xl:text-[42px] xl:leading-[52px]">
        <TitleLines lines={faqSidebar.title} />
      </h2>
      <p className="mt-6 max-w-[560px] text-[15px] leading-[26px] text-copy lg:max-w-[300px]">
        {faqSidebar.description}
      </p>

      <ul className="mt-9 space-y-2.5">
        {faqCategories.map((category) => {
          const isActive = category.id === activeId;

          return (
            <li key={category.id}>
              <a
                href={`#${category.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`relative flex min-h-[54px] items-center gap-3.5 rounded-xl px-[22px] text-[15px] font-bold ${isActive ? "bg-brand-tint before:absolute before:bottom-3 before:left-0 before:top-3 before:w-[3px] before:bg-brand" : "text-copy hover:text-brand"}`}
              >
                <span className={`w-4 text-[13px] ${isActive ? "text-brand" : "text-muted"}`}>
                  {category.number}
                </span>
                {category.name}
              </a>
            </li>
          );
        })}
      </ul>

      <div className="mt-9 min-h-[190px] rounded-[18px] bg-navy bg-linear-to-bl from-[#175a86] to-navy to-65% px-[26px] py-7 text-white">
        <p className="text-[17px] font-bold leading-[23px]">
          {contactCard.titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <p className="mt-2 text-[13px] text-white/70">{contactCard.description}</p>
        <a
          href={contactCard.phoneHref}
          className="mt-[22px] inline-flex items-center gap-2.5 text-[15px] font-bold"
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-brand">
            <Icon name="phone" className="size-4" />
          </span>
          {contactCard.phoneLabel}
        </a>
      </div>
    </aside>
  );
}
