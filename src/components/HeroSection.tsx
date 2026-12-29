"use client";

import React from "react";
import Image from "next/image";
import { ArrowDown, MapPin, Phone, Sun } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { useLanguage } from "./LanguageContext";
import { SunCompassMandala } from "./SunMotif";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function HeroSection() {
  const { t } = useLanguage();
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section
      id="home"
      className="maroon-hero-bg relative overflow-hidden text-cream"
    >
      {/* Subtle static ambient gold line art in background */}
      <div
        className="pointer-events-none absolute -top-28 -left-24 h-[420px] w-[420px] text-gold/10"
        aria-hidden="true"
      >
        <SunCompassMandala className="h-full w-full" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left Copy Column */}
        <div className="text-center lg:col-span-7 lg:text-left">
          {/* Since 2019 Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/55 bg-cream/10 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-gold-light uppercase backdrop-blur-xs">
            <Sun className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
            {t.hero.sinceBadge}
          </div>

          <h1 className="mt-6 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-cream sm:text-5xl lg:text-6xl">
            {t.hero.headingLine1}{" "}
            <span className="text-gold-light">{t.hero.headingHighlight}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg lg:mx-0">
            {t.hero.subtitle}
          </p>

          {/* Primary Orange Button (dark maroon text) & Secondary Outline */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sun-gradient inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold text-maroon-deep shadow-lg transition-all hover:shadow-xl sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5 text-maroon-deep" />
              {t.hero.primaryCta}
            </a>
            <a
              href="#services"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/60 bg-transparent px-7 py-3.5 text-sm font-semibold text-cream transition-all hover:border-gold-light hover:bg-cream/10 sm:w-auto"
            >
              {t.hero.secondaryCta}
              <ArrowDown className="h-4 w-4 text-gold-light" aria-hidden="true" />
            </a>
          </div>

          {/* Confirmed contact strip */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-gold/25 pt-6 text-sm text-cream/80 lg:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-gold-light" aria-hidden="true" />
              {siteConfig.locationFull}
            </span>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-gold-light transition-colors hover:text-cream"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Right Visual: Approved logo intact + separate rotating 60s ring around sun emblem */}
        <div className="flex flex-col items-center lg:col-span-5 lg:items-end">
          <div className="relative flex aspect-square w-full max-w-[330px] items-center justify-center sm:max-w-[390px]">
            {/* Soft gold glow */}
            <div
              className="pointer-events-none absolute inset-6 rounded-full bg-gold/22 blur-3xl"
              aria-hidden="true"
            />

            {/* Separate slowly rotating compass ring (60s) */}
            <div
              className="pointer-events-none absolute inset-0 text-gold/60"
              aria-hidden="true"
            >
              <SunCompassMandala className="animate-compass-60 h-full w-full" />
            </div>

            {/* Approved Logo in clean static cream medallion (never rotated or distorted) */}
            <div className="relative z-10 flex h-[70%] w-[70%] items-center justify-center overflow-hidden rounded-full border-2 border-gold/75 bg-cream p-5 shadow-2xl ring-6 ring-maroon-deep/40">
              <Image
                src={siteConfig.logoPath}
                alt={`${siteConfig.businessName} approved golden sun logo`}
                width={320}
                height={320}
                priority
                className="h-full w-full object-contain"
              />
            </div>

            {/* Separate small sun emblem accent above the ring */}
            <span
              className="absolute -top-2 left-1/2 z-20 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-gold bg-maroon-deep text-gold-light shadow-md"
              aria-hidden="true"
            >
              <Sun className="h-4 w-4" />
            </span>
          </div>

          <p className="mt-4 text-center text-xs font-medium tracking-[0.14em] text-gold-light/90 uppercase lg:w-full lg:max-w-[390px]">
            {t.hero.emblemCaption}
          </p>
        </div>
      </div>
    </section>
  );
}
