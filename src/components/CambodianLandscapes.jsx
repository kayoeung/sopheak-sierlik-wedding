import React from "react";

/**
 * Subtle animated Cambodian SVG line-art & soft silhouette scenes.
 * - Zero raster images, zero animated blur filters.
 * - Animates ONLY transform and opacity for smooth 60fps mobile WebViews.
 * - Every wrapper uses pointer-events-none, overflow-hidden, and aria-hidden.
 */

/**
 * 1. Cambodian Mountains (Cardamom / Koh Kong misty layered hills)
 *    Placed softly across the lower Hero / upper transition band.
 */
export function CambodianMountainsBackdrop({ className = "" }) {
  return (
    <div
      className={`pointer-events-none overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {/* Distant silhouette ridge + fine contour line */}
      <svg
        viewBox="0 0 800 220"
        preserveAspectRatio="xMidYMax slice"
        className="w-full h-full block"
        fill="none"
      >
        {/* Back misty hill range */}
        <path
          d="M0 165 Q90 95 190 132 T395 88 T610 128 T800 92 V220 H0 Z"
          fill="#B3C7F9"
          fillOpacity="0.16"
        />
        <path
          d="M0 165 Q90 95 190 132 T395 88 T610 128 T800 92"
          stroke="#1E2E4F"
          strokeOpacity="0.12"
          strokeWidth="1"
        />

        {/* Mid hill ridge */}
        <path
          d="M0 182 Q130 120 260 156 T525 118 T800 150 V220 H0 Z"
          fill="#7A9AE6"
          fillOpacity="0.11"
        />
        <path
          d="M0 182 Q130 120 260 156 T525 118 T800 150"
          stroke="#1E2E4F"
          strokeOpacity="0.1"
          strokeWidth="0.9"
          strokeDasharray="4 4"
        />

        {/* Foreground soft crest */}
        <path
          d="M0 198 Q180 154 360 182 T700 158 L800 172 V220 H0 Z"
          fill="#FAFBFD"
          fillOpacity="0.34"
        />
        <path
          d="M0 198 Q180 154 360 182 T700 158 L800 172"
          stroke="#C9A96E"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      </svg>

      {/* Drifting translucent horizontal mist bands (seamless transform loop) */}
      <div className="mist-strip mist-drift-slow absolute bottom-8 left-0 w-[200%] h-9 flex">
        <div
          className="w-1/2 h-full"
          style={{
            backgroundImage:
              "linear-gradient(90deg, transparent 0%, rgba(250,251,253,0.42) 25%, rgba(238,243,254,0.28) 55%, rgba(250,251,253,0.36) 80%, transparent 100%)",
          }}
        />
        <div
          className="w-1/2 h-full"
          style={{
            backgroundImage:
              "linear-gradient(90deg, transparent 0%, rgba(250,251,253,0.42) 25%, rgba(238,243,254,0.28) 55%, rgba(250,251,253,0.36) 80%, transparent 100%)",
          }}
        />
      </div>

      <div className="mist-strip mist-drift-slower absolute bottom-2 left-0 w-[200%] h-7 flex opacity-80">
        <div
          className="w-1/2 h-full"
          style={{
            backgroundImage:
              "linear-gradient(90deg, transparent 0%, rgba(179,199,249,0.22) 30%, rgba(250,251,253,0.38) 65%, transparent 100%)",
          }}
        />
        <div
          className="w-1/2 h-full"
          style={{
            backgroundImage:
              "linear-gradient(90deg, transparent 0%, rgba(179,199,249,0.22) 30%, rgba(250,251,253,0.38) 65%, transparent 100%)",
          }}
        />
      </div>
    </div>
  );
}

/**
 * 2. Angkor-Inspired Lotus-Tower Temple Silhouette (fine-line vector outline)
 *    Framed delicately across the upper background of FormalInviteSection,
 *    with faint drifting clouds & tiny Champagne Gold sparkles.
 */
export function AngkorTempleBackdrop({ className = "" }) {
  return (
    <div
      className={`pointer-events-none overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {/* Drifting line-art cloud bands behind spires */}
      <div className="cloud-drift-slow absolute top-5 left-0 w-[200%] flex">
        {[0, 1].map((dup) => (
          <svg
            key={dup}
            viewBox="0 0 800 72"
            preserveAspectRatio="none"
            className="w-1/2 h-14 sm:h-16 block"
            fill="none"
          >
            <path
              d="M40 46 Q68 32 96 42 Q122 26 154 38 Q182 36 196 48 Z"
              fill="#B3C7F9"
              fillOpacity="0.14"
              stroke="#7A9AE6"
              strokeOpacity="0.22"
              strokeWidth="0.9"
            />
            <path
              d="M520 34 Q548 18 580 30 Q610 14 646 28 Q674 26 692 38 Z"
              fill="#B3C7F9"
              fillOpacity="0.12"
              stroke="#7A9AE6"
              strokeOpacity="0.2"
              strokeWidth="0.9"
            />
            <path
              d="M280 58 Q305 46 336 54 Q360 44 384 58"
              stroke="#C9A96E"
              strokeOpacity="0.22"
              strokeWidth="0.85"
              strokeLinecap="round"
            />
          </svg>
        ))}
      </div>

      {/* Iconic 5-lotus-tower Angkor-inspired fine-line silhouette */}
      <svg
        viewBox="0 0 800 240"
        preserveAspectRatio="xMidYMax meet"
        className="w-full h-full block"
        fill="none"
      >
        <g
          stroke="#1E2E4F"
          strokeOpacity="0.14"
          strokeWidth="1.15"
          strokeLinejoin="round"
          strokeLinecap="round"
          fill="#B3C7F9"
          fillOpacity="0.09"
        >
          {/* Base stepped gallery terrace */}
          <path d="M120 238 V204 H680 V238" />
          <path d="M168 204 V182 H632 V204" />
          <path d="M225 182 V166 H575 V182" />

          {/* Far left outer lotus tower */}
          <path d="M174 182 L182 152 L190 130 Q196 112 202 104 Q208 112 214 130 L222 152 L230 182" />
          <path d="M192 154 H212 M186 168 H218 M202 98 V105" />

          {/* Inner left lotus tower */}
          <path d="M262 166 L272 128 L280 100 Q289 76 298 64 Q307 76 316 100 L324 128 L334 166" />
          <path d="M280 116 H316 M274 134 H322 M268 150 H328 M298 54 V64" />

          {/* Grand central lotus-bud sanctuary tower */}
          <path d="M352 166 L362 116 L372 82 Q386 44 400 24 Q414 44 428 82 L438 116 L448 166" />
          <path d="M376 88 H424 M368 110 H432 M360 132 H440 M356 150 H444 M400 12 V24" />
          <circle cx="400" cy="11" r="2.2" fill="#C9A96E" fillOpacity="0.45" stroke="#C9A96E" strokeOpacity="0.55" />

          {/* Inner right lotus tower */}
          <path d="M466 166 L476 128 L484 100 Q493 76 502 64 Q511 76 520 100 L528 128 L538 166" />
          <path d="M484 116 H520 M478 134 H526 M472 150 H532 M502 54 V64" />

          {/* Far right outer lotus tower */}
          <path d="M570 182 L578 152 L586 130 Q592 112 598 104 Q604 112 610 130 L618 152 L626 182" />
          <path d="M588 154 H608 M582 168 H614 M598 98 V105" />

          {/* Subtle central doorway arch & colonnade ticks */}
          <path d="M388 204 V188 Q400 176 412 188 V204" fill="none" stroke="#C9A96E" strokeOpacity="0.32" />
          <path
            d="M140 220 H660"
            stroke="#C9A96E"
            strokeOpacity="0.22"
            strokeWidth="0.9"
            fill="none"
          />
        </g>

        {/* Faint horizon reflection lines */}
        <path d="M90 238 H710" stroke="#B3C7F9" strokeOpacity="0.4" strokeWidth="1" />

        {/* Subtle twinkling Champagne Gold 4-point sparkles */}
        <g fill="#C9A96E">
          <path
            className="gold-twinkle"
            style={{ animationDelay: "0s", transformOrigin: "238px 72px" }}
            d="M238 64 L240 70 L246 72 L240 74 L238 80 L236 74 L230 72 L236 70 Z"
          />
          <path
            className="gold-twinkle"
            style={{ animationDelay: "1.4s", transformOrigin: "564px 66px" }}
            d="M564 59 L565.8 64.2 L571 66 L565.8 67.8 L564 73 L562.2 67.8 L557 66 L562.2 64.2 Z"
          />
          <path
            className="gold-twinkle"
            style={{ animationDelay: "2.6s", transformOrigin: "340px 44px" }}
            d="M340 39 L341.2 42.8 L345 44 L341.2 45.2 L340 49 L338.8 45.2 L335 44 L338.8 42.8 Z"
          />
          <path
            className="gold-twinkle"
            style={{ animationDelay: "0.9s", transformOrigin: "458px 36px" }}
            d="M458 31 L459.2 34.8 L463 36 L459.2 37.2 L458 41 L456.8 37.2 L453 36 L456.8 34.8 Z"
          />
          <path
            className="gold-twinkle"
            style={{ animationDelay: "3.1s", transformOrigin: "148px 118px" }}
            d="M148 113 L149.2 116.8 L153 118 L149.2 119.2 L148 123 L146.8 119.2 L143 118 L146.8 116.8 Z"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * Helper: Fine-line coconut palm tree silhouette along shoreline edge.
 */
function CoconutPalm({ flip = false, className = "" }) {
  return (
    <svg
      viewBox="0 0 120 170"
      fill="none"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      {/* Gently curving trunk */}
      <path
        d="M14 168 Q24 114 48 64 Q56 48 60 40"
        stroke="#1E2E4F"
        strokeOpacity="0.17"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M19 168 Q29 116 52 66"
        stroke="#C9A96E"
        strokeOpacity="0.22"
        strokeWidth="0.9"
        strokeDasharray="3 5"
      />
      {/* Swaying palm fronds anchored cleanly at crown (60, 40) */}
      <g className="palm-frond-sway" style={{ transformOrigin: "60px 40px" }}>
        <path
          d="M60 40 Q32 22 8 36"
          stroke="#1E2E4F"
          strokeOpacity="0.18"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M54 36 Q38 30 22 39 M44 31 Q28 28 14 38"
          stroke="#7A9AE6"
          strokeOpacity="0.24"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        <path
          d="M60 40 Q42 8 18 14"
          stroke="#1E2E4F"
          strokeOpacity="0.17"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M60 40 Q68 10 92 14"
          stroke="#1E2E4F"
          strokeOpacity="0.17"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M60 40 Q88 26 112 42"
          stroke="#1E2E4F"
          strokeOpacity="0.18"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M68 38 Q84 32 100 41 M78 36 Q94 34 108 43"
          stroke="#7A9AE6"
          strokeOpacity="0.24"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        <path
          d="M60 40 Q86 48 106 66"
          stroke="#1E2E4F"
          strokeOpacity="0.15"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M60 40 Q40 50 28 68"
          stroke="#1E2E4F"
          strokeOpacity="0.14"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <circle cx="57" cy="45" r="2.2" fill="#C9A96E" fillOpacity="0.32" />
        <circle cx="63" cy="45" r="2" fill="#C9A96E" fillOpacity="0.28" />
      </g>
    </svg>
  );
}

/**
 * 3. Koh Rong Beach Shoreline Scene
 *    Gentle seamless rolling waves, swaying left/right fine-line coconut palms,
 *    and soft twinkling Champagne Gold water shimmers.
 */
export function KohRongShorelineBackdrop({ className = "" }) {
  return (
    <div
      className={`pointer-events-none overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {/* Left & Right edge fine-line coconut palms */}
      <CoconutPalm className="w-24 h-36 sm:w-32 sm:h-44 absolute bottom-6 -left-2 sm:left-1 opacity-90" />
      <CoconutPalm
        flip
        className="w-24 h-36 sm:w-32 sm:h-44 absolute bottom-6 -right-2 sm:right-1 opacity-90"
      />

      {/* Gentle Champagne Gold water shimmers */}
      <div className="absolute bottom-4 inset-x-0 h-12">
        <span
          className="gold-twinkle absolute left-[18%] top-2 w-8 h-px bg-[#C9A96E]"
          style={{ animationDelay: "0.2s" }}
        />
        <span
          className="gold-twinkle absolute left-[34%] top-6 w-5 h-px bg-[#C9A96E]"
          style={{ animationDelay: "1.6s" }}
        />
        <span
          className="gold-twinkle absolute left-[52%] top-3 w-10 h-px bg-[#C9A96E]"
          style={{ animationDelay: "2.4s" }}
        />
        <span
          className="gold-twinkle absolute left-[68%] top-7 w-6 h-px bg-[#C9A96E]"
          style={{ animationDelay: "0.9s" }}
        />
        <span
          className="gold-twinkle absolute left-[82%] top-4 w-7 h-px bg-[#C9A96E]"
          style={{ animationDelay: "3.1s" }}
        />
      </div>

      {/* Back seamless rolling wave layer */}
      <div className="wave-roll-slow absolute bottom-5 left-0 w-[200%] h-12 flex">
        {[0, 1].map((dup) => (
          <svg
            key={dup}
            viewBox="0 0 600 48"
            preserveAspectRatio="none"
            className="w-1/2 h-full block"
            fill="none"
          >
            <path
              d="M0 24 Q75 6 150 24 T300 24 T450 24 T600 24 V48 H0 Z"
              fill="#B3C7F9"
              fillOpacity="0.22"
            />
            <path
              d="M0 24 Q75 6 150 24 T300 24 T450 24 T600 24"
              stroke="#7A9AE6"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
          </svg>
        ))}
      </div>

      {/* Mid seamless rolling wave layer */}
      <div className="wave-roll-mid absolute bottom-2 left-0 w-[200%] h-10 flex">
        {[0, 1].map((dup) => (
          <svg
            key={dup}
            viewBox="0 0 600 40"
            preserveAspectRatio="none"
            className="w-1/2 h-full block"
            fill="none"
          >
            <path
              d="M0 20 Q75 34 150 20 T300 20 T450 20 T600 20 V40 H0 Z"
              fill="#EEF3FE"
              fillOpacity="0.48"
            />
            <path
              d="M0 20 Q75 34 150 20 T300 20 T450 20 T600 20"
              stroke="#C9A96E"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
          </svg>
        ))}
      </div>

      {/* Front translucent shoreline foam curve */}
      <div className="wave-roll-front absolute bottom-0 left-0 w-[200%] h-8 flex">
        {[0, 1].map((dup) => (
          <svg
            key={dup}
            viewBox="0 0 600 32"
            preserveAspectRatio="none"
            className="w-1/2 h-full block"
            fill="none"
          >
            <path
              d="M0 16 Q75 6 150 16 T300 16 T450 16 T600 16 V32 H0 Z"
              fill="#FAFBFD"
              fillOpacity="0.52"
            />
            <path
              d="M0 16 Q75 6 150 16 T300 16 T450 16 T600 16"
              stroke="#B3C7F9"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
          </svg>
        ))}
      </div>
    </div>
  );
}
