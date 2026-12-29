import React from "react";
import Image from "next/image";
import { Calendar, Clock, MapPin } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { OrnateDivider } from "./SunMotif";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function AboutSection() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section
      id="about"
      className="relative bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Practitioner / Office Photo */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              {/* Decorative offset frame */}
              <div
                className="absolute -right-3 -bottom-3 h-full w-full rounded-3xl border-2 border-gold/40 bg-cream sm:-right-4 sm:-bottom-4"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-cream shadow-lg">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={siteConfig.practitionerPhotoPath}
                    alt={siteConfig.practitionerPhotoAlt}
                    width={960}
                    height={720}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-gold/25 bg-ivory px-5 py-3.5">
                  <div>
                    <p className="font-serif text-lg font-semibold text-maroon">
                      {siteConfig.practitioner}
                    </p>
                    <p className="text-xs tracking-wider text-ink-muted uppercase">
                      {siteConfig.businessName}
                    </p>
                  </div>
                  <span className="rounded-full bg-gold-pale px-3 py-1 text-xs font-semibold text-maroon">
                    Est. {siteConfig.established}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-saffron uppercase">
              About the Consultancy
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-semibold text-maroon sm:text-4xl">
              Meet {siteConfig.practitioner}
            </h2>
            <OrnateDivider className="my-5 justify-start!" />

            <p className="text-base leading-relaxed text-ink sm:text-lg">
              Surya Astro Vastu offers guidance in Vastu, astrology, numerology
              and palmistry. With seven years of experience in Vastu and
              astrology, Chittoory Shanmukyeshu helps clients explore
              traditional approaches to their spaces and personal questions.
            </p>

            {/* Key Facts */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border-warm bg-cream/70 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-maroon/10 text-maroon">
                    <Calendar className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-serif text-2xl font-bold text-maroon">
                      Since {siteConfig.established}
                    </p>
                    <p className="text-xs text-ink-muted">Established</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border-warm bg-cream/70 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron/12 text-saffron">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-serif text-2xl font-bold text-maroon">
                      {siteConfig.experienceYears} Years
                    </p>
                    <p className="text-xs text-ink-muted">
                      Vastu &amp; Astrology Experience
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-sm text-ink-muted">
              <MapPin className="h-4 w-4 text-saffron" aria-hidden="true" />
              <span>Based in {siteConfig.locationFull}</span>
            </div>

            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-saffron px-7 py-3.5 text-sm font-semibold text-ivory shadow-sm transition-all hover:bg-saffron-hover hover:shadow-md"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Speak with Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
