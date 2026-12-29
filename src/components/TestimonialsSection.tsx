import React from "react";
import { OrnateDivider } from "./SunMotif";

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  location?: string;
}

/**
 * Reusable testimonials section.
 * Intentionally stays empty and hidden until real client testimonials
 * and explicit permission to publish them are supplied.
 */
export const approvedTestimonials: TestimonialItem[] = [];

export function TestimonialsSection({
  items = approvedTestimonials,
}: {
  items?: TestimonialItem[];
}) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-t border-gold/25 bg-cream py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="testimonials-heading"
            className="font-serif text-3xl font-semibold text-maroon sm:text-4xl"
          >
            Client Experiences
          </h2>
          <OrnateDivider className="my-5" />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <blockquote
              key={item.id}
              className="rounded-3xl border border-gold/40 bg-cream-soft/65 p-6 shadow-xs"
            >
              <p className="text-sm leading-relaxed text-ink">
                “{item.quote}”
              </p>
              <footer className="mt-4 text-xs font-semibold text-maroon">
                — {item.author}
                {item.location ? `, ${item.location}` : ""}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
