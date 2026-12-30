"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Expand, X } from "lucide-react";
import {
  braceletItems,
  gemstoneItems,
  getWhatsAppUrl,
  vastuProducts,
  type ProductCategoryId,
  type ProductItem,
} from "@/data/site";
import { FadeIn } from "./FadeIn";
import { useLanguage } from "./LanguageContext";
import { OrnateDivider } from "./SunMotif";
import { WhatsAppIcon } from "./WhatsAppIcon";

type TabValue = "all" | ProductCategoryId;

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

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          {tag && (
            <span className="inline-block rounded-full border border-gold/40 bg-cream-soft px-3 py-1 text-[11px] font-semibold tracking-wider text-maroon uppercase">
              {tag}
            </span>
          )}
          <h4 className="mt-4 font-serif text-2xl font-semibold text-maroon">
            {title}
          </h4>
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

/**
 * Clean SVG circular beaded bracelet visual matching each stone's palette.
 */
function BraceletSwatch({ colors }: { colors: string[] }) {
  const beadCount = 14;
  const radius = 38;
  const center = 52;

  return (
    <svg
      viewBox="0 0 104 104"
      className="h-24 w-24 drop-shadow-sm"
      aria-hidden="true"
    >
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke="#d4a64a"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      {Array.from({ length: beadCount }, (_, i) => {
        const angle = (i / beadCount) * Math.PI * 2;
        const x = center + Math.cos(angle) * radius;
        const y = center + Math.sin(angle) * radius;
        const fill = colors[i % colors.length];
        return (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r={8.2}
              fill={fill}
              stroke="#2b1a17"
              strokeOpacity="0.18"
              strokeWidth="0.7"
            />
            <circle
              cx={x - 2.4}
              cy={y - 2.4}
              r={2.2}
              fill="#ffffff"
              fillOpacity="0.48"
            />
          </g>
        );
      })}
    </svg>
  );
}

export function ProductsSection() {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabValue>("all");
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

  const showVastu = activeTab === "all" || activeTab === "vastu-items";
  const showGemstones = activeTab === "all" || activeTab === "gemstones";
  const showBracelets = activeTab === "all" || activeTab === "bracelets";

  const tabs: { id: TabValue; label: string }[] = [
    { id: "all", label: t.products.tabs.all },
    { id: "vastu-items", label: t.products.tabs.vastuItems },
    { id: "gemstones", label: t.products.tabs.gemstones },
    { id: "bracelets", label: t.products.tabs.bracelets },
  ];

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

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Product categories"
        >
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase transition-all sm:text-sm ${
                  isSelected
                    ? "bg-maroon text-cream shadow-sm"
                    : "border border-gold/45 bg-cream text-maroon hover:border-gold hover:bg-gold-pale/60"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-14 space-y-16">
          {/* Category 1: Vastu Items */}
          {showVastu && (
            <div>
              <div className="mb-7 flex flex-col justify-between gap-2 border-b border-gold/40 pb-4 sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-maroon sm:text-3xl">
                    {t.products.subheadings.vastuItems.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    {t.products.subheadings.vastuItems.subtitle}
                  </p>
                </div>
                <span className="text-xs font-semibold tracking-widest text-maroon uppercase">
                  {vastuProducts.length} Items
                </span>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {vastuProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpenLightbox={(src, alt, title) =>
                      setLightbox({ src, alt, title })
                    }
                  />
                ))}
              </div>
            </div>
          )}

          {/* Category 2: Gemstones (Navratna & Upratna) */}
          {showGemstones && (
            <div>
              <div className="mb-7 flex flex-col justify-between gap-2 border-b border-gold/40 pb-4 sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-maroon sm:text-3xl">
                    {t.products.subheadings.gemstones.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    {t.products.subheadings.gemstones.subtitle}
                  </p>
                </div>
                <span className="text-xs font-semibold tracking-widest text-maroon uppercase">
                  {gemstoneItems.length} Stones
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {gemstoneItems.map((stone) => (
                  <article
                    key={stone.id}
                    className="group flex flex-col items-center rounded-3xl border border-gold/40 bg-cream p-6 text-center shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-md"
                  >
                    <div
                      className="flex h-22 w-22 items-center justify-center rounded-full border-2 border-gold/30 bg-cream-soft shadow-inner"
                      aria-hidden="true"
                    >
                      <span
                        className="h-14 w-16 rounded-[46%_54%_50%_50%/54%_48%_52%_46%] shadow-md transition-transform duration-300 group-hover:scale-105"
                        style={{
                          background: stone.gradient,
                          boxShadow: `0 8px 18px -6px ${stone.ringColor}66`,
                        }}
                      />
                    </div>
                    <p className="mt-4 text-xs font-semibold tracking-wider text-ink-muted uppercase">
                      {lang === "te" ? stone.indianName : stone.name}
                    </p>
                    <h4 className="mt-1 font-serif text-2xl font-semibold text-maroon">
                      {lang === "te" ? stone.teName : stone.indianName}
                    </h4>
                    <p className="mt-1 text-[11px] text-ink-muted">
                      {t.products.representativeLabel}
                    </p>

                    <a
                      href={getWhatsAppUrl(stone.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-maroon/25 bg-cream-soft px-4 py-2 text-xs font-bold text-maroon-deep transition-all hover:border-orange hover:bg-orange"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      {t.products.enquireBtn}
                    </a>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Category 3: Crystal Bracelets */}
          {showBracelets && (
            <div>
              <div className="mb-7 flex flex-col justify-between gap-2 border-b border-gold/40 pb-4 sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-maroon sm:text-3xl">
                    {t.products.subheadings.bracelets.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    {t.products.subheadings.bracelets.subtitle}
                  </p>
                </div>
                <span className="text-xs font-semibold tracking-widest text-maroon uppercase">
                  {braceletItems.length} Bracelets
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {braceletItems.map((bracelet) => (
                  <article
                    key={bracelet.id}
                    className="group flex flex-col items-center rounded-3xl border border-gold/40 bg-cream p-6 text-center shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-md"
                  >
                    <div className="flex h-24 w-24 items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <BraceletSwatch colors={bracelet.beadColors} />
                    </div>
                    <h4 className="mt-3 font-serif text-xl font-semibold text-maroon">
                      {lang === "te" ? bracelet.teName : bracelet.name}
                    </h4>
                    <p className="mt-1 text-[11px] text-ink-muted">
                      {t.products.representativeLabel}
                    </p>

                    <a
                      href={getWhatsAppUrl(bracelet.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-maroon/25 bg-cream-soft px-4 py-2 text-xs font-bold text-maroon-deep transition-all hover:border-orange hover:bg-orange"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      {t.products.enquireBtn}
                    </a>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>

        <p className="mt-10 text-center text-xs text-ink-muted">
          {t.products.note}
        </p>
      </div>

      {/* Lightbox for real product photos */}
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
