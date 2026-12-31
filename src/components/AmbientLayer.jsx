import React from "react";

/**
 * Six delicate single-stroke fine-line SVG butterflies modeled directly after
 * the user's fine-line reference sheet (#1 Dreamer, #3 Freedom, #4 Balance,
 * #7 Together pair, #10 Hope, #11 Magic).
 */
export function FineLineButterfly({
  variant = "balance",
  color = "#C9A96E",
  className = "w-10 h-10",
  flap = true,
}) {
  const wingClass = flap ? "wing-flap" : "";

  if (variant === "dreamer") {
    // #1 Dreamer: side-profile butterfly with vertical dot line & 4-point sparkles
    return (
      <svg viewBox="0 0 64 72" fill="none" className={className} aria-hidden="true">
        <g stroke={color} strokeWidth="0.72" strokeLinecap="round" strokeLinejoin="round">
          <g className={wingClass} style={{ transformOrigin: "30px 30px" }}>
            <path d="M30 28C28 14 38 6 42 12C45 17 41 28 32 31" />
            <path d="M32 31C42 29 49 34 46 41C44 45 36 42 32 34" />
            <path d="M34 15C38 19 37 25 32 29" strokeWidth="0.48" strokeOpacity="0.68" />
          </g>
          <path d="M32 35C28 30 26 25 25 22" strokeWidth="0.82" />
          <path d="M25 22C23 18 20 17 18 18" strokeWidth="0.52" />
          <path d="M25 22C24 16 25 13 27 12" strokeWidth="0.52" />
          {/* Delicate dot trail & 4-point sparkles */}
          <path d="M30 40V58" strokeDasharray="1.5 4" strokeOpacity="0.65" strokeWidth="0.58" />
          <path d="M30 60L31.2 63L34 64L31.2 65L30 68L28.8 65L26 64L28.8 63Z" fill={color} fillOpacity="0.42" strokeWidth="0.42" />
          <path d="M14 29L15 31.2L17 32L15 32.8L14 35L13 32.8L11 32L13 31.2Z" strokeWidth="0.52" />
          <path d="M46 47L46.8 48.6L48.5 49.4L46.8 50.2L46 51.8L45.2 50.2L43.5 49.4L45.2 48.6Z" strokeWidth="0.45" />
          <circle cx="20" cy="24" r="0.8" fill={color} stroke="none" />
        </g>
      </svg>
    );
  }

  if (variant === "freedom") {
    // #3 Freedom: side-profile butterfly trailing a dainty dotted loop curve
    return (
      <svg viewBox="0 0 68 78" fill="none" className={className} aria-hidden="true">
        <g stroke={color} strokeWidth="0.72" strokeLinecap="round" strokeLinejoin="round">
          <g className={wingClass} style={{ transformOrigin: "38px 25px" }}>
            <path d="M38 24C35 11 45 4 49 10C52 15 48 25 40 27" />
            <path d="M40 27C49 26 55 31 52 37C50 41 42 38 39 31" />
            <path d="M42 12C45 16 44 21 40 25" strokeWidth="0.46" strokeOpacity="0.68" />
          </g>
          <path d="M39 32C35 27 33 22 32 19" strokeWidth="0.82" />
          <path d="M32 19C30 15 27 14 25 15" strokeWidth="0.52" />
          <path d="M32 19C31 14 32 11 34 10" strokeWidth="0.52" />
          {/* Dotted flight loop curve */}
          <path
            d="M42 38C45 50 38 62 24 62C12 62 10 50 18 48C26 46 26 58 14 68"
            strokeDasharray="1.8 3.6"
            strokeWidth="0.58"
            strokeOpacity="0.68"
          />
          <path d="M22 21L23 23.2L25 24L23 24.8L22 27L21 24.8L19 24L21 23.2Z" strokeWidth="0.5" />
          <path d="M56 38L56.8 39.6L58.5 40.4L56.8 41.2L56 42.8L55.2 41.2L53.5 40.4L55.2 39.6Z" strokeWidth="0.45" />
        </g>
      </svg>
    );
  }

  if (variant === "together") {
    // #7 Together: delicate pair of butterflies linked by a dotted heart curve
    return (
      <svg viewBox="0 0 74 74" fill="none" className={className} aria-hidden="true">
        <g stroke={color} strokeWidth="0.68" strokeLinecap="round" strokeLinejoin="round">
          {/* Upper larger butterfly */}
          <g className={wingClass} style={{ transformOrigin: "48px 22px" }}>
            <path d="M47 22C39 14 30 14 31 20C32 25 40 26 47 24" />
            <path d="M48 22C54 11 63 9 63 16C63 22 55 25 49 24" />
            <path d="M47 24C41 27 40 33 44 33C47 33 48 29 48 26" />
            <path d="M49 24C54 27 57 32 53 33C50 34 49 30 49 26" />
          </g>
          <path d="M47.5 19L48.5 29" strokeWidth="0.74" />
          {/* Lower smaller butterfly */}
          <g className={wingClass} style={{ transformOrigin: "21px 44px" }}>
            <path d="M20 44C14 39 9 41 11 45C13 48 18 47 20 45" />
            <path d="M22 44C26 37 32 37 32 42C31 46 25 47 22 45" />
            <path d="M20 45C16 48 16 52 19 52C21 52 21 48 21 46" />
            <path d="M22 45C26 47 27 51 24 52C22 52 21 48 21 46" />
          </g>
          {/* Dotted connecting trail with tiny heart */}
          <path
            d="M46 36C44 48 34 59 18 62"
            strokeDasharray="1.8 3.2"
            strokeWidth="0.54"
            strokeOpacity="0.65"
          />
          <path
            d="M43 44C41 42 44 40 45.5 42C47 40 50 42 48 44L45.5 46.5Z"
            strokeWidth="0.52"
          />
          <circle cx="38" cy="34" r="0.7" fill={color} stroke="none" />
        </g>
      </svg>
    );
  }

  if (variant === "hope") {
    // #10 Hope: symmetrical fine-line butterfly with tiny heart above & diamond below
    return (
      <svg viewBox="0 0 64 76" fill="none" className={className} aria-hidden="true">
        <g stroke={color} strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round">
          {/* Tiny open heart above */}
          <path d="M32 13C30 10.5 27 12.5 29.5 15L32 17.4L34.5 15C37 12.5 34 10.5 32 13Z" strokeWidth="0.58" />
          <g className={wingClass} style={{ transformOrigin: "32px 34px" }}>
            <path d="M31 32C25 20 12 16 11 22C10 28 20 34 31 34" />
            <path d="M33 32C39 20 52 16 53 22C54 28 44 34 33 34" />
            <path d="M31 35C23 36 18 44 21 48C25 51 30 45 31 38" />
            <path d="M33 35C41 36 46 44 43 48C39 51 34 45 33 38" />
            <path d="M30 32C24 27 19 24 14 23" strokeWidth="0.46" strokeOpacity="0.62" />
            <path d="M34 32C40 27 45 24 50 23" strokeWidth="0.46" strokeOpacity="0.62" />
          </g>
          <path d="M32 25V44" strokeWidth="0.82" />
          <path d="M32 25C30 22 29 20 28 19.5" strokeWidth="0.5" />
          <path d="M32 25C34 22 35 20 36 19.5" strokeWidth="0.5" />
          <path d="M32 48V60" strokeDasharray="1.5 3" strokeWidth="0.52" strokeOpacity="0.62" />
          <path d="M32 61L33.5 64L32 67L30.5 64Z" strokeWidth="0.55" />
        </g>
      </svg>
    );
  }

  if (variant === "magic") {
    // #11 Magic: graceful tilted profile butterfly with scalloped fine veins & star sparkles
    return (
      <svg viewBox="0 0 64 72" fill="none" className={className} aria-hidden="true">
        <g stroke={color} strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round">
          <g className={wingClass} style={{ transformOrigin: "30px 30px" }}>
            <path d="M29 28C28 13 40 5 44 12C48 18 42 29 31 32" />
            <path d="M31 32C42 28 50 32 48 40C47 46 39 45 32 37" />
            <path d="M33 13C38 17 37 25 32 30" strokeWidth="0.44" strokeOpacity="0.62" />
            <path d="M36 22C41 21 44 23 43 26" strokeWidth="0.42" strokeOpacity="0.52" />
            <path d="M47 43C49 46 51 48 52 50" strokeWidth="0.46" strokeOpacity="0.58" />
          </g>
          <path d="M32 37C27 31 24 25 23 21" strokeWidth="0.82" />
          <path d="M23 21C21 17 18 16 16 17" strokeWidth="0.52" />
          <path d="M23 21C22 15 24 12 26 11" strokeWidth="0.52" />
          <path d="M16 26L17 28L19 29L17 30L16 32L15 30L13 29L15 28Z" fill={color} fillOpacity="0.32" strokeWidth="0.45" />
          <path d="M41 53L41.8 55L44 55.8L41.8 56.6L41 58.6L40.2 56.6L38 55.8L40.2 55Z" strokeWidth="0.45" />
          <circle cx="22" cy="41" r="0.8" fill={color} stroke="none" />
          <circle cx="48" cy="18" r="0.7" fill={color} stroke="none" />
        </g>
      </svg>
    );
  }

  // #4 Balance: minimalist symmetrical fine-line butterfly with subtle vertical axis sparkle
  return (
    <svg viewBox="0 0 64 74" fill="none" className={className} aria-hidden="true">
      <g stroke={color} strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 10V21" strokeWidth="0.48" strokeOpacity="0.58" />
        <circle cx="32" cy="9" r="0.8" fill={color} stroke="none" />
        <g className={wingClass} style={{ transformOrigin: "32px 35px" }}>
          <path d="M31 33C25 21 11 19 10 25C9 31 19 36 31 35" />
          <path d="M33 33C39 21 53 19 54 25C55 31 45 36 33 35" />
          <path d="M31 36C22 38 17 46 21 49C25 51 30 45 31 39" />
          <path d="M33 36C42 38 47 46 43 49C39 51 34 45 33 39" />
          <path d="M29 33C23 28 18 25 14 25" strokeWidth="0.44" strokeOpacity="0.58" />
          <path d="M35 33C41 28 46 25 50 25" strokeWidth="0.44" strokeOpacity="0.58" />
        </g>
        <path d="M32 25V44" strokeWidth="0.82" />
        <path d="M32 25C30 22 29 20 27 19" strokeWidth="0.5" />
        <path d="M32 25C34 22 35 20 37 19" strokeWidth="0.5" />
        <path d="M32 46V60" strokeWidth="0.48" strokeOpacity="0.58" />
        <path d="M32 58L33 60.5L35 61.5L33 62.5L32 65L31 62.5L29 61.5L31 60.5Z" strokeWidth="0.52" />
      </g>
    </svg>
  );
}

/**
 * Six fine-line butterflies gently drifting in the outer left/right margins
 * so center headings and the top-right Khmer/EN toggle stay completely clear.
 */
const BUTTERFLIES = [
  {
    variant: "dreamer",
    side: "left",
    pos: { left: "-18px", top: "24%" },
    size: "w-[72px] h-[80px] sm:w-[88px] sm:h-[96px]",
    color: "#C9A96E",
    duration: "14s",
    delay: "0s",
    dx: "10px",
    dy: "-24px",
    opacity: 0.54,
    anim: "butterfly-drift-a",
  },
  {
    variant: "freedom",
    side: "right",
    pos: { right: "-22px", top: "32%" },
    size: "w-[80px] h-[88px] sm:w-[96px] sm:h-[112px]",
    color: "#7A9AE6",
    duration: "16s",
    delay: "2.4s",
    dx: "-12px",
    dy: "-28px",
    opacity: 0.44,
    anim: "butterfly-drift-b",
  },
  {
    variant: "balance",
    side: "left",
    pos: { left: "-16px", top: "55%" },
    size: "w-[72px] h-[80px] sm:w-[88px] sm:h-[96px]",
    color: "#1E2E4F",
    duration: "18s",
    delay: "5s",
    dx: "12px",
    dy: "-20px",
    opacity: 0.22,
    anim: "butterfly-drift-a",
  },
  {
    variant: "together",
    side: "right",
    pos: { right: "-22px", top: "57%" },
    size: "w-[88px] h-[88px] sm:w-[112px] sm:h-[112px]",
    color: "#C9A96E",
    duration: "19s",
    delay: "1.2s",
    dx: "-10px",
    dy: "-26px",
    opacity: 0.52,
    anim: "butterfly-drift-b",
  },
  {
    variant: "hope",
    side: "left",
    pos: { left: "-14px", top: "76%" },
    size: "w-[64px] h-[80px] sm:w-[80px] sm:h-[96px]",
    color: "#7A9AE6",
    duration: "15s",
    delay: "7s",
    dx: "8px",
    dy: "-22px",
    opacity: 0.4,
    anim: "butterfly-drift-a",
  },
  {
    variant: "magic",
    side: "right",
    pos: { right: "-18px", top: "79%" },
    size: "w-[72px] h-[80px] sm:w-[88px] sm:h-[96px]",
    color: "#1E2E4F",
    duration: "17s",
    delay: "3.8s",
    dx: "-10px",
    dy: "-24px",
    opacity: 0.22,
    anim: "butterfly-drift-b",
  },
];

export default function AmbientLayer({ active }) {
  if (!active) return null;

  return (
    <div
      className="fixed inset-0 z-20 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Ultra-soft drifting ambient mist wisps behind butterflies (zero blur filter) */}
      <div className="mist-drift-slow absolute top-[18%] left-0 w-[200%] h-14 flex opacity-45">
        <div
          className="w-1/2 h-full"
          style={{
            backgroundImage:
              "linear-gradient(90deg, transparent 0%, rgba(250,251,253,0.22) 28%, rgba(179,199,249,0.12) 60%, transparent 100%)",
          }}
        />
        <div
          className="w-1/2 h-full"
          style={{
            backgroundImage:
              "linear-gradient(90deg, transparent 0%, rgba(250,251,253,0.22) 28%, rgba(179,199,249,0.12) 60%, transparent 100%)",
          }}
        />
      </div>

      {/* Subtle fine-line butterflies cruising along left/right margin corridors */}
      {BUTTERFLIES.map((bf) => (
        <div
          key={bf.variant}
          className={`absolute ${bf.anim}`}
          style={{
            ...bf.pos,
            animationDuration: bf.duration,
            animationDelay: bf.delay,
            "--bf-dx": bf.dx,
            "--bf-dy": bf.dy,
            "--bf-opacity": bf.opacity,
          }}
        >
          <FineLineButterfly
            variant={bf.variant}
            color={bf.color}
            className={bf.size}
          />
        </div>
      ))}
    </div>
  );
}
