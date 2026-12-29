"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { OrnateDivider } from "./SunMotif";

export function FaqSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-gold/25 bg-cream py-20 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-maroon uppercase">
            {t.faq.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-maroon sm:text-4xl">
            {t.faq.heading}
          </h2>
          <OrnateDivider className="my-5" />
          <p className="text-base text-ink-muted">{t.faq.subtitle}</p>
        </div>

        <div className="mt-10 space-y-3">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-btn-${idx}`;

            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-gold/40 bg-cream-soft/55 transition-colors hover:border-gold"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-serif text-lg font-semibold text-maroon sm:px-6 sm:text-xl"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-maroon transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="border-t border-border-warm/70 bg-cream px-5 py-4 text-sm leading-relaxed text-ink sm:px-6 sm:text-[15px]"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
