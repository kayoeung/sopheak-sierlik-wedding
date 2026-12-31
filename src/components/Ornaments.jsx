import React from "react";

/**
 * Delicate butterfly line-art motif inspired by the couple's monogram.
 */
export function ButterflyMotif({ className = "w-8 h-8", color = "#C9A96E" }) {
  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g stroke={color} strokeWidth="0.82" strokeLinecap="round" strokeLinejoin="round">
        {/* Delicate fine-line butterfly wings inspired by reference sheet */}
        <path d="M31 24C25 11 11 9 10 15C9 21 19 27 31 26" />
        <path d="M33 24C39 11 53 9 54 15C55 21 45 27 33 26" />
        <path d="M31 27C22 29 17 37 21 40C25 42 30 36 31 30" />
        <path d="M33 27C42 29 47 37 43 40C39 42 34 36 33 30" />
        <path d="M29 24C23 19 18 16 14 15.5" strokeOpacity="0.65" strokeWidth="0.65" />
        <path d="M35 24C41 19 46 16 50 15.5" strokeOpacity="0.65" strokeWidth="0.65" />
        <path d="M32 16V35" strokeWidth="1.15" />
        <path d="M32 16C30 12 28 10 26 9" strokeWidth="0.7" />
        <path d="M32 16C34 12 36 10 38 9" strokeWidth="0.7" />
        <circle cx="32" cy="43" r="0.9" fill={color} stroke="none" />
      </g>
    </svg>
  );
}

/**
 * Soft botanical olive & blossom sprig for stationery framing.
 */
export function BotanicalSprig({ className = "w-28 h-12", flip = false, dark = false }) {
  const leafStroke = dark ? "#EEF3FE" : "#1E2E4F";
  const leafFill = dark ? "#B3C7F9" : "#B3C7F9";
  return (
    <svg
      viewBox="0 0 120 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      <path
        d="M8 38C30 30 58 21 108 14"
        stroke="#C9A96E"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />
      <path
        d="M28 31C22 23 14 21 11 23C16 28 22 31 28 31Z"
        fill={leafFill}
        fillOpacity={dark ? "0.35" : "0.48"}
        stroke={leafStroke}
        strokeWidth="0.7"
        strokeOpacity="0.4"
      />
      <path
        d="M46 25C44 15 37 10 33 11C34 18 40 23 46 25Z"
        fill={leafFill}
        fillOpacity={dark ? "0.42" : "0.56"}
        stroke={leafStroke}
        strokeWidth="0.7"
        strokeOpacity="0.4"
      />
      <path
        d="M52 24C58 31 66 34 71 32C66 26 59 23 52 24Z"
        fill={leafFill}
        fillOpacity={dark ? "0.32" : "0.44"}
        stroke={leafStroke}
        strokeWidth="0.7"
        strokeOpacity="0.4"
      />
      <path
        d="M72 19C70 11 64 7 60 8C61 14 66 18 72 19Z"
        fill={leafFill}
        fillOpacity={dark ? "0.4" : "0.52"}
        stroke={leafStroke}
        strokeWidth="0.7"
        strokeOpacity="0.4"
      />
      <path
        d="M86 17C92 22 99 24 103 22C98 17 92 16 86 17Z"
        fill={leafFill}
        fillOpacity={dark ? "0.32" : "0.44"}
        stroke={leafStroke}
        strokeWidth="0.7"
        strokeOpacity="0.4"
      />
      <circle cx="96" cy="11" r="2.2" fill="#C9A96E" fillOpacity="0.82" />
      <circle cx="38" cy="36" r="1.9" fill="#C9A96E" fillOpacity="0.65" />
      <circle cx="111" cy="13.5" r="2.6" fill="#EEF3FE" stroke="#C9A96E" strokeWidth="0.85" />
    </svg>
  );
}

/**
 * Cascading top floral vine garland in translucent Periwinkle Blue & Champagne Gold.
 * Adapts the hanging vine framing from the reference invitation to our light blue palette.
 */
export function HangingVineGarland({ className = "w-full h-24", flip = false }) {
  return (
    <svg
      viewBox="0 0 360 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
    >
      {/* Flowing main vine stems */}
      <path
        d="M0 4C48 16 94 12 146 26C198 40 248 22 308 12C332 8 348 5 360 2"
        stroke="#C9A96E"
        strokeWidth="1.2"
        strokeOpacity="0.6"
      />
      {/* Hanging tendrils */}
      <path d="M36 12C34 38 40 62 32 88" stroke="#B3C7F9" strokeWidth="1.05" strokeOpacity="0.65" />
      <path d="M88 16C94 42 84 68 90 96" stroke="#C9A96E" strokeWidth="0.9" strokeOpacity="0.52" />
      <path d="M148 26C144 48 152 64 146 78" stroke="#B3C7F9" strokeWidth="0.9" strokeOpacity="0.5" />
      <path d="M226 28C232 48 224 68 230 86" stroke="#B3C7F9" strokeWidth="0.95" strokeOpacity="0.55" />
      <path d="M286 16C282 40 290 62 284 82" stroke="#C9A96E" strokeWidth="0.9" strokeOpacity="0.48" />
      <path d="M332 8C338 30 330 52 336 72" stroke="#B3C7F9" strokeWidth="1" strokeOpacity="0.58" />

      {/* Soft Periwinkle & Ice Mist leaves along tendrils */}
      <g fill="#B3C7F9" stroke="#1E2E4F" strokeWidth="0.5" strokeOpacity="0.22">
        <path d="M36 22C24 22 18 28 20 34C27 33 33 28 36 22Z" fillOpacity="0.55" />
        <path d="M36 36C48 34 56 39 54 46C46 46 40 42 36 36Z" fillOpacity="0.48" />
        <path d="M36 56C25 56 18 62 20 68C27 67 33 62 36 56Z" fillOpacity="0.42" />
        <path d="M89 28C101 25 109 30 107 37C99 38 93 34 89 28Z" fillOpacity="0.5" />
        <path d="M88 48C76 47 69 53 71 60C79 59 85 55 88 48Z" fillOpacity="0.42" />
        <path d="M89 72C100 71 106 76 104 82C97 82 92 78 89 72Z" fillOpacity="0.35" />
        <path d="M147 38C136 38 130 43 132 49C139 49 144 44 147 38Z" fillOpacity="0.38" />
        <path d="M227 38C239 36 246 42 244 48C236 48 231 44 227 38Z" fillOpacity="0.42" />
        <path d="M228 58C217 59 211 65 213 71C220 70 225 65 228 58Z" fillOpacity="0.36" />
        <path d="M285 30C273 29 266 35 268 41C276 41 282 36 285 30Z" fillOpacity="0.48" />
        <path d="M286 50C298 48 305 53 303 60C295 60 289 56 286 50Z" fillOpacity="0.42" />
        <path d="M334 22C346 21 353 26 351 32C343 32 337 28 334 22Z" fillOpacity="0.52" />
        <path d="M333 42C322 42 316 48 318 54C325 53 330 48 333 42Z" fillOpacity="0.42" />
      </g>

      {/* Delicate pearl white blossoms & champagne gold buds */}
      <g>
        <circle cx="32" cy="88" r="3" fill="#FAFBFD" stroke="#C9A96E" strokeWidth="0.9" />
        <circle cx="90" cy="96" r="2.6" fill="#C9A96E" fillOpacity="0.82" />
        <circle cx="146" cy="78" r="2.2" fill="#EEF3FE" stroke="#C9A96E" strokeWidth="0.7" />
        <circle cx="230" cy="86" r="2.5" fill="#C9A96E" fillOpacity="0.75" />
        <circle cx="284" cy="82" r="2.8" fill="#FAFBFD" stroke="#C9A96E" strokeWidth="0.85" />
        <circle cx="336" cy="72" r="2.4" fill="#EEF3FE" stroke="#B3C7F9" strokeWidth="0.8" />
        <circle cx="62" cy="18" r="2.2" fill="#C9A96E" fillOpacity="0.7" />
        <circle cx="192" cy="28" r="2" fill="#FAFBFD" stroke="#C9A96E" strokeWidth="0.75" />
        <circle cx="258" cy="20" r="2.4" fill="#C9A96E" fillOpacity="0.68" />
      </g>
    </svg>
  );
}

/**
 * Layered corner fern & blossom cluster framing the lower viewport edge.
 * Lightweight inline vector replacing heavy photorealistic ferns.
 */
export function CornerFernSpray({ className = "w-44 h-36", flip = false }) {
  return (
    <svg
      viewBox="0 0 220 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      {/* Back soft Ice Mist silhouette frond */}
      <path
        d="M-8 178C14 134 48 92 98 54"
        stroke="#EEF3FE"
        strokeWidth="1.8"
        strokeOpacity="0.65"
      />
      <g fill="#B3C7F9" fillOpacity="0.34" stroke="#1E2E4F" strokeWidth="0.55" strokeOpacity="0.18">
        <path d="M12 152C6 128 16 106 32 98C34 122 26 142 12 152Z" />
        <path d="M26 138C46 124 68 124 84 136C66 148 44 150 26 138Z" />
        <path d="M36 122C34 98 46 78 62 72C62 94 52 114 36 122Z" />
        <path d="M52 108C74 96 96 98 112 112C92 122 70 122 52 108Z" />
        <path d="M68 86C68 64 80 48 96 44C94 64 84 80 68 86Z" />
      </g>

      {/* Midground Champagne Gold slender eucalyptus branch */}
      <path
        d="M4 180C38 152 84 132 146 118"
        stroke="#C9A96E"
        strokeWidth="1.2"
        strokeOpacity="0.68"
      />
      <g fill="#C9A96E" fillOpacity="0.22" stroke="#C9A96E" strokeWidth="0.7" strokeOpacity="0.55">
        <path d="M34 158C26 140 30 122 44 114C50 132 46 148 34 158Z" />
        <path d="M58 148C70 162 88 168 106 164C94 148 76 142 58 148Z" />
        <path d="M84 136C80 118 90 104 106 100C108 116 100 130 84 136Z" />
        <path d="M112 128C124 140 140 144 156 140C144 128 128 124 112 128Z" />
      </g>

      {/* Foreground translucent Pearl White jasmine blossom cluster */}
      <g>
        <circle cx="28" cy="154" r="10" fill="#FAFBFD" fillOpacity="0.88" stroke="#B3C7F9" strokeWidth="0.9" />
        <circle cx="28" cy="154" r="3" fill="#C9A96E" fillOpacity="0.85" />

        <circle cx="62" cy="144" r="7.5" fill="#EEF3FE" fillOpacity="0.92" stroke="#C9A96E" strokeWidth="0.8" />
        <circle cx="62" cy="144" r="2.2" fill="#C9A96E" fillOpacity="0.8" />

        <circle cx="96" cy="54" r="3.6" fill="#FAFBFD" fillOpacity="0.9" stroke="#C9A96E" strokeWidth="0.9" />
        <circle cx="146" cy="118" r="3.2" fill="#C9A96E" fillOpacity="0.72" />
      </g>
    </svg>
  );
}

/**
 * Horizontal scalloped lace trim divider bridging hero/navy sections and light paper bands.
 * Echoes the horizontal white crochet lace divider from the reference design.
 */
export function ScallopedLaceDivider({
  fill = "#FAFBFD",
  laceColor = "#B3C7F9",
  flip = false,
  className = "w-full",
}) {
  return (
    <div
      className={`relative w-full overflow-hidden leading-none pointer-events-none select-none ${className}`}
      style={flip ? { transform: "scaleY(-1)" } : undefined}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 600 32"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full h-4 sm:h-6"
      >
        <path
          d="M0 32V18C12 18 18 8 30 8C42 8 48 18 60 18C72 18 78 8 90 8C102 8 108 18 120 18C132 18 138 8 150 8C162 8 168 18 180 18C192 8 198 8 210 8C222 8 228 18 240 18C252 18 258 8 270 8C282 8 288 18 300 18C312 18 318 8 330 8C342 8 348 18 360 18C372 18 378 8 390 8C402 8 408 18 420 18C432 18 438 8 450 8C462 8 468 18 480 18C492 18 498 8 510 8C522 8 528 18 540 18C552 18 558 8 570 8C582 8 588 18 600 18V32H0Z"
          fill={fill}
        />
        <path
          d="M0 18C12 18 18 8 30 8C42 8 48 18 60 18C72 18 78 8 90 8C102 8 108 18 120 18C132 18 138 8 150 8C162 8 168 18 180 18C192 18 198 8 210 8C222 8 228 18 240 18C252 18 258 8 270 8C282 8 288 18 300 18C312 18 318 8 330 8C342 8 348 18 360 18C372 18 378 8 390 8C402 8 408 18 420 18C432 18 438 8 450 8C462 8 468 18 480 18C492 18 498 8 510 8C522 8 528 18 540 18C552 18 558 8 570 8C582 8 588 18 600 18"
          stroke={laceColor}
          strokeWidth="1.2"
          strokeOpacity="0.65"
          fill="none"
        />
        {/* Delicate lace eyelets & champagne gold dots */}
        {[30, 90, 150, 210, 270, 330, 390, 450, 510, 570].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="16" r="1.8" fill="#C9A96E" fillOpacity="0.82" />
            <circle cx={cx} cy="3.5" r="1.15" fill={laceColor} fillOpacity="0.72" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Continuous hand-drawn line-art heart loop linking the Groom & Bride,
 * inspired directly by the couple connector on the reference invitation.
 */
export function HeartLineConnector({ className = "w-full max-w-[180px] h-12 mx-auto" }) {
  return (
    <svg
      viewBox="0 0 220 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 34C38 26 70 40 98 30C106 27 109 18 104 13C99 8 92 13 94 21C97 31 110 42 110 42C110 42 126 30 128 19C129 12 122 8 117 13C112 18 115 27 125 30C152 38 184 26 216 34"
        stroke="#C9A96E"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="4" cy="34" r="2.2" fill="#B3C7F9" />
      <circle cx="216" cy="34" r="2.2" fill="#B3C7F9" />
    </svg>
  );
}

/**
 * Bracketed / notched-corner double-border plaque frame inspired by the
 * reference cover's signature guest name plaque.
 */
export function NotchedPlaque({
  children,
  className = "",
  variant = "dark",
}) {
  const isDark = variant === "dark";
  const borderColor = isDark ? "#C9A96E" : "#C9A96E";
  const innerColor = isDark ? "rgba(238,243,254,0.45)" : "rgba(179,199,249,0.75)";
  const bg = isDark
    ? "rgba(20, 32, 56, 0.72)"
    : "linear-gradient(135deg, rgba(238,243,254,0.92), rgba(250,251,253,0.96))";

  return (
    <div
      className={`relative px-6 py-4 backdrop-blur-sm ${className}`}
      style={{
        backgroundColor: isDark ? "#1E2E4F" : "#FAFBFD",
        backgroundImage: bg,
        border: `1px solid ${borderColor}`,
        clipPath:
          "polygon(12px 0%, calc(100% - 12px) 0%, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0% calc(100% - 12px), 0% 12px)",
      }}
    >
      {/* Inner double hairline */}
      <span
        className="pointer-events-none absolute inset-[4px]"
        style={{
          border: `1px solid ${innerColor}`,
          clipPath:
            "polygon(9px 0%, calc(100% - 9px) 0%, 100% 9px, 100% calc(100% - 9px), calc(100% - 9px) 100%, 9px 100%, 0% calc(100% - 9px), 0% 9px)",
        }}
        aria-hidden="true"
      />
      {/* Corner accent diamonds */}
      <span className="pointer-events-none absolute top-2 left-2 w-1.5 h-1.5 rotate-45 bg-[#C9A96E]/85" aria-hidden="true" />
      <span className="pointer-events-none absolute top-2 right-2 w-1.5 h-1.5 rotate-45 bg-[#C9A96E]/85" aria-hidden="true" />
      <span className="pointer-events-none absolute bottom-2 left-2 w-1.5 h-1.5 rotate-45 bg-[#C9A96E]/85" aria-hidden="true" />
      <span className="pointer-events-none absolute bottom-2 right-2 w-1.5 h-1.5 rotate-45 bg-[#C9A96E]/85" aria-hidden="true" />

      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Subtle pastel blue & lavender rose/hydrangea corner bouquet matching
 * public/images/floral-arch.png and public/images/garden-path.png.
 */
export function PastelFloralCorner({ position = "tl", className = "w-14 h-14" }) {
  const transforms = {
    tl: "",
    tr: "scale(-1, 1)",
    bl: "scale(1, -1)",
    br: "scale(-1, -1)",
  };
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: transforms[position] }}
      aria-hidden="true"
    >
      {/* Delicate silver filigree corner curve */}
      <path
        d="M5 62 V18 C5 10.8 10.8 5 18 5 H62"
        stroke="#B3C7F9"
        strokeOpacity="0.72"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M11 42 C11 22 22 11 42 11"
        stroke="#C9A96E"
        strokeOpacity="0.52"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      {/* Silvery-blue leaves */}
      <path d="M24 14 C32 7 42 8 46 14 C38 19 29 19 24 14Z" fill="#B3C7F9" fillOpacity="0.42" />
      <path d="M14 26 C8 34 9 44 15 48 C19 40 19 31 14 26Z" fill="#B3C7F9" fillOpacity="0.38" />
      <path d="M38 10 C43 4 50 4 54 9 C48 13 42 13 38 10Z" fill="#C9D8FB" fillOpacity="0.5" />
      {/* Soft lavender hydrangea florets */}
      <circle cx="29" cy="18" r="4.5" fill="#D5CCF4" fillOpacity="0.68" />
      <circle cx="34" cy="13" r="3.4" fill="#CFC4F2" fillOpacity="0.58" />
      <circle cx="19" cy="30" r="4.2" fill="#D5CCF4" fillOpacity="0.62" />
      {/* Pastel periwinkle rosebud at corner (soft concentric petals) */}
      <circle cx="16" cy="16" r="8.2" fill="#B3C7F9" fillOpacity="0.72" stroke="#FAFBFD" strokeWidth="1" />
      <circle cx="16" cy="16" r="5" fill="#DCE7FD" fillOpacity="0.58" stroke="#FAFBFD" strokeWidth="0.75" />
      <circle cx="16" cy="16" r="2.2" fill="#FAFBFD" fillOpacity="0.88" />
      {/* Small pearl-white jasmine blossom */}
      <circle cx="26" cy="26" r="3.2" fill="#FAFBFD" stroke="#C9A96E" strokeOpacity="0.6" strokeWidth="0.7" />
      <circle cx="26" cy="26" r="1.1" fill="#C9A96E" fillOpacity="0.75" />
    </svg>
  );
}

/**
 * Corner flourish bracket for luxury wedding cards.
 */
export function CornerFlourish({ className = "w-10 h-10", position = "tl" }) {
  const transforms = {
    tl: "",
    tr: "scale(-1, 1)",
    bl: "scale(1, -1)",
    br: "scale(-1, -1)",
  };
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: transforms[position] }}
      aria-hidden="true"
    >
      <path
        d="M4 36V12C4 7.58 7.58 4 12 4H36"
        stroke="#C9A96E"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      <path
        d="M10 26C10 16 16 10 26 10"
        stroke="#B3C7F9"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="10.5" cy="10.5" r="2.2" fill="#C9A96E" fillOpacity="0.88" />
      <path
        d="M16 4C18 7.5 18 11 16 14C12.5 12 10 8.5 16 4Z"
        fill="#B3C7F9"
        fillOpacity="0.45"
      />
      <path
        d="M4 16C7.5 18 11 18 14 16C12 12.5 8.5 10 4 16Z"
        fill="#B3C7F9"
        fillOpacity="0.45"
      />
    </svg>
  );
}

/**
 * Centered ornamental Champagne Gold divider with a tiny lotus/diamond emblem.
 */
export function GoldDivider({ className = "w-full max-w-[240px] mx-auto" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C9A96E]/70 to-[#C9A96E]" />
      <svg
        viewBox="0 0 28 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-7 h-4 shrink-0"
      >
        <path
          d="M14 2C16.2 5.2 17 8.4 14 13.5C11 8.4 11.8 5.2 14 2Z"
          fill="#C9A96E"
          fillOpacity="0.9"
        />
        <path
          d="M14 13C10.5 12.5 7 9.8 6 5.8C9.2 6.6 11.6 8.5 13 11.4"
          stroke="#C9A96E"
          strokeWidth="1.05"
          strokeLinecap="round"
          fill="#B3C7F9"
          fillOpacity="0.38"
        />
        <path
          d="M14 13C17.5 12.5 21 9.8 22 5.8C18.8 6.6 16.4 8.5 15 11.4"
          stroke="#C9A96E"
          strokeWidth="1.05"
          strokeLinecap="round"
          fill="#B3C7F9"
          fillOpacity="0.38"
        />
        <circle cx="2" cy="8" r="1.2" fill="#B3C7F9" />
        <circle cx="26" cy="8" r="1.2" fill="#B3C7F9" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C9A96E]/70 to-[#C9A96E]" />
    </div>
  );
}

/**
 * Reusable section heading with bilingual typography & gold divider.
 */
export function SectionHeading({ eyebrow, title, subtitle, lang = "kh", light = false }) {
  return (
    <div className="text-center max-w-xl mx-auto px-3">
      {eyebrow ? (
        <p
          className={`text-[11px] uppercase tracking-[0.26em] font-medium mb-2 ${
            light ? "text-[#B3C7F9]" : "text-[#8A6B32]"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`${
          lang === "kh"
            ? "font-kh-display text-[1.35rem] sm:text-[1.72rem]"
            : "font-en-display text-[2rem] sm:text-[2.45rem] font-semibold tracking-wide"
        } ${light ? "text-[#FAFBFD]" : "text-[#1E2E4F]"}`}
      >
        {title}
      </h2>
      <div className="mt-2 mb-2.5">
        <GoldDivider className="max-w-[180px] mx-auto" />
      </div>
      {subtitle ? (
        <p
          className={`text-sm sm:text-[0.94rem] ${
            lang === "kh" ? "font-kh-body" : "font-en-body"
          } ${light ? "text-[#EEF3FE]/85" : "text-[#1E2E4F]/75"}`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Small embossed lotus emblem used inside the wax seal & accents.
 */
export function LotusSealIcon({ className = "w-9 h-9" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 9C28.5 16 29.5 23.5 24 31C18.5 23.5 19.5 16 24 9Z" />
        <path d="M24 31C17.5 29.5 12 24.5 11 17C16.8 18.5 21 22.8 23.2 28.5" />
        <path d="M24 31C30.5 29.5 36 24.5 37 17C31.2 18.5 27 22.8 24.8 28.5" />
        <path d="M13 33.5C17.5 32 21 32.5 24 35C27 32.5 30.5 32 35 33.5" />
        <path d="M17.5 38.5H30.5" />
      </g>
    </svg>
  );
}
