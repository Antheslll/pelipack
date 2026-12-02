"use client";

import { useState } from "react";

import { faqs } from "../_data/faq.data";
import { Icon } from "@/components/icon.component";
import { MotionCard } from "@/components/motion-card.component";

export function FaqAccordion() {
  const [openNumber, setOpenNumber] = useState(faqs[0].number);

  return (
    <ul className="space-y-3 lg:mt-1">
      {faqs.map((faq, index) => {
        const isOpen = faq.number === openNumber;
        const panelId = `faq-panel-${faq.number}`;

        return (
          <MotionCard as="li" index={index} isHoverable={false} key={faq.number} className="rounded-2xl bg-white">
            <h3>
              <button
                type="button"
                onClick={() => setOpenNumber(isOpen ? null : faq.number)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className={`flex min-h-[76px] w-full items-center gap-4 py-4 pl-5 pr-4 text-left sm:pl-[30px] sm:pr-7 ${isOpen ? "sm:min-h-[82px]" : ""}`}
              >
                <span
                  className={`w-[26px] shrink-0 text-[13px] font-bold ${isOpen ? "text-brand" : "text-muted"}`}
                >
                  {faq.number}
                </span>
                <span className="flex-1 text-base font-bold sm:text-[17px]">{faq.question}</span>
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-full ${isOpen ? "bg-brand text-white" : "bg-brand-tint text-brand"}`}
                >
                  <Icon name={isOpen ? "minus" : "plus"} className="size-4" />
                </span>
              </button>
            </h3>
            <div id={panelId} hidden={!isOpen} className="-mt-1.5 pb-[26px] pl-[62px] pr-5 sm:pl-[72px] sm:pr-20">
              <p className="text-[15px] leading-[25px] text-copy">{faq.answer}</p>
            </div>
          </MotionCard>
        );
      })}
    </ul>
  );
}
