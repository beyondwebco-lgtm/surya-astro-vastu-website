"use client";

import React from "react";
import { Phone } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { useLanguage } from "./LanguageContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingContact() {
  const { t } = useLanguage();
  const whatsappUrl = getWhatsAppUrl();

  return (
    <>
      {/* Desktop / Tablet Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Surya Astro Vastu on WhatsApp"
        className="btn-sun-gradient fixed right-6 bottom-6 z-30 hidden items-center gap-2.5 rounded-full px-4 py-3 text-sm font-bold text-maroon-deep shadow-lg ring-2 ring-cream transition-all hover:scale-105 md:inline-flex"
      >
        <WhatsAppIcon className="h-5 w-5 text-maroon-deep" />
        <span>{t.floating.whatsapp}</span>
      </a>

      {/* Mobile Sticky Bottom Contact Bar */}
      <div
        className="fixed right-0 bottom-0 left-0 z-30 border-t border-gold/45 bg-cream/95 px-3 py-2.5 shadow-[0_-6px_20px_rgba(42,9,18,0.14)] backdrop-blur-md md:hidden"
        role="region"
        aria-label={t.floating.regionLabel}
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-maroon/30 bg-cream-soft px-4 py-2.5 text-sm font-semibold text-maroon transition-colors active:bg-gold-pale"
          >
            <Phone className="h-4 w-4 text-maroon" aria-hidden="true" />
            {t.floating.call}
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sun-gradient inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-maroon-deep shadow-xs"
          >
            <WhatsAppIcon className="h-4 w-4 text-maroon-deep" />
            {t.floating.whatsapp}
          </a>
        </div>
      </div>
    </>
  );
}
