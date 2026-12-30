"use client";

import React from "react";
import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { services, siteConfig } from "@/data/site";
import { useLanguage } from "./LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const navItems = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.certificates, href: "#certificates" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.gallery, href: "#gallery" },
    { label: t.nav.faq, href: "#faq" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <footer className="border-t border-gold/25 bg-maroon-deep text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column — approved logo unchanged inside cream frame */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-gold/50 bg-cream p-1 shadow-xs">
                <Image
                  src={siteConfig.logoPath}
                  alt={`${siteConfig.businessName} logo`}
                  width={56}
                  height={56}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-bold tracking-wide text-gold-light">
                  {siteConfig.businessName}
                </p>
                <p className="text-xs text-cream/70">{t.hero.sinceBadge}</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/78">
              {t.footer.description}
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-gold-light uppercase">
              {t.footer.navHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navItems.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream/80 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-gold-light uppercase">
              {t.footer.servicesHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-cream/80 transition-colors hover:text-gold-light"
                  >
                    {t.services.items[service.id]?.name || service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-gold-light uppercase">
              {t.footer.contactHeading}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-light"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.phoneHref}
                  className="transition-colors hover:text-gold-light"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-light"
                  aria-hidden="true"
                />
                <span>{siteConfig.locationFull}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cream/15 pt-7 text-center text-xs text-cream/70 sm:flex-row sm:text-left">
          <p>
            © {currentYear} {siteConfig.businessName}. {t.footer.rights}
          </p>
          <p>{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
