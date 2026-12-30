"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { useLanguage } from "./LanguageContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navItems = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.certificates, href: "#certificates" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.gallery, href: "#gallery" },
    { label: t.nav.contact, href: "#contact" },
  ];

  const whatsappUrl = getWhatsAppUrl();

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-gold/30 bg-cream/95 shadow-sm backdrop-blur-md"
          : "border-b border-border-warm/80 bg-cream/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo & Name — approved logo kept intact */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-3 focus-visible:rounded-lg"
          aria-label={`${siteConfig.businessName} — Back to top`}
        >
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-cream ring-1 ring-gold/45">
            <Image
              src={siteConfig.logoPath}
              alt={`${siteConfig.businessName} logo`}
              width={64}
              height={64}
              priority
              className="h-full w-full object-contain p-0.5 mix-blend-multiply"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-base font-bold tracking-[0.06em] text-maroon sm:text-xl">
              {siteConfig.businessName}
            </span>
            <span className="text-[11px] font-medium tracking-[0.12em] text-ink-muted uppercase">
              {t.hero.sinceBadge} · {siteConfig.locationDisplay}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {navItems.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-ink transition-colors hover:text-maroon"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Language Toggle + CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <div
            className="inline-flex items-center rounded-full border border-gold/50 bg-cream-soft p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-full px-3 py-1 transition-colors ${
                lang === "en"
                  ? "bg-maroon text-cream"
                  : "text-maroon hover:bg-gold-pale/60"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("te")}
              aria-pressed={lang === "te"}
              className={`rounded-full px-3 py-1 transition-colors ${
                lang === "te"
                  ? "bg-maroon text-cream"
                  : "text-maroon hover:bg-gold-pale/60"
              }`}
            >
              తె
            </button>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sun-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-maroon-deep shadow-sm transition-all hover:shadow-md"
          >
            <WhatsAppIcon className="h-4 w-4 text-maroon-deep" />
            {t.nav.bookCta}
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <div
            className="inline-flex items-center rounded-full border border-gold/50 bg-cream-soft p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === "en" ? "bg-maroon text-cream" : "text-maroon"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("te")}
              aria-pressed={lang === "te"}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === "te" ? "bg-maroon text-cream" : "text-maroon"
              }`}
            >
              తె
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gold/45 bg-cream text-maroon transition-colors hover:bg-cream-soft"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-gold/30 bg-cream px-4 pt-3 pb-5 shadow-lg lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            {navItems.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-ink transition-colors hover:bg-cream-soft hover:text-maroon"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 border-t border-border-warm pt-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-sun-gradient flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-maroon-deep shadow-sm"
            >
              <WhatsAppIcon className="h-4 w-4 text-maroon-deep" />
              {t.nav.bookCta}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
