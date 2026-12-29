"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageContext";
import { OrnateDivider, SunCompassMandala } from "./SunMotif";

function CountUpNumber({
  target,
  start,
}: {
  target: number;
  start: boolean;
}) {
  const [value, setValue] = useState(target);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (!start || animatedRef.current) return;
    animatedRef.current = true;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const duration = 900;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.max(1, Math.round(eased * target)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    setValue(1);
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [start, target]);

  return <>{value}</>;
}

export function WhyChooseSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="maroon-section-bg relative overflow-hidden py-20 text-cream sm:py-24"
    >
      <div
        className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 text-gold/10"
        aria-hidden="true"
      >
        <SunCompassMandala className="h-full w-full" />
      </div>
      <div
        className="pointer-events-none absolute -right-28 -bottom-28 h-96 w-96 text-gold/10"
        aria-hidden="true"
      >
        <SunCompassMandala className="h-full w-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
            {t.whyChoose.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-cream sm:text-4xl lg:text-5xl">
            {t.whyChoose.heading}
          </h2>
          <OrnateDivider className="my-5" light />
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.whyChoose.points.map((point, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-gold/30 bg-cream/[0.06] p-6 backdrop-blur-xs transition-colors hover:border-gold/60 hover:bg-cream/[0.1]"
            >
              <span className="font-serif text-4xl font-bold text-gold-light">
                {point.countTo ? (
                  <>
                    <CountUpNumber target={point.countTo} start={inView} />
                    {point.suffix && (
                      <span className="ml-1 text-lg font-medium text-gold-light/90">
                        {point.suffix.trim()}
                      </span>
                    )}
                  </>
                ) : (
                  point.badge
                )}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-cream">
                {point.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-cream/82">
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
  const { t } = useLanguage();
  const lineRef = useRef<HTMLDivElement>(null);
  const [lineVisible, setLineVisible] = useState(false);

  useEffect(() => {
    const el = lineRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setLineVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLineVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={lineRef}
      className="border-b border-gold/25 bg-cream py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-maroon uppercase">
            {t.steps.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-maroon sm:text-4xl">
            {t.steps.heading}
          </h2>
          <OrnateDivider className="my-5" />
          <p className="text-base text-ink-muted">{t.steps.subtitle}</p>
        </div>

        <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {/* Background track line */}
          <div
            className="pointer-events-none absolute top-9 right-[16%] left-[16%] hidden h-0.5 bg-gold/25 md:block"
            aria-hidden="true"
          >
            {/* Gently filling gold line on scroll */}
            <div
              className="step-line-fill h-full w-full origin-left bg-gradient-to-r from-gold via-orange to-gold transition-transform duration-1000 ease-out"
              style={{ transform: lineVisible ? "scaleX(1)" : "scaleX(0)" }}
            />
          </div>

          {t.steps.items.map((item) => (
            <div
              key={item.number}
              className="relative flex flex-col items-center text-center"
            >
              <span className="relative z-10 flex h-18 w-18 items-center justify-center rounded-full border-2 border-gold bg-cream-soft font-serif text-3xl font-bold text-maroon shadow-xs">
                {item.number}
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
