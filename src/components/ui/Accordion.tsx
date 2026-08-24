"use client";

import { useState } from "react";
import clsx from "clsx";

export type AccordionItem = { question: string; answer: string };

export default function Accordion({ items }: { items: AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-trigger-${index}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="text-lg font-medium text-ink sm:text-xl">{item.question}</span>
                <span
                  aria-hidden
                  className={clsx(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink transition-transform duration-300",
                    isOpen && "rotate-45 border-yellow bg-yellow text-ink"
                  )}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1V13M1 7H13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={clsx("grid overflow-hidden transition-all duration-300 ease-out", isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0")}
            >
              <div className="min-h-0">
                <p className="max-w-2xl text-base leading-relaxed text-text-dim">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
