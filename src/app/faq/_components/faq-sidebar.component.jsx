"use client";

import { useEffect, useState } from "react";

import { Eyebrow } from "@/components/eyebrow.component";
import { Icon } from "@/components/icon.component";
import { TitleLines } from "@/components/title-lines.component";

import { faqCategories, faqSidebar } from "../_data/faq-page.data";
import ContactCard from "./contact-card.component";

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

      <ul className="mt-9 space-y-2.5 hidden lg:block">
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


      <ContactCard portrait={false}/>
    
    </aside>
  );
}
