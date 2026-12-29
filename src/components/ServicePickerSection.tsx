"use client";

import React, { useState } from "react";
import { Briefcase, Compass, Heart, Home } from "lucide-react";
import { getWhatsAppUrl, services } from "@/data/site";
import { useLanguage } from "./LanguageContext";
import { OrnateDivider } from "./SunMotif";
import { WhatsAppIcon } from "./WhatsAppIcon";

function TopicIcon({ id }: { id: string }) {
  const cls = "h-5 w-5";
  switch (id) {
    case "home":
      return <Home className={cls} aria-hidden="true" />;
    case "business":
      return <Briefcase className={cls} aria-hidden="true" />;
    case "marriage":
      return <Heart className={cls} aria-hidden="true" />;
    case "career":
      return <Compass className={cls} aria-hidden="true" />;
    default:
      return <Compass className={cls} aria-hidden="true" />;
  }
}

export function ServicePickerSection() {
  const { t } = useLanguage();
  const topics = t.picker.topics;

  const [selectedTopicId, setSelectedTopicId] = useState<string>(topics[0].id);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    topics[0].suggestedServiceId
  );

  const activeTopic =
    topics.find((item) => item.id === selectedTopicId) ?? topics[0];

  const activeService =
    services.find((s) => s.id === selectedServiceId) ?? services[0];

  const activeServiceLocalized =
    t.services.items[activeService.id]?.name || activeService.name;

  const handleTopicSelect = (topicId: string) => {
    setSelectedTopicId(topicId);
    const topic = topics.find((item) => item.id === topicId);
    if (topic) {
      setSelectedServiceId(topic.suggestedServiceId);
    }
  };

  const waMessage = `Hello, I would like to discuss ${activeTopic.label} guidance, starting with ${activeService.name}.`;

  return (
    <section
      aria-labelledby="service-picker-heading"
      className="bg-cream-soft/75 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-maroon uppercase">
            {t.picker.eyebrow}
          </p>
          <h2
            id="service-picker-heading"
            className="mt-3 font-serif text-3xl font-semibold text-maroon sm:text-4xl"
          >
            {t.picker.heading}
          </h2>
          <OrnateDivider className="my-4" />
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {t.picker.subtitle}
          </p>
        </div>

        <div className="mt-9 rounded-3xl border border-gold/45 bg-cream p-6 shadow-sm sm:p-8">
          <p className="text-center text-xs font-semibold tracking-[0.16em] text-ink-muted uppercase">
            {t.picker.topicPrompt}
          </p>

          {/* Topic Selection Buttons */}
          <div
            className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4"
            role="radiogroup"
            aria-label={t.picker.topicPrompt}
          >
            {topics.map((topic) => {
              const isActive = topic.id === activeTopic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  onClick={() => handleTopicSelect(topic.id)}
                  className={`flex flex-col items-center justify-center gap-2 rounded-2xl border px-4 py-4 text-sm font-semibold transition-all ${
                    isActive
                      ? "border-maroon bg-maroon text-cream shadow-sm"
                      : "border-gold/40 bg-cream-soft/60 text-maroon hover:border-gold hover:bg-cream"
                  }`}
                >
                  <span className={isActive ? "text-gold-light" : "text-maroon"}>
                    <TopicIcon id={topic.id} />
                  </span>
                  <span>{topic.label}</span>
                </button>
              );
            })}
          </div>

          {/* Suggested Starting Point Panel */}
          <div className="mt-6 rounded-2xl border border-gold/35 bg-cream-soft/70 p-5 sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold tracking-[0.14em] text-maroon uppercase">
                  {t.picker.suggestedLabel}
                </p>
                <p className="font-serif text-2xl font-semibold text-maroon">
                  {activeServiceLocalized}
                </p>
                <p className="max-w-lg text-sm leading-relaxed text-ink-muted">
                  {activeTopic.note}
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:w-64">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-maroon">
                    {t.picker.changeServiceLabel}
                  </span>
                  <select
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="rounded-xl border border-gold/55 bg-cream px-3 py-2.5 text-sm font-medium text-ink focus:border-maroon"
                  >
                    {services.map((service) => (
                      <option key={service.id} value={service.id}>
                        {t.services.items[service.id]?.name || service.name}
                      </option>
                    ))}
                  </select>
                </label>

                <a
                  href={getWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sun-gradient inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-maroon-deep shadow-xs transition-all hover:shadow-md"
                >
                  <WhatsAppIcon className="h-4 w-4 text-maroon-deep" />
                  {t.picker.cta}
                </a>
              </div>
            </div>

            <p className="mt-4 border-t border-border-warm pt-3 text-xs text-ink-muted">
              {t.picker.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
