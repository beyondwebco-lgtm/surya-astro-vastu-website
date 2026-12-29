"use client";

import React, { useState } from "react";
import { OrnateDivider } from "./SunMotif";

/**
 * Optional 16-Zone Vastu Wheel component.
 * IMPORTANT: Keep SHOW_VASTU_WHEEL_PREVIEW set to false until the client
 * reviews and approves the exact zone descriptions, elements, and uses.
 */
export const SHOW_VASTU_WHEEL_PREVIEW = false;

export interface VastuZoneItem {
  code: string;
  label: string;
  element: string;
  summary: string;
}

export const defaultVastuZones: VastuZoneItem[] = [
  "N",
  "NNE",
  "NE",
  "ENE",
  "E",
  "ESE",
  "SE",
  "SSE",
  "S",
  "SSW",
  "SW",
  "WSW",
  "W",
  "WNW",
  "NW",
  "NNW",
].map((code) => ({
  code,
  label: `${code} Zone`,
  element: "Pending client review",
  summary:
    "Zone description, element, and room-use guidance will be added after client review and approval.",
}));

export function VastuWheel16({
  zones = defaultVastuZones,
  preview = SHOW_VASTU_WHEEL_PREVIEW,
}: {
  zones?: VastuZoneItem[];
  preview?: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!preview) {
    return null;
  }

  const active = zones[activeIdx] ?? zones[0];
  const radius = 148;
  const center = 190;

  return (
    <section
      aria-labelledby="vastu-wheel-heading"
      className="border-t border-gold/25 bg-cream-soft/70 py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full border border-gold/50 bg-cream px-3 py-1 text-xs font-semibold tracking-wider text-maroon uppercase">
            Preview Only
          </span>
          <h2
            id="vastu-wheel-heading"
            className="mt-3 font-serif text-3xl font-semibold text-maroon sm:text-4xl"
          >
            16-Zone Vastu Wheel
          </h2>
          <OrnateDivider className="my-4" />
        </div>

        <div className="mt-10 grid items-center gap-8 md:grid-cols-2">
          <div className="flex justify-center">
            <svg
              viewBox="0 0 380 380"
              className="w-full max-w-[360px]"
              role="group"
              aria-label="Interactive 16-zone Vastu directional wheel"
            >
              <circle
                cx={center}
                cy={center}
                r={175}
                fill="#FFF8EE"
                stroke="#D4A64A"
                strokeWidth="2"
              />
              <circle
                cx={center}
                cy={center}
                r={70}
                fill="#4A1020"
                stroke="#D4A64A"
                strokeWidth="1.5"
              />
              <text
                x={center}
                y={center + 5}
                textAnchor="middle"
                fill="#E8CB84"
                fontSize="13"
                fontWeight="600"
              >
                {active.code}
              </text>

              {zones.map((zone, idx) => {
                const angleDeg = idx * 22.5 - 90;
                const angleRad = (angleDeg * Math.PI) / 180;
                const x = center + Math.cos(angleRad) * (radius - 22);
                const y = center + Math.sin(angleRad) * (radius - 22);
                const isActive = idx === activeIdx;

                return (
                  <g
                    key={zone.code}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${zone.label}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIdx(idx);
                      } else if (e.key === "ArrowRight") {
                        setActiveIdx((idx + 1) % zones.length);
                      } else if (e.key === "ArrowLeft") {
                        setActiveIdx((idx - 1 + zones.length) % zones.length);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={isActive ? 21 : 17}
                      fill={isActive ? "#E8750A" : "#F7ECDA"}
                      stroke={isActive ? "#4A1020" : "#D4A64A"}
                      strokeWidth={isActive ? "2" : "1"}
                    />
                    <text
                      x={x}
                      y={y + 4}
                      textAnchor="middle"
                      fill={isActive ? "#2A0912" : "#4A1020"}
                      fontSize="10"
                      fontWeight="700"
                    >
                      {zone.code}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="rounded-3xl border border-gold/45 bg-cream p-6 shadow-xs">
            <p className="text-xs font-semibold tracking-[0.16em] text-maroon uppercase">
              Selected Zone
            </p>
            <h3 className="mt-2 font-serif text-3xl font-semibold text-maroon">
              {active.label}
            </h3>
            <p className="mt-2 text-xs font-semibold text-ink-muted uppercase">
              Element: {active.element}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink">
              {active.summary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
