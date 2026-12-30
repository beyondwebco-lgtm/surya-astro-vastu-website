"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Expand, X } from "lucide-react";
import { getWhatsAppUrl, vastuProducts, type ProductItem } from "@/data/site";
import { FadeIn } from "./FadeIn";
import { useLanguage } from "./LanguageContext";
import { OrnateDivider } from "./SunMotif";
import { WhatsAppIcon } from "./WhatsAppIcon";

function ProductCard({
  product,
  onOpenLightbox,
}: {
  product: ProductItem;
  onOpenLightbox: (src: string, alt: string, title: string) => void;
}) {
  const { t } = useLanguage();
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  const localized = t.products.items[product.id];
  const title = localized?.name || product.name;
  const tag = localized?.tag || "";
  const description = localized?.description || "";
  const activeImage = product.images[activeImgIdx] ?? product.images[0];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gold/40 bg-cream shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-lg">
      {/* Main Product Photo */}
      <div className="relative">
        <button
          type="button"
          onClick={() =>
            onOpenLightbox(activeImage.src, activeImage.alt, title)
          }
          aria-label={`View larger image of ${title}`}
          className="relative block aspect-[4/3] w-full overflow-hidden bg-white focus-visible:outline-offset-0"
        >
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            width={800}
            height={600}
            className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
              product.id === "gemstones" ? "object-contain p-3" : "object-cover"
            }`}
          />
          <span className="pointer-events-none absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream/95 text-maroon opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
            <Expand className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>

        {/* Subtle thumbnail switcher when multiple clean photos exist */}
        {product.images.length > 1 && (
          <div className="flex items-center justify-center gap-2 border-t border-border-warm bg-cream-soft/60 px-4 py-2.5">
            {product.images.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActiveImgIdx(idx)}
                aria-label={`Show ${img.label} for ${title}`}
                aria-pressed={idx === activeImgIdx}
                className={`relative h-11 w-14 overflow-hidden rounded-lg border-2 bg-white transition-all ${
                  idx === activeImgIdx
                    ? "border-maroon shadow-xs"
                    : "border-gold/35 opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.label}
                  width={56}
                  height={44}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Copy & WhatsApp Enquiry */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          {tag && (
            <span className="inline-block rounded-full border border-gold/40 bg-cream-soft px-3 py-1 text-[11px] font-semibold tracking-wider text-maroon uppercase">
              {tag}
            </span>
          )}
          <h3 className="mt-4 font-serif text-2xl font-semibold text-maroon">
            {title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
            {description}
          </p>
        </div>

        <div className="mt-6 pt-2">
          <a
            href={getWhatsAppUrl(product.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sun-gradient inline-flex w-full items-center justify-between rounded-full px-5 py-2.5 text-sm font-bold text-maroon-deep shadow-xs transition-all hover:shadow-md"
          >
            <span className="inline-flex items-center gap-2">
              <WhatsAppIcon className="h-4 w-4 text-maroon-deep" />
              {t.products.enquireBtn}
            </span>
            <ArrowRight className="h-4 w-4 text-maroon-deep" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function ProductsSection() {
  const { t } = useLanguage();
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    title: string;
  } | null>(null);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox, closeLightbox]);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="border-t border-gold/25 bg-cream-soft/65 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-maroon uppercase">
            {t.products.eyebrow}
          </p>
          <h2
            id="products-heading"
            className="mt-3 font-serif text-3xl font-semibold text-maroon sm:text-4xl lg:text-5xl"
          >
            {t.products.heading}
          </h2>
          <OrnateDivider className="my-5" />
          <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
            {t.products.subtitle}
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {vastuProducts.map((product, index) => (
            <FadeIn key={product.id} delayMs={index * 70}>
              <ProductCard
                product={product}
                onOpenLightbox={(src, alt, title) =>
                  setLightbox({ src, alt, title })
                }
              />
            </FadeIn>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-ink-muted">
          {t.products.note}
        </p>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-maroon-deep/92 p-4 backdrop-blur-sm sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-gold/50 bg-cream shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-maroon text-cream transition-colors hover:bg-maroon-deep"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[4/3] w-full bg-white">
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 768px"
                className="object-contain p-3"
              />
            </div>
            <div className="border-t border-gold/30 bg-cream px-6 py-4">
              <h3 className="font-serif text-xl font-semibold text-maroon">
                {lightbox.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
