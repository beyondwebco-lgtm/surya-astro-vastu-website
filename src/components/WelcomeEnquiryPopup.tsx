"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Phone, Sun, X } from "lucide-react";
import { getWhatsAppUrl, services, siteConfig } from "@/data/site";
import { useLanguage } from "./LanguageContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

const STORAGE_KEY = "surya-welcome-enquiry-dismissed";

export function WelcomeEnquiryPopup() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [serviceId, setServiceId] = useState(services[0].id);

  const handleClose = useCallback(() => {
    setOpen(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    let alreadyDismissed = false;
    try {
      alreadyDismissed = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      alreadyDismissed = false;
    }
    if (alreadyDismissed) return;

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, handleClose]);

  if (!open) return null;

  const selectedService =
    services.find((s) => s.id === serviceId) ?? services[0];

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const message = trimmedName
      ? `Hello, my name is ${trimmedName}. I would like to enquire about ${selectedService.name}.`
      : `Hello, I would like to enquire about ${selectedService.name}.`;

    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    handleClose();
  };

  return (
    <aside
      role="dialog"
      aria-label={t.welcomePopup.title}
      aria-modal="false"
      className="fixed right-3 bottom-20 left-3 z-40 mx-auto max-w-sm overflow-hidden rounded-3xl border border-gold/55 bg-cream shadow-2xl md:right-6 md:bottom-22 md:left-auto md:mx-0 md:w-[340px]"
    >
      {/* Maroon Top Header */}
      <div className="maroon-section-bg flex items-center justify-between px-5 py-3.5 text-cream">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/55 bg-cream/12 text-gold-light">
            <Sun className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-serif text-lg leading-tight font-semibold text-gold-light">
              {t.welcomePopup.title}
            </p>
            <p className="text-[10px] tracking-[0.14em] text-cream/75 uppercase">
              {siteConfig.businessName} · {t.welcomePopup.badge}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleClose}
          aria-label={t.welcomePopup.closeLabel}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-cream/25"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Compact Enquiry Form */}
      <form onSubmit={handleWhatsApp} className="space-y-3 p-5">
        <p className="text-xs leading-relaxed text-ink-muted">
          {t.welcomePopup.subtitle}
        </p>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t.welcomePopup.namePlaceholder}
          aria-label={t.welcomePopup.namePlaceholder}
          className="w-full rounded-xl border border-gold/50 bg-cream-soft/60 px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/75 focus:border-maroon"
        />

        <label className="block">
          <span className="sr-only">{t.welcomePopup.serviceLabel}</span>
          <select
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            className="w-full rounded-xl border border-gold/50 bg-cream-soft/60 px-3.5 py-2 text-sm font-medium text-ink focus:border-maroon"
          >
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {t.services.items[service.id]?.name || service.name}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="submit"
            className="btn-sun-gradient inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-maroon-deep shadow-xs transition-all hover:shadow-md"
          >
            <WhatsAppIcon className="h-4 w-4 text-maroon-deep" />
            {t.welcomePopup.whatsappBtn}
          </button>
          <a
            href={siteConfig.phoneHref}
            onClick={handleClose}
            aria-label={t.welcomePopup.callBtn}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-maroon/30 bg-cream-soft text-maroon transition-colors hover:bg-gold-pale"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </form>
    </aside>
  );
}
