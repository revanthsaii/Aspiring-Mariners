"use client";

import React, { useState } from "react";
import { FAQItem } from "@/types";
import { ChevronDown } from "lucide-react";

interface AccordionProps {
  items: FAQItem[];
  allowMultiple?: boolean;
}

export function Accordion({ items, allowMultiple = true }: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(["faq-eligibility"]);

  const toggleItem = (id: string) => {
    if (allowMultiple) {
      setOpenIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const buttonId = `faq-btn-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className="border border-brand-border rounded-card bg-white transition-colors duration-150 overflow-hidden"
          >
            <button
              id={buttonId}
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="w-full min-h-[52px] flex items-center justify-between text-left px-6 py-5 sm:py-6 text-brand-navy hover:bg-brand-offwhite/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
            >
              <div className="pr-4">
                <span className="block text-xs font-bold uppercase tracking-wider text-brand-ocean mb-1">
                  {item.topic}
                </span>
                <span className="font-serif text-lg sm:text-xl font-bold leading-snug">
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 flex-shrink-0 text-brand-muted transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-brand-ocean" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-6 pb-6 pt-1 text-[17px] text-brand-slate leading-relaxedBody border-t border-brand-border/60"
              >
                <div className="p-4 bg-brand-offwhite/60 rounded-lg text-sm border-l-2 border-brand-sand">
                  {item.answer}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
export default Accordion;
