"use client";

import { useState } from "react";

import { Icon } from "@/components/icon.component";

import { defaultOpenQuestions, faqCategories, faqCategoryLabels } from "../_data/faq-page.data";
import { FaqAnswer } from "./faq-answer.component";

export function FaqCategoryList() {
  const [openNumbers, setOpenNumbers] = useState(defaultOpenQuestions);

  const handleToggle = (number) => {
    setOpenNumbers((current) =>
      current.includes(number) ? current.filter((item) => item !== number) : [...current, number],
    );
  };

  return (
    <div className="space-y-[58px]">
      {faqCategories.map((category) => (
        <section
          key={category.id}
          id={category.id}
          aria-labelledby={`${category.id}-title`}
          className="scroll-mt-6"
        >
          <p className="text-xs font-bold uppercase leading-4 text-brand">
            {faqCategoryLabels.prefix} {category.number}
          </p>
          <div className="flex items-end justify-between gap-4 border-b-2 border-line pb-[19px] pt-1.5">
            <h2 id={`${category.id}-title`} className="text-2xl font-bold leading-8">
              {category.name}
            </h2>
            <p className="shrink-0 text-[13px] font-bold text-muted">
              {category.questions.length} {faqCategoryLabels.countSuffix}
            </p>
          </div>

          <ul>
            {category.questions.map((item) => {
              const isOpen = openNumbers.includes(item.number);
              const panelId = `faq-answer-${item.number}`;

              return (
                <li key={item.number} className="border-b border-line">
                  <div className={isOpen ? "my-2.5 rounded-2xl bg-[#f0f7fb] sm:-mx-5 sm:px-5" : ""}>
                    <h3>
                      <button
                        type="button"
                        onClick={() => handleToggle(item.number)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className={`flex w-full items-center gap-3 text-left max-sm:px-3 ${isOpen ? "min-h-[62px] py-3" : "min-h-[81px] py-4"}`}
                      >
                        <span
                          className={`w-8 shrink-0 text-[13px] font-bold ${isOpen ? "text-brand" : "text-muted"}`}
                        >
                          {item.number}
                        </span>
                        <span
                          className={`flex-1 text-base font-bold sm:text-lg ${isOpen ? "text-brand" : ""}`}
                        >
                          {item.question}
                        </span>
                        <span
                          className={`mr-1.5 flex size-9 shrink-0 items-center justify-center rounded-full border ${isOpen ? "border-brand bg-brand text-white" : "border-border text-brand"}`}
                        >
                          <Icon name={isOpen ? "minus" : "plus"} className="size-4" />
                        </span>
                      </button>
                    </h3>
                    <div id={panelId} hidden={!isOpen} className="pb-3.5 pl-[44px] pr-3 max-sm:pl-14 sm:pr-20">
                      <FaqAnswer blocks={item.answer} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
