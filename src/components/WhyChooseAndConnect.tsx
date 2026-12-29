import React from "react";
import { connectSteps, whyChoosePoints } from "@/data/site";
import { OrnateDivider, SunCompassMandala } from "./SunMotif";

export function WhyChooseSection() {
  return (
    <section className="maroon-sanctum-bg relative overflow-hidden py-20 text-ivory sm:py-24">
      <div className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 text-gold-light/10">
        <SunCompassMandala className="h-full w-full" />
      </div>
      <div className="pointer-events-none absolute -right-28 -bottom-28 h-96 w-96 text-saffron/12">
        <SunCompassMandala className="h-full w-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
            Our Foundation
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ivory sm:text-4xl lg:text-5xl">
            Why Choose Surya Astro Vastu
          </h2>
          <OrnateDivider className="my-5" light />
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoosePoints.map((point) => (
            <div
              key={point.number}
              className="rounded-3xl border border-gold-light/20 bg-ivory/[0.06] p-6 backdrop-blur-xs transition-colors hover:border-gold-light/40 hover:bg-ivory/[0.09]"
            >
              <span className="font-serif text-3xl font-bold text-gold-light">
                {point.number}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-ivory">
                {point.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ivory/80">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowToConnectSection() {
  return (
    <section className="bg-ivory py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-saffron uppercase">
            Simple Process
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-maroon sm:text-4xl">
            How to Connect
          </h2>
          <OrnateDivider className="my-5" />
          <p className="text-base text-ink-muted">
            Reaching out for a consultation enquiry takes just three simple
            steps.
          </p>
        </div>

        <div className="relative mt-14 grid gap-8 md:grid-cols-3">
          {/* Connecting gold line on desktop */}
          <div
            className="pointer-events-none absolute top-9 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-gold/20 via-gold/65 to-gold/20 md:block"
            aria-hidden="true"
          />

          {connectSteps.map((item) => (
            <div
              key={item.step}
              className="relative flex flex-col items-center text-center"
            >
              <span className="relative z-10 flex h-18 w-18 items-center justify-center rounded-full border-2 border-gold bg-cream font-serif text-3xl font-bold text-maroon shadow-xs">
                {item.step}
              </span>
              <h3 className="mt-6 max-w-xs font-serif text-xl font-semibold text-maroon">
                {item.title}
              </h3>
              <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
