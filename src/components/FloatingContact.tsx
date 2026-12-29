import React from "react";
import { Phone } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingContact() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <>
      {/* Desktop / Tablet Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Surya Astro Vastu on WhatsApp"
        className="fixed right-6 bottom-6 z-30 hidden items-center gap-2.5 rounded-full bg-[#1E8E4E] px-4 py-3 text-sm font-semibold text-white shadow-lg ring-2 ring-ivory transition-all hover:scale-105 hover:bg-[#197842] md:inline-flex"
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span>WhatsApp</span>
      </a>

      {/* Mobile Sticky Bottom Contact Bar */}
      <div
        className="fixed right-0 bottom-0 left-0 z-30 border-t border-gold/40 bg-ivory/95 px-3 py-2.5 shadow-[0_-6px_20px_rgba(74,16,32,0.12)] backdrop-blur-md md:hidden"
        role="region"
        aria-label="Quick contact actions"
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-maroon/25 bg-cream px-4 py-2.5 text-sm font-semibold text-maroon transition-colors active:bg-gold-pale"
          >
            <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
            Call
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1E8E4E] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors active:bg-[#197842]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
