"use client";

import React from "react";
import { Award, Calendar, ExternalLink, FileText, User } from "lucide-react";
import { certificates } from "@/data/site";
import { FadeIn } from "./FadeIn";
import { useLanguage } from "./LanguageContext";
import { OrnateDivider, SunCompassMandala } from "./SunMotif";

export function CertificatesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="relative border-t border-gold/25 bg-cream-soft/65 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-maroon uppercase">
            {t.certificates.eyebrow}
          </p>
          <h2
            id="certificates-heading"
            className="mt-3 font-serif text-3xl font-semibold text-maroon sm:text-4xl lg:text-5xl"
          >
            {t.certificates.heading}
          </h2>
          <OrnateDivider className="my-5" />
          <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
            {t.certificates.subtitle}
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, index) => (
            <FadeIn key={cert.id} delayMs={index * 60}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gold/40 bg-cream shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-lg">
                {/* Consistent miniature certificate visual header */}
                <div className="maroon-section-bg relative flex flex-col items-center justify-center overflow-hidden px-6 py-8 text-center text-cream">
                  <div
                    className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 text-gold/15"
                    aria-hidden="true"
                  >
                    <SunCompassMandala className="h-full w-full" />
                  </div>
                  <div
                    className="pointer-events-none absolute inset-3 rounded-2xl border border-gold/35"
                    aria-hidden="true"
                  />

                  <span className="relative z-10 flex h-13 w-13 items-center justify-center rounded-full border border-gold/65 bg-cream/12 text-gold-light shadow-xs transition-transform duration-300 group-hover:scale-105">
                    <Award className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="relative z-10 mt-3 text-[11px] font-semibold tracking-[0.16em] text-gold-light uppercase">
                    {cert.certificateType}
                  </p>
                  <p className="relative z-10 mt-1 inline-flex items-center gap-1 text-[11px] text-cream/75">
                    <FileText className="h-3 w-3" aria-hidden="true" />
                    {t.certificates.pdfLabel}
                  </p>
                </div>

                {/* Verified document details */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-serif text-2xl leading-snug font-semibold text-maroon">
                      {cert.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-ink">
                      <span className="text-ink-muted">
                        {t.certificates.issuerLabel}:{" "}
                      </span>
                      {cert.issuer}
                    </p>

                    <dl className="mt-4 space-y-2 border-t border-border-warm pt-4 text-xs text-ink-muted sm:text-sm">
                      <div className="flex items-start gap-2">
                        <User
                          className="mt-0.5 h-4 w-4 shrink-0 text-maroon/80"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="sr-only">
                            {t.certificates.recipientLabel}
                          </dt>
                          <dd className="font-medium text-ink">
                            {cert.recipientName}
                          </dd>
                        </div>
                      </div>

                      {cert.dateLabel && (
                        <div className="flex items-start gap-2">
                          <Calendar
                            className="mt-0.5 h-4 w-4 shrink-0 text-maroon/80"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="sr-only">
                              {t.certificates.dateLabel}
                            </dt>
                            <dd>{cert.dateLabel}</dd>
                          </div>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div className="mt-6 pt-2">
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.certificates.viewBtn}: ${cert.title} (opens PDF in new tab)`}
                      className="btn-sun-gradient inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-maroon-deep shadow-xs transition-all hover:shadow-md"
                    >
                      <span>{t.certificates.viewBtn}</span>
                      <ExternalLink
                        className="h-4 w-4 text-maroon-deep"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
