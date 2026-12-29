"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryItems } from "@/data/site";
import { OrnateDivider } from "./SunMotif";

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryItems.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const activeItem =
    selectedIndex !== null ? galleryItems[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="border-t border-border-warm bg-cream/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-saffron uppercase">
            Moments &amp; Gatherings
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-maroon sm:text-4xl lg:text-5xl">
            Photo Gallery
          </h2>
          <OrnateDivider className="my-5" />
          <p className="text-base leading-relaxed text-ink-muted">
            Glimpses from the consultation office, workshops, and astrology
            seminar gatherings.
          </p>
        </div>

        {/* Responsive Gallery Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <figure
              key={item.id}
              className="group overflow-hidden rounded-3xl border border-gold/30 bg-ivory shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-cream text-left focus-visible:outline-offset-0"
                aria-label={`View larger photo: ${item.title}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={800}
                  height={600}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-maroon opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
              <figcaption className="px-5 py-4">
                <h3 className="font-serif text-xl font-semibold text-maroon">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-maroon-deep/90 p-4 backdrop-blur-sm sm:p-6"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-gold/40 bg-ivory shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-maroon/85 text-ivory transition-colors hover:bg-maroon"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous / Next Controls */}
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-maroon shadow-md transition-colors hover:bg-ivory"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="absolute top-1/2 right-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-maroon shadow-md transition-colors hover:bg-ivory"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="relative aspect-[4/3] w-full bg-maroon-deep sm:aspect-[16/10]">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>

            <div className="flex flex-col gap-1 border-t border-border-warm bg-ivory px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-serif text-xl font-semibold text-maroon">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-ink-muted">{activeItem.caption}</p>
              </div>
              <span className="text-xs font-medium text-ink-muted">
                {selectedIndex + 1} / {galleryItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
