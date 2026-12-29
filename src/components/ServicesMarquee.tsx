"use client";

import React from "react";
import { useLanguage } from "./LanguageContext";

/**
 * Slim orange scrolling marquee directly below the hero.
 * Smooth 30s loop, pauses on hover/focus, respects prefers-reduced-motion.
 */
export function ServicesMarquee() {
  const { t } = useLanguage();
  const trackText = t.marquee;

  return (
    <div
      className="marquee-wrapper relative overflow-hidden border-y border-gold/50 bg-orange py-3 text-maroon-deep"
      aria-label="Available services"
    >
      <div className="marquee-track flex items-center whitespace-nowrap">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            className="flex shrink-0 items-center"
            aria-hidden={dupIndex === 1}
          >
            {trackText.map((item, idx) => (
              <span
                key={`${dupIndex}-${idx}`}
                className="inline-flex items-center text-xs font-bold tracking-[0.14em] uppercase sm:text-sm"
              >
                <span className="px-5 sm:px-7">{item}</span>
                <span className="text-maroon" aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
