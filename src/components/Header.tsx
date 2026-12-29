"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { getWhatsAppUrl, navLinks, siteConfig } from "@/data/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Header() {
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

  const whatsappUrl = getWhatsAppUrl();

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-gold/25 bg-ivory/95 shadow-sm backdrop-blur-md"
          : "border-b border-border-warm/70 bg-ivory/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo & Name */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus-visible:rounded-lg"
          aria-label={`${siteConfig.businessName} — Back to top`}
        >
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-ivory ring-1 ring-gold/30 transition-transform duration-300 group-hover:scale-105">
            <Image
              src={siteConfig.logoPath}
              alt={`${siteConfig.businessName} golden sun logo`}
              width={64}
              height={64}
              priority
              className="h-full w-full object-contain p-0.5 mix-blend-multiply"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg font-bold tracking-[0.06em] text-maroon sm:text-xl">
              {siteConfig.businessName}
            </span>
            <span className="text-[11px] font-medium tracking-[0.14em] text-ink-muted uppercase">
              Since {siteConfig.established} · {siteConfig.locationDisplay}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-ink transition-colors hover:text-maroon"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-ivory shadow-sm transition-all hover:bg-maroon-soft hover:shadow-md"
          >
            <WhatsAppIcon className="h-4 w-4 text-gold-light" />
            Book a Consultation
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-warm bg-ivory text-maroon transition-colors hover:bg-cream lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border-warm bg-ivory px-4 pt-3 pb-5 shadow-lg lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-ink transition-colors hover:bg-cream hover:text-maroon"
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
              className="flex w-full items-center justify-center gap-2 rounded-full bg-maroon px-5 py-3 text-sm font-semibold text-ivory shadow-sm transition-colors hover:bg-maroon-soft"
            >
              <WhatsAppIcon className="h-4 w-4 text-gold-light" />
              Book a Consultation
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
