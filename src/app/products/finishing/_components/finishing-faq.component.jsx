"use client";

import { useState } from "react";

import { Eyebrow } from "@/components/eyebrow.component";
import { Icon } from "@/components/icon.component";
import { TitleLines } from "@/components/title-lines.component";

import { finishingFaq } from "../_data/finishing-page.data";

export function FinishingFaq() {
  const [openNumbers, setOpenNumbers] = useState(finishingFaq.defaultOpen);
  const { contactCard } = finishingFaq;

  const handleToggle = (number) => {
    setOpenNumbers((current) =>
      current.includes(number) ? current.filter((item) => item !== number) : [...current, number],
    );
  };

  return (
    <section className="py-16 lg:pb-[130px] lg:pt-[118px]">
      <div className="container-page grid items-start gap-10 lg:grid-cols-[400px_1fr] lg:gap-x-16">
        <div>
          <Eyebrow>{finishingFaq.eyebrow}</Eyebrow>
          <h2 className="mt-[19px] text-3xl font-bold leading-tight sm:text-4xl lg:text-[44px] lg:leading-[52px]">
            <TitleLines lines={finishingFaq.title} />
          </h2>
          <p className="mt-4 max-w-[380px] text-base leading-[27px] text-copy">
            {finishingFaq.description}
          </p>
          <div className="mt-9 rounded-2xl bg-linear-to-br from-navy to-[#0c2132] px-7 py-6 text-white">
            <p className="text-lg font-bold">{contactCard.title}</p>
            <p className="mt-1 text-sm text-white/70">{contactCard.description}</p>
            <a href={contactCard.phoneHref} className="mt-3.5 flex items-center gap-3 text-base font-bold">
              <span className="flex size-10 items-center justify-center rounded-full bg-brand">
                <Icon name="phone" className="size-4" />
              </span>
              {contactCard.phoneLabel}
            </a>
          </div>
        </div>

        <ul>
          {finishingFaq.questions.map((item) => {
            const isOpen = openNumbers.includes(item.number);
            const panelId = `finishing-faq-${item.number}`;

            return (
              <li
                key={item.number}
                className={`px-4 sm:pl-8 sm:pr-4 ${isOpen ? "rounded-2xl bg-[#f0f7fb]" : "border-b border-line"}`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => handleToggle(item.number)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex min-h-[72px] w-full items-center gap-3 py-3 text-left sm:gap-4"
                  >
                    <span className={`w-4 shrink-0 text-[13px] sm:w-8 font-bold ${isOpen ? "text-brand" : "text-muted"}`}>
                      {item.number}
                    </span>
                    <span className={`flex-1 text-base font-bold ${isOpen ? "text-brand" : ""}`}>
                      {item.question}
                    </span>
                    <span
                      className={`flex size-[30px] shrink-0 items-center justify-center rounded-full border ${isOpen ? "border-brand bg-brand text-white" : "border-border text-brand"}`}
                    >
                      <Icon name={isOpen ? "minus" : "plus"} className="size-3.5" />
                    </span>
                  </button>
                </h3>
                <div id={panelId} hidden={!isOpen} className="pb-7 pl-8 sm:pl-12 sm:pr-16">
                  <p className="text-[15px] leading-[25px] text-copy">{item.answer}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
