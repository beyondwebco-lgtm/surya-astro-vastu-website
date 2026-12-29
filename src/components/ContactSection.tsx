"use client";

import React, { useState } from "react";
import { MapPin, Phone, Send, User } from "lucide-react";
import { getWhatsAppUrl, services, siteConfig } from "@/data/site";
import { useLanguage } from "./LanguageContext";
import { OrnateDivider, SunCompassMandala } from "./SunMotif";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ContactSection() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [serviceId, setServiceId] = useState(services[0].id);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const whatsappUrl = getWhatsAppUrl();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError(t.contact.nameRequired);
      return;
    }
    setError("");

    const selectedService =
      services.find((s) => s.id === serviceId) ?? services[0];
    const parts = [
      `Hello, my name is ${trimmedName}.`,
      `I would like to enquire about ${selectedService.name}.`,
    ];
    if (message.trim()) {
      parts.push(`Message: ${message.trim()}`);
    }

    const url = getWhatsAppUrl(parts.join(" "));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="maroon-section-bg relative overflow-hidden border-t border-gold/35 py-20 text-cream sm:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute -right-28 bottom-0 h-96 w-96 text-gold/10"
        aria-hidden="true"
      >
        <SunCompassMandala className="h-full w-full" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
            {t.contact.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-cream sm:text-4xl lg:text-5xl">
            {t.contact.heading}
          </h2>
          <OrnateDivider className="my-5" light />
          <p className="text-base leading-relaxed text-cream/85 sm:text-lg">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Confirmed Business Details */}
          <div className="flex flex-col justify-between rounded-3xl border border-gold/35 bg-cream/[0.06] p-7 backdrop-blur-xs sm:p-9 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <p className="font-serif text-2xl font-bold tracking-wide text-gold-light sm:text-3xl">
                  {siteConfig.businessName}
                </p>
                <p className="mt-1 text-sm text-cream/75">
                  {t.hero.sinceBadge} · {siteConfig.experienceText}
                </p>
              </div>

              <div className="space-y-5 border-t border-gold/25 pt-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gold/35 bg-cream/10 text-gold-light">
                    <User className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-cream/70 uppercase">
                      {t.contact.practitionerLabel}
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-cream">
                      {siteConfig.practitioner}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gold/35 bg-cream/10 text-gold-light">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-cream/70 uppercase">
                      {t.contact.locationLabel}
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-cream">
                      {siteConfig.locationDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gold/35 bg-cream/10 text-gold-light">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-cream/70 uppercase">
                      {t.contact.phoneLabel}
                    </p>
                    <a
                      href={siteConfig.phoneHref}
                      className="mt-0.5 inline-block text-lg font-semibold text-gold-light transition-colors hover:text-cream"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 bg-transparent px-5 py-3 text-sm font-semibold text-cream transition-all hover:bg-cream/10"
              >
                <Phone className="h-4 w-4 text-gold-light" aria-hidden="true" />
                {t.contact.callBtn}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sun-gradient inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-maroon-deep shadow-sm"
              >
                <WhatsAppIcon className="h-4 w-4 text-maroon-deep" />
                {t.contact.whatsappBtn}
              </a>
            </div>
          </div>

          {/* WhatsApp Enquiry Form (no backend storage, no birth details) */}
          <div className="rounded-3xl border border-gold/45 bg-cream p-7 text-ink shadow-xl sm:p-9 lg:col-span-7">
            <h3 className="font-serif text-2xl font-semibold text-maroon sm:text-3xl">
              {t.contact.formTitle}
            </h3>
            <p className="mt-1.5 text-sm text-ink-muted">
              {t.contact.formSubtitle}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-sm font-semibold text-maroon"
                >
                  {t.contact.nameLabel} *
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder={t.contact.namePlaceholder}
                  autoComplete="name"
                  className="mt-1.5 w-full rounded-xl border border-gold/55 bg-cream-soft/50 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 focus:border-maroon"
                  required
                />
                {error && (
                  <p role="alert" className="mt-1.5 text-xs font-semibold text-maroon">
                    {error}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-service"
                  className="block text-sm font-semibold text-maroon"
                >
                  {t.contact.serviceLabel}
                </label>
                <select
                  id="enquiry-service"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-gold/55 bg-cream-soft/50 px-4 py-3 text-sm text-ink focus:border-maroon"
                >
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {t.services.items[service.id]?.name || service.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-sm font-semibold text-maroon"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  className="mt-1.5 w-full resize-none rounded-xl border border-gold/55 bg-cream-soft/50 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 focus:border-maroon"
                />
              </div>

              <button
                type="submit"
                className="btn-sun-gradient inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold text-maroon-deep shadow-sm transition-all hover:shadow-md sm:w-auto"
              >
                <Send className="h-4 w-4 text-maroon-deep" aria-hidden="true" />
                {t.contact.submitBtn}
              </button>

              <p className="border-t border-border-warm pt-4 text-xs leading-relaxed text-ink-muted">
                {t.contact.formNote}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
