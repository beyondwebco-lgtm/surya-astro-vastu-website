import React from "react";
import {
  ArrowRight,
  Compass,
  Grid2X2,
  Hand,
  Hash,
  Sparkles,
  Sun,
} from "lucide-react";
import { getWhatsAppUrl, services, type ServiceIconKey } from "@/data/site";
import { OrnateDivider } from "./SunMotif";
import { WhatsAppIcon } from "./WhatsAppIcon";

function ServiceIcon({ icon }: { icon: ServiceIconKey }) {
  const iconClass = "h-6 w-6";
  switch (icon) {
    case "sun":
      return <Sun className={iconClass} aria-hidden="true" />;
    case "compass":
      return <Compass className={iconClass} aria-hidden="true" />;
    case "grid":
      return <Grid2X2 className={iconClass} aria-hidden="true" />;
    case "hash":
      return <Hash className={iconClass} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case "hand":
      return <Hand className={iconClass} aria-hidden="true" />;
  }
}

const cardStyles = [
  "bg-ivory border-gold/35 hover:border-saffron/60",
  "bg-cream/65 border-maroon/15 hover:border-gold",
  "bg-ivory border-gold/35 hover:border-maroon/40",
  "bg-cream/65 border-saffron/25 hover:border-saffron/60",
  "bg-ivory border-maroon/15 hover:border-gold",
  "bg-cream/65 border-gold/35 hover:border-saffron/60",
];

const iconBadgeStyles = [
  "bg-saffron/12 text-saffron ring-saffron/25",
  "bg-maroon/10 text-maroon ring-maroon/20",
  "bg-gold/20 text-maroon ring-gold/40",
  "bg-saffron/12 text-saffron ring-saffron/25",
  "bg-maroon/10 text-maroon ring-maroon/20",
  "bg-gold/20 text-maroon ring-gold/40",
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative border-y border-border-warm bg-cream/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-saffron uppercase">
            Traditional Guidance
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-maroon sm:text-4xl lg:text-5xl">
            Our Services
          </h2>
          <OrnateDivider className="my-5" />
          <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
            Six traditional areas of Vastu and astrology offered for thoughtful,
            personal guidance.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.id}
              className={`group flex h-full flex-col justify-between rounded-3xl border p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${cardStyles[index % cardStyles.length]}`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`flex h-13 w-13 items-center justify-center rounded-2xl ring-1 transition-transform duration-300 group-hover:scale-105 ${iconBadgeStyles[index % iconBadgeStyles.length]}`}
                  >
                    <ServiceIcon icon={service.icon} />
                  </span>
                  <span className="rounded-full bg-gold-pale/70 px-3 py-1 text-[11px] font-semibold tracking-wider text-maroon/85 uppercase">
                    {service.accentTag}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-2xl font-semibold text-maroon">
                  {service.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-1.5 border-t border-border-warm/80 pt-4">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-ink/85"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-gold"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <a
                  href={getWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-between rounded-full border border-maroon/20 bg-ivory px-4 py-2.5 text-sm font-semibold text-maroon transition-all hover:border-maroon hover:bg-maroon hover:text-ivory"
                >
                  <span className="inline-flex items-center gap-2">
                    <WhatsAppIcon className="h-4 w-4" />
                    Enquire Now
                  </span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
