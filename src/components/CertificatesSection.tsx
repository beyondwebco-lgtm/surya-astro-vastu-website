"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Award, Expand, X } from "lucide-react";
import { certificates, type CertificateItem } from "@/data/site";
import { useLanguage } from "./LanguageContext";
import { OrnateDivider } from "./SunMotif";

export function CertificatesSection() {
  const { t } = useLanguage();
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  const closeModal = useCallback(() => setActiveCert(null), []);

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCert, closeModal]);

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="border-t border-gold/25 bg-cream-soft/65 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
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
          <p className="text-base leading-relaxed text-ink-muted">
            {t.certificates.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert) => (
            <figure
              key={cert.id}
              className="group overflow-hidden rounded-3xl border border-gold/40 bg-cream shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-md"
            >
              {cert.src ? (
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-cream-soft focus-visible:outline-offset-0"
                  aria-label={`View larger certificate: ${cert.title}`}
                >
                  <Image
                    src={cert.src}
                    alt={cert.alt}
                    width={800}
                    height={600}
                    className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream/95 text-maroon opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center border-b border-dashed border-gold/55 bg-cream-soft/75 px-6 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/45 bg-cream text-maroon shadow-xs">
                    <Award className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <p className="mt-4 font-serif text-lg font-semibold text-maroon">
                    {t.certificates.placeholderLabel}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {t.certificates.placeholderHint}
                  </p>
                </div>
              )}

              <figcaption className="px-5 py-4 text-center">
                <h3 className="font-serif text-xl font-semibold text-maroon">
                  {cert.title}
                </h3>
                {cert.subtitle && (
                  <p className="mt-1 text-xs text-ink-muted sm:text-sm">
                    {cert.subtitle}
                  </p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox for real uploaded certificates */}
      {activeCert && activeCert.src && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-maroon-deep/92 p-4 backdrop-blur-sm sm:p-6"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-gold/50 bg-cream shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close certificate preview"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-maroon text-cream transition-colors hover:bg-maroon-deep"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[4/3] w-full bg-maroon-deep sm:aspect-[16/10]">
              <Image
                src={activeCert.src}
                alt={activeCert.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>
            <div className="border-t border-gold/30 bg-cream px-6 py-4">
              <h3 className="font-serif text-xl font-semibold text-maroon">
                {activeCert.title}
              </h3>
              {activeCert.subtitle && (
                <p className="text-sm text-ink-muted">{activeCert.subtitle}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
