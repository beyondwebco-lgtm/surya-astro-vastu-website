"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  galleryItems,
  gallerySections,
  type GalleryCategoryId,
} from "@/data/site";
import { OrnateDivider } from "./SunMotif";

type FilterValue = "all" | GalleryCategoryId;

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeFilter === "all") return galleryItems;
    return galleryItems.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const sectionsToRender = useMemo(() => {
    if (activeFilter === "all") return gallerySections;
    return gallerySections.filter((section) => section.id === activeFilter);
  }, [activeFilter]);

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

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

  const handleFilterChange = (filter: FilterValue) => {
    setActiveFilter(filter);
    setSelectedIndex(null);
  };

  const activeItem =
    selectedIndex !== null ? visibleItems[selectedIndex] ?? null : null;

  return (
    <section
      id="gallery"
      className="border-t border-border-warm bg-cream/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-saffron uppercase">
            Moments &amp; Highlights
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-maroon sm:text-4xl lg:text-5xl">
            Photo Gallery
          </h2>
          <OrnateDivider className="my-5" />
          <p className="text-base leading-relaxed text-ink-muted">
            Explore photographs from consultations, award recognitions, and
            astrology &amp; Vastu seminars.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Gallery categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === "all"}
            onClick={() => handleFilterChange("all")}
            className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase transition-all sm:text-sm ${
              activeFilter === "all"
                ? "bg-maroon text-ivory shadow-sm"
                : "border border-gold/40 bg-ivory text-maroon hover:border-saffron hover:bg-cream"
            }`}
          >
            All Photos ({galleryItems.length})
          </button>

          {gallerySections.map((section) => {
            const count = galleryItems.filter(
              (item) => item.category === section.id
            ).length;
            const isSelected = activeFilter === section.id;

            return (
              <button
                key={section.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleFilterChange(section.id)}
                className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase transition-all sm:text-sm ${
                  isSelected
                    ? "bg-maroon text-ivory shadow-sm"
                    : "border border-gold/40 bg-ivory text-maroon hover:border-saffron hover:bg-cream"
                }`}
              >
                {section.title} ({count})
              </button>
            );
          })}
        </div>

        {/* Categorized Gallery Sections */}
        <div className="mt-14 space-y-16">
          {sectionsToRender.map((section) => {
            const sectionItems = visibleItems.filter(
              (item) => item.category === section.id
            );

            return (
              <div key={section.id}>
                {/* Subsection Header */}
                <div className="mb-7 flex flex-col justify-between gap-2 border-b border-gold/35 pb-4 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-maroon sm:text-3xl">
                      {section.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">
                      {section.subtitle}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold tracking-widest text-saffron uppercase">
                    {sectionItems.length}{" "}
                    {sectionItems.length === 1 ? "Photo" : "Photos"}
                  </span>
                </div>

                {/* Cards Grid */}
                <div
                  className={`grid gap-6 sm:grid-cols-2 ${
                    sectionItems.length === 2
                      ? "lg:grid-cols-2"
                      : "lg:grid-cols-3"
                  }`}
                >
                  {sectionItems.map((item) => {
                    const modalIndex = visibleItems.findIndex(
                      (v) => v.id === item.id
                    );

                    return (
                      <figure
                        key={item.id}
                        className="group overflow-hidden rounded-3xl border border-gold/30 bg-ivory shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedIndex(modalIndex)}
                          className="relative block aspect-[4/3] w-full overflow-hidden bg-cream text-left focus-visible:outline-offset-0"
                          aria-label={`View larger photo: ${item.title}`}
                        >
                          <Image
                            src={item.src}
                            alt={item.alt}
                            width={960}
                            height={720}
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-maroon opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                            <Expand className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </button>
                        <figcaption className="px-5 py-4">
                          <h4 className="font-serif text-xl font-semibold text-maroon">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                            {item.caption}
                          </p>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </div>
            );
          })}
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
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-maroon/85 text-ivory transition-colors hover:bg-maroon"
            >
              <X className="h-5 w-5" />
            </button>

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
                {selectedIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
