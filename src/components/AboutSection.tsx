"use client";

import React from "react";
import Image from "next/image";
import { Calendar, Clock, MapPin } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { FadeIn } from "./FadeIn";
import { useLanguage } from "./LanguageContext";
import { OrnateDivider } from "./SunMotif";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function AboutSection() {
  const { t } = useLanguage();
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section
      id="about"
      className="relative bg-cream py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Client-supplied Consultation Office Photo */}
          <FadeIn className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              <div
                className="absolute -right-3 -bottom-3 h-full w-full rounded-3xl border border-gold/55 bg-cream-soft sm:-right-4 sm:-bottom-4"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-cream-soft shadow-md">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={siteConfig.practitionerPhotoPath}
                    alt={siteConfig.practitionerPhotoAlt}
                    width={960}
                    height={720}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-gold/30 bg-cream px-5 py-3.5">
                  <div>
                    <p className="font-serif text-lg font-semibold text-maroon">
                      {siteConfig.practitioner}
                    </p>
                    <p className="text-xs tracking-wider text-ink-muted uppercase">
                      {t.about.photoCaptionRole}
                    </p>
                  </div>
                  <span className="rounded-full border border-gold/50 bg-gold-pale/80 px-3 py-1 text-xs font-semibold text-maroon">
                    {t.hero.sinceBadge}
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* About Copy Column */}
          <FadeIn delayMs={100} className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-maroon uppercase">
              {t.about.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-semibold text-maroon sm:text-4xl">
              {t.about.heading}
            </h2>
            <OrnateDivider className="my-5 justify-start!" />

            <p className="text-base leading-relaxed text-ink sm:text-lg">
              {t.about.body}
            </p>

            {/* Confirmed Key Facts */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-gold/35 bg-cream-soft/80 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-maroon/10 text-maroon">
                    <Calendar className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-serif text-2xl font-bold text-maroon">
                      {t.about.sinceValue}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {t.about.establishedLabel}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-gold/35 bg-cream-soft/80 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange/15 text-maroon">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-serif text-2xl font-bold text-maroon">
                      {t.about.experienceValue}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {t.about.experienceLabel}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-sm text-ink-muted">
              <MapPin className="h-4 w-4 text-maroon" aria-hidden="true" />
              <span>
                {t.about.locationPrefix} {siteConfig.locationFull}
              </span>
            </div>

            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sun-gradient inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold text-maroon-deep shadow-sm transition-all hover:shadow-md"
              >
                <WhatsAppIcon className="h-5 w-5 text-maroon-deep" />
                {t.about.cta}
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
