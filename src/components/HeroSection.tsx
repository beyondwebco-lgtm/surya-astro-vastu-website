import React from "react";
import Image from "next/image";
import { ArrowDown, MapPin, Phone, Sun } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { SunCompassMandala } from "./SunMotif";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function HeroSection() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section
      id="home"
      className="hero-sun-backdrop relative overflow-hidden border-b border-gold/25"
    >
      {/* Subtle decorative mandala background */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-[520px] w-[520px] text-gold/25 sm:h-[620px] sm:w-[620px] lg:-top-16 lg:-right-12">
        <SunCompassMandala className="animate-slow-spin h-full w-full" />
      </div>
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-[340px] w-[340px] text-saffron/10">
        <SunCompassMandala className="h-full w-full" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left Copy Column */}
        <div className="text-center lg:col-span-7 lg:text-left">
          {/* Since 2019 Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-ivory/85 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-maroon uppercase shadow-xs backdrop-blur-xs">
            <Sun className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
            Since {siteConfig.established}
          </div>

          <h1 className="mt-6 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-maroon sm:text-5xl lg:text-6xl">
            Find Harmony and Clarity with{" "}
            <span className="text-saffron">Vastu &amp; Astrology</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg lg:mx-0">
            Explore personalised guidance in Vastu, astrology, numerology and
            palmistry with Surya Astro Vastu.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-maroon px-7 py-3.5 text-sm font-semibold text-ivory shadow-md transition-all hover:bg-maroon-soft hover:shadow-lg sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5 text-gold-light" />
              Book a Consultation
            </a>
            <a
              href="#services"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-maroon/25 bg-ivory/80 px-7 py-3.5 text-sm font-semibold text-maroon transition-all hover:border-saffron hover:bg-cream sm:w-auto"
            >
              Explore Our Services
              <ArrowDown className="h-4 w-4 text-saffron" aria-hidden="true" />
            </a>
          </div>

          {/* Subtle meta strip */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-gold/30 pt-6 text-sm text-ink-muted lg:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-saffron" aria-hidden="true" />
              {siteConfig.locationFull}
            </span>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-maroon transition-colors hover:text-saffron"
            >
              <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
              {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Right Sacred Emblem Visual */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[400px]">
            {/* Ambient halo */}
            <div
              className="absolute inset-4 rounded-full bg-gradient-to-tr from-saffron/20 via-gold/25 to-ivory/60 blur-2xl"
              aria-hidden="true"
            />

            {/* Outer compass ring */}
            <div className="absolute inset-0 text-gold/55">
              <SunCompassMandala className="animate-slow-spin h-full w-full" />
            </div>

            {/* Inner framed logo medallion */}
            <div className="relative z-10 flex h-[74%] w-[74%] flex-col items-center justify-center overflow-hidden rounded-full border-2 border-gold/55 bg-ivory p-6 shadow-xl ring-8 ring-ivory/60">
              <Image
                src={siteConfig.logoPath}
                alt={`${siteConfig.businessName} emblem`}
                width={320}
                height={320}
                priority
                className="h-full w-full object-contain mix-blend-multiply"
              />
            </div>

            {/* Small cardinal label accents */}
            <span
              className="absolute -top-1 left-1/2 -translate-x-1/2 rounded-full bg-maroon px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.18em] text-gold-light uppercase shadow-xs"
              aria-hidden="true"
            >
              N
            </span>
            <span
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-maroon px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.18em] text-gold-light uppercase shadow-xs"
              aria-hidden="true"
            >
              S
            </span>
            <span
              className="absolute top-1/2 -right-1 -translate-y-1/2 rounded-full bg-maroon px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.18em] text-gold-light uppercase shadow-xs"
              aria-hidden="true"
            >
              E
            </span>
            <span
              className="absolute top-1/2 -left-1 -translate-y-1/2 rounded-full bg-maroon px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.18em] text-gold-light uppercase shadow-xs"
              aria-hidden="true"
            >
              W
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
