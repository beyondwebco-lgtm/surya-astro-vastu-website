"use client";

import React from "react";
import {
  ArrowRight,
  Compass,
  Grid2X2,
  Hand,
  Hash,
  Sparkles,
  Sun,
} from "lucide-react";
import { getWhatsAppUrl, services, type ServiceIconKey } from "@/data/site";
import { FadeIn } from "./FadeIn";
import { useLanguage } from "./LanguageContext";
import { OrnateDivider } from "./SunMotif";
import { WhatsAppIcon } from "./WhatsAppIcon";

function ServiceIcon({ icon }: { icon: ServiceIconKey }) {
  const iconClass = "h-6 w-6";
  switch (icon) {
    case "sun":
      return <Sun className={iconClass} aria-hidden="true" />;
    case "compass":
      return <Compass className={iconClass} aria-hidden="true" />;
    case "grid":
      return <Grid2X2 className={iconClass} aria-hidden="true" />;
    case "hash":
      return <Hash className={iconClass} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case "hand":
      return <Hand className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      className="relative border-t border-gold/25 bg-cream py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-maroon uppercase">
            {t.services.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-maroon sm:text-4xl lg:text-5xl">
            {t.services.heading}
          </h2>
          <OrnateDivider className="my-5" />
          <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
            {t.services.subtitle}
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const localized = t.services.items[service.id];
            const serviceName = localized?.name || service.name;
            const serviceTag = localized?.tag || service.accentTag;
            const serviceDesc = localized?.description || service.description;
            const serviceHighlights =
              localized?.highlights || service.highlights;

            const waMessage = `Hello, I would like to enquire about ${service.name} services.`;

            return (
              <FadeIn key={service.id} delayMs={index * 60}>
                <article className="group flex h-full flex-col justify-between rounded-3xl border border-gold/40 bg-cream-soft/55 p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:bg-cream hover:shadow-lg">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-13 w-13 items-center justify-center rounded-2xl border border-gold/40 bg-cream text-maroon transition-colors duration-300 group-hover:border-orange/40 group-hover:bg-orange/12 group-hover:text-orange">
                        <ServiceIcon icon={service.icon} />
                      </span>
                      <span className="rounded-full border border-gold/35 bg-cream px-3 py-1 text-[11px] font-semibold tracking-wider text-maroon uppercase">
                        {serviceTag}
                      </span>
                    </div>

                    <h3 className="mt-6 font-serif text-2xl font-semibold text-maroon">
                      {serviceName}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                      {serviceDesc}
                    </p>

                    <ul className="mt-5 space-y-1.5 border-t border-border-warm pt-4">
                      {serviceHighlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-ink"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-gold"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <a
                      href={getWhatsAppUrl(waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-between rounded-full border border-maroon/25 bg-cream px-4 py-2.5 text-sm font-semibold text-maroon-deep transition-all hover:border-orange hover:bg-orange hover:text-maroon-deep"
                    >
                      <span className="inline-flex items-center gap-2">
                        <WhatsAppIcon className="h-4 w-4" />
                        {t.services.enquireBtn}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
