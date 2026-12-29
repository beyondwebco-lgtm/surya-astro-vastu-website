import React from "react";
import { MapPin, Phone, User } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { OrnateDivider, SunCompassMandala } from "./SunMotif";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ContactSection() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-border-warm bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute -right-28 bottom-0 h-96 w-96 text-gold/18">
        <SunCompassMandala className="h-full w-full" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-saffron uppercase">
            Direct Enquiry
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-maroon sm:text-4xl lg:text-5xl">
            Get in Touch
          </h2>
          <OrnateDivider className="my-5" />
          <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
            Reach out by phone or WhatsApp to enquire about Vastu, astrology,
            numerology, or palmistry guidance.
          </p>
        </div>

        {/* Contact Card */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-gold/40 bg-cream/70 shadow-md">
          <div className="grid lg:grid-cols-12">
            {/* Details Column */}
            <div className="space-y-6 p-7 sm:p-10 lg:col-span-7">
              <div>
                <p className="font-serif text-2xl font-bold tracking-wide text-maroon sm:text-3xl">
                  {siteConfig.businessName}
                </p>
                <p className="mt-1 text-sm text-ink-muted">
                  Since {siteConfig.established} · {siteConfig.experienceText}
                </p>
              </div>

              <div className="space-y-4 border-t border-border-warm pt-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-maroon/10 text-maroon">
                    <User className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                      Practitioner
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-ink">
                      {siteConfig.practitioner}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-saffron/12 text-saffron">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                      Location
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-ink">
                      {siteConfig.locationFull}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold/25 text-maroon">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={siteConfig.phoneHref}
                      className="mt-0.5 inline-block text-lg font-semibold text-maroon transition-colors hover:text-saffron"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Column */}
            <div className="maroon-sanctum-bg flex flex-col justify-center gap-4 p-7 text-ivory sm:p-10 lg:col-span-5">
              <h3 className="font-serif text-2xl font-semibold text-ivory">
                Start a Conversation
              </h3>
              <p className="text-sm leading-relaxed text-ivory/80">
                Choose the easiest way to connect directly with{" "}
                {siteConfig.practitioner}.
              </p>

              <div className="mt-2 flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-saffron px-6 py-3.5 text-sm font-semibold text-ivory shadow-sm transition-all hover:bg-saffron-hover"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Message on WhatsApp
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-gold-light/50 bg-ivory/10 px-6 py-3.5 text-sm font-semibold text-ivory transition-all hover:bg-ivory/20"
                >
                  <Phone className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  Call {siteConfig.phoneDisplay}
                </a>
              </div>

              <p className="mt-2 text-xs text-ivory/65">
                {siteConfig.disclaimerNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
