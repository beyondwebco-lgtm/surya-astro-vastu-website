import React from "react";

/**
 * Tasteful geometric sun-and-compass line art inspired by Surya & Vastu.
 */
export function SunCompassMandala({ className = "" }: { className?: string }) {
  const rays = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerTicks = Array.from({ length: 32 }, (_, i) => i * 11.25);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Outer decorative rings */}
      <circle cx="200" cy="200" r="192" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
      <circle cx="200" cy="200" r="176" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="142" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="200" cy="200" r="108" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="68" stroke="currentColor" strokeWidth="1" />

      {/* 32 subtle degree ticks */}
      {innerTicks.map((angle) => (
        <line
          key={`tick-${angle}`}
          x1="200"
          y1="26"
          x2="200"
          y2={angle % 22.5 === 0 ? "38" : "32"}
          stroke="currentColor"
          strokeWidth={angle % 90 === 0 ? "1.6" : "0.8"}
          transform={`rotate(${angle} 200 200)`}
        />
      ))}

      {/* 16 Vastu directional zone rays */}
      {rays.map((angle) => (
        <g key={`ray-${angle}`} transform={`rotate(${angle} 200 200)`}>
          <line x1="200" y1="60" x2="200" y2="142" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.65" />
          <path
            d="M200 36 L207 62 L200 56 L193 62 Z"
            fill="currentColor"
            fillOpacity={angle % 45 === 0 ? "0.45" : "0.22"}
          />
        </g>
      ))}

      {/* Sacred overlapping squares (Vastu Purusha Mandala nod) */}
      <rect
        x="118"
        y="118"
        width="164"
        height="164"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />
      <rect
        x="118"
        y="118"
        width="164"
        height="164"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.55"
        transform="rotate(45 200 200)"
      />

      {/* Inner lotus sun center */}
      <circle cx="200" cy="200" r="34" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="200" cy="200" r="10" fill="currentColor" fillOpacity="0.35" />
    </svg>
  );
}

/**
 * Minimal horizontal ornamental divider with a sun dot motif.
 */
export function OrnateDivider({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const lineColor = light ? "bg-gold-light/40" : "bg-gold/45";
  const accentColor = light ? "text-gold-light" : "text-gold";

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-12 sm:w-16 ${lineColor}`} />
      <svg
        viewBox="0 0 24 24"
        className={`h-4 w-4 ${accentColor}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="12" cy="12" r="4" fill="currentColor" fillOpacity="0.25" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" />
      </svg>
      <span className={`h-px w-12 sm:w-16 ${lineColor}`} />
    </div>
  );
}

/**
 * Clean fallback brand emblem if the logo image is temporarily removed.
 */
export function SuryaBrandMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="28" stroke="#C69A44" strokeWidth="1.5" strokeDasharray="2 3" />
      <circle cx="32" cy="32" r="14" fill="#D97418" fillOpacity="0.18" stroke="#D97418" strokeWidth="2" />
      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={i}
          x1="32"
          y1="8"
          x2="32"
          y2="14"
          stroke="#C69A44"
          strokeWidth="2.2"
          strokeLinecap="round"
          transform={`rotate(${i * 30} 32 32)`}
        />
      ))}
    </svg>
  );
}
