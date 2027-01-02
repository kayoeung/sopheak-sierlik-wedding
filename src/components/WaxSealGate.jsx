import React, { useState } from "react";
import { weddingData } from "../data/weddingData";
import { OPENING_TIMING } from "../constants/openingTiming";
import { FineLineButterfly } from "./AmbientLayer";
import { GoldDivider } from "./Ornaments";

/**
 * Ornate wrought-iron silver filigree SVG with a thin Champagne Gold inner arch
 * border (#C9A96E) and delicate glass sheen on each frosted-glass gate door.
 */
function OrnateGatePanel({ flip = false }) {
  return (
    <svg
      viewBox="0 0 200 640"
      fill="none"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      {/* Subtle diagonal frosted-glass sheen reflection */}
      <defs>
        <linearGradient id={flip ? "glassSheenR" : "glassSheenL"} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.46" />
          <stop offset="32%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="56%" stopColor="#EEF3FE" stopOpacity="0.28" />
          <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#B3C7F9" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <rect
        x="0"
        y="0"
        width="200"
        height="640"
        fill={`url(#${flip ? "glassSheenR" : "glassSheenL"})`}
      />

      {/* Outer wrought-iron silver arch leaf border */}
      <path
        d="M14 622 V164 C14 82 76 26 198 18 V622 H14 Z"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeOpacity="0.95"
      />
      <path
        d="M22 614 V168 C22 92 80 38 190 30 V614 H22 Z"
        stroke="#8C9EBA"
        strokeWidth="1.2"
        strokeOpacity="0.58"
      />

      {/* Thin Champagne Gold inner arch border (#C9A96E) */}
      <path
        d="M32 604 V174 C32 104 86 50 182 42 V604 H32 Z"
        stroke="#C9A96E"
        strokeWidth="1.35"
        strokeOpacity="0.82"
      />

      {/* Vertical silver wrought-iron mullions */}
      <path d="M84 74 V594" stroke="#9BB0D4" strokeOpacity="0.5" strokeWidth="1.1" />
      <path d="M138 46 V594" stroke="#9BB0D4" strokeOpacity="0.55" strokeWidth="1.1" />
      {/* Center horizontal lock rail */}
      <path d="M32 332 H182" stroke="#C9A96E" strokeOpacity="0.55" strokeWidth="1.1" />
      <path d="M32 324 H182" stroke="#FFFFFF" strokeOpacity="0.72" strokeWidth="1" />

      {/* Ornate upper scrollwork filigree */}
      <path
        d="M138 124 C108 106 94 128 112 146 C128 162 152 144 138 124 Z"
        stroke="#FFFFFF"
        strokeOpacity="0.85"
        strokeWidth="1.35"
      />
      <path
        d="M138 176 C164 162 178 186 164 206 C150 226 122 212 138 188"
        stroke="#C9A96E"
        strokeOpacity="0.68"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M84 152 C58 142 48 168 64 188 C78 206 102 192 84 170"
        stroke="#FFFFFF"
        strokeOpacity="0.78"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M182 88 C154 88 144 114 158 128 C170 140 182 132 182 120"
        stroke="#C9A96E"
        strokeOpacity="0.68"
        strokeWidth="1.1"
      />

      {/* Lower wrought-iron lattice & curls */}
      <path
        d="M84 402 C56 420 56 468 84 486 C112 468 112 420 84 402 Z"
        stroke="#FFFFFF"
        strokeOpacity="0.78"
        strokeWidth="1.25"
      />
      <path
        d="M138 402 C110 422 110 472 138 492 C166 472 166 422 138 402 Z"
        stroke="#FFFFFF"
        strokeOpacity="0.8"
        strokeWidth="1.25"
      />
      <path
        d="M182 544 C150 538 134 510 152 490 C166 476 180 482 182 494"
        stroke="#C9A96E"
        strokeOpacity="0.65"
        strokeWidth="1.1"
      />
      <path
        d="M32 548 C62 542 74 516 58 496 C46 482 34 490 32 502"
        stroke="#FFFFFF"
        strokeOpacity="0.72"
        strokeWidth="1.15"
      />

      {/* Delicate pearl filigree handle ring near seam */}
      <circle cx="174" cy="328" r="7.5" stroke="#C9A96E" strokeWidth="1.4" fill="#FAFBFD" fillOpacity="0.65" />
      <circle cx="174" cy="328" r="3" fill="#C9A96E" fillOpacity="0.8" />
    </svg>
  );
}

/**
 * Detailed pastel & cobalt blue butterfly SVG for the staggered reveal wave
 * and gentle cover-edge fluttering.
 */
function DetailedBlueButterfly({
  className = "w-12 h-10",
  wingFill = "#B3C7F9",
  wingAccent = "#5B82D6",
  stroke = "#1E2E4F",
  flapDuration = "1.1s",
}) {
  return (
    <svg viewBox="0 0 80 68" fill="none" className={className} aria-hidden="true">
      <g className="wave-wing-flap" style={{ transformOrigin: "40px 34px", animationDuration: flapDuration }}>
        {/* Left forewing & hindwing */}
        <path
          d="M39 32 C31 12 10 8 7 20 C4 30 16 38 38 35 Z"
          fill={wingFill}
          fillOpacity="0.72"
          stroke={stroke}
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />
        <path
          d="M38 36 C25 38 14 49 20 56 C26 61 36 52 39 40 Z"
          fill={wingAccent}
          fillOpacity="0.48"
          stroke={stroke}
          strokeOpacity="0.4"
          strokeWidth="0.85"
        />
        {/* Right forewing & hindwing */}
        <path
          d="M41 32 C49 12 70 8 73 20 C76 30 64 38 42 35 Z"
          fill={wingFill}
          fillOpacity="0.72"
          stroke={stroke}
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />
        <path
          d="M42 36 C55 38 66 49 60 56 C54 61 44 52 41 40 Z"
          fill={wingAccent}
          fillOpacity="0.48"
          stroke={stroke}
          strokeOpacity="0.4"
          strokeWidth="0.85"
        />
        {/* Pearlescent inner wing highlights */}
        <path d="M35 28 C27 21 19 19 14 21" stroke="#FAFBFD" strokeOpacity="0.85" strokeWidth="1" strokeLinecap="round" />
        <path d="M45 28 C53 21 61 19 66 21" stroke="#FAFBFD" strokeOpacity="0.85" strokeWidth="1" strokeLinecap="round" />
        <circle cx="17" cy="24" r="1.4" fill="#FAFBFD" fillOpacity="0.9" />
        <circle cx="63" cy="24" r="1.4" fill="#FAFBFD" fillOpacity="0.9" />
      </g>
      {/* Body & antennae */}
      <path d="M40 22 V46" stroke={stroke} strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M40 22 C37 15 34 12 31 10" stroke="#C9A96E" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M40 22 C43 15 46 12 49 10" stroke="#C9A96E" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}

/* Pre-tap floating pearl sparkles */
const COVER_SPARKLES = [
  { left: "16%", top: "24%", size: 5, delay: "0s", dur: "4.6s" },
  { left: "82%", top: "22%", size: 4, delay: "1.1s", dur: "5.2s" },
  { left: "12%", top: "52%", size: 4, delay: "2.3s", dur: "4.9s" },
  { left: "88%", top: "56%", size: 5, delay: "0.7s", dur: "5.6s" },
  { left: "24%", top: "74%", size: 4.5, delay: "1.8s", dur: "4.8s" },
  { left: "76%", top: "76%", size: 4, delay: "2.8s", dur: "5.1s" },
  { left: "48%", top: "14%", size: 3.5, delay: "1.5s", dur: "4.4s" },
  { left: "58%", top: "86%", size: 4, delay: "3.1s", dur: "5s" },
];

/* Staggered wave of 9 pastel & cobalt blue butterflies (2.6s -> 5.4s) */
const BUTTERFLY_WAVE = [
  {
    id: "bw-1",
    size: "w-20 h-16 sm:w-24 sm:h-20",
    wingFill: "#B3C7F9",
    wingAccent: "#5B82D6",
    flap: "0.95s",
    delay: "2.60s",
    dur: "2.55s",
    sx: "-42vw",
    sy: "22vh",
    mx: "-4vw",
    my: "-10vh",
    ex: "48vw",
    ey: "-36vh",
    r0: "-14deg",
    r1: "8deg",
    r2: "16deg",
  },
  {
    id: "bw-2",
    size: "w-14 h-12 sm:w-16 sm:h-14",
    wingFill: "#9BBBF8",
    wingAccent: "#3F6BC9",
    flap: "0.75s",
    delay: "2.78s",
    dur: "2.35s",
    sx: "40vw",
    sy: "28vh",
    mx: "6vw",
    my: "-6vh",
    ex: "-48vw",
    ey: "-34vh",
    r0: "12deg",
    r1: "-10deg",
    r2: "-18deg",
  },
  {
    id: "bw-3",
    size: "w-24 h-20 sm:w-28 sm:h-24",
    wingFill: "#DCE7FC",
    wingAccent: "#7A9AE6",
    flap: "1.15s",
    delay: "2.95s",
    dur: "2.45s",
    sx: "-20vw",
    sy: "44vh",
    mx: "2vw",
    my: "4vh",
    ex: "36vw",
    ey: "-46vh",
    r0: "-6deg",
    r1: "10deg",
    r2: "14deg",
  },
  {
    id: "bw-4",
    size: "w-12 h-10 sm:w-14 sm:h-12",
    wingFill: "#8EAFF6",
    wingAccent: "#355EBA",
    flap: "0.68s",
    delay: "3.15s",
    dur: "2.15s",
    sx: "18vw",
    sy: "40vh",
    mx: "-12vw",
    my: "-2vh",
    ex: "-44vw",
    ey: "-40vh",
    r0: "8deg",
    r1: "-12deg",
    r2: "-15deg",
  },
  {
    id: "bw-5",
    size: "w-16 h-14 sm:w-20 sm:h-16",
    wingFill: "#C7D8FC",
    wingAccent: "#5A80D6",
    flap: "0.88s",
    delay: "3.32s",
    dur: "2.05s",
    sx: "-46vw",
    sy: "4vh",
    mx: "-2vw",
    my: "-16vh",
    ex: "46vw",
    ey: "-24vh",
    r0: "-10deg",
    r1: "6deg",
    r2: "12deg",
  },
  {
    id: "bw-6",
    size: "w-14 h-12 sm:w-16 sm:h-14",
    wingFill: "#B3C7F9",
    wingAccent: "#416DC9",
    flap: "0.78s",
    delay: "3.48s",
    dur: "1.9s",
    sx: "44vw",
    sy: "8vh",
    mx: "10vw",
    my: "-14vh",
    ex: "-44vw",
    ey: "-28vh",
    r0: "14deg",
    r1: "-8deg",
    r2: "-14deg",
  },
  {
    id: "bw-7",
    size: "w-10 h-9 sm:w-12 sm:h-10",
    wingFill: "#EEF3FE",
    wingAccent: "#7A9AE6",
    flap: "0.62s",
    delay: "3.65s",
    dur: "1.75s",
    sx: "-8vw",
    sy: "46vh",
    mx: "-18vw",
    my: "-8vh",
    ex: "-26vw",
    ey: "-48vh",
    r0: "-4deg",
    r1: "-10deg",
    r2: "-14deg",
  },
  {
    id: "bw-8",
    size: "w-16 h-14 sm:w-20 sm:h-16",
    wingFill: "#A3C0F9",
    wingAccent: "#3E69C7",
    flap: "0.92s",
    delay: "3.82s",
    dur: "1.58s",
    sx: "10vw",
    sy: "46vh",
    mx: "22vw",
    my: "-10vh",
    ex: "34vw",
    ey: "-44vh",
    r0: "6deg",
    r1: "12deg",
    r2: "18deg",
  },
  {
    id: "bw-9",
    size: "w-12 h-10 sm:w-14 sm:h-12",
    wingFill: "#C9D8FB",
    wingAccent: "#5B82D6",
    flap: "0.72s",
    delay: "4.0s",
    dur: "1.4s",
    sx: "0vw",
    sy: "42vh",
    mx: "4vw",
    my: "-12vh",
    ex: "12vw",
    ey: "-46vh",
    r0: "-2deg",
    r1: "6deg",
    r2: "10deg",
  },
];

/* Extra floating garden sparkles visible during the 1.5s -> 4.8s glide */
const GLIDE_SPARKLES = [
  { left: "22%", top: "64%", size: 6, delay: "1.55s", dur: "2.8s" },
  { left: "74%", top: "58%", size: 5, delay: "1.75s", dur: "2.9s" },
  { left: "48%", top: "48%", size: 7, delay: "1.9s", dur: "2.6s" },
  { left: "34%", top: "36%", size: 5, delay: "2.15s", dur: "2.5s" },
  { left: "66%", top: "40%", size: 6, delay: "2.3s", dur: "2.4s" },
  { left: "16%", top: "46%", size: 4.5, delay: "2.5s", dur: "2.2s" },
  { left: "82%", top: "34%", size: 5, delay: "2.7s", dur: "2.1s" },
];

export default function WaxSealGate({
  stage = "closed",
  lang,
  onToggleLang,
  guestName,
  onOpen,
  onSkip,
}) {
  const [monogramFailed, setMonogramFailed] = useState(false);
  const isOpening = stage === "opening";
  const gardenPathUrl = `${import.meta.env.BASE_URL}images/garden-path.png`;
  const floralArchUrl = `${import.meta.env.BASE_URL}images/floral-arch.png`;

  const hasGuestParam =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).has("g");

  const handleOpenClick = () => {
    if (stage !== "closed") return;
    onOpen();
  };

  const timingVars = {
    "--t-text-fade": `${OPENING_TIMING.textFadeMs}ms`,
    "--t-swing-delay": `${OPENING_TIMING.gateSwingDelayMs}ms`,
    "--t-swing": `${OPENING_TIMING.gateSwingMs}ms`,
    "--t-glide-delay": `${OPENING_TIMING.gardenGlideDelayMs}ms`,
    "--t-glide": `${OPENING_TIMING.gardenGlideMs}ms`,
    "--t-hero-fade-delay": `${OPENING_TIMING.heroFadeDelayMs}ms`,
    "--t-hero-fade": `${OPENING_TIMING.heroFadeMs}ms`,
  };

  return (
    <div
      style={timingVars}
      className={`gate-stage ${isOpening ? "is-opening pointer-events-none" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={isOpening}
      aria-label={
        lang === "kh"
          ? "គម្របលិខិតអញ្ជើញអាពាហ៍ពិពាហ៍"
          : "Wedding Invitation Cover"
      }
    >
      {/* Layer 0: Sunlit cobblestone garden path (glides smoothly scale 1 -> 1.18) */}
      <img
        src={gardenPathUrl}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        className="gate-backdrop-img"
      />

      {/* Soft daylight & warm lantern bloom over garden path */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% 42%, rgba(250, 251, 253, 0.24), rgba(179, 199, 249, 0.14) 70%, rgba(238, 243, 254, 0.24) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Warm lantern light glows near bottom corners (pulse gently before & during glide) */}
      <div
        className="lantern-glow absolute bottom-8 left-4 sm:left-10 w-32 h-32 rounded-full pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255, 240, 195, 0.65) 0%, rgba(201, 169, 110, 0.22) 48%, transparent 72%)",
        }}
        aria-hidden="true"
      />
      <div
        className="lantern-glow absolute bottom-8 right-4 sm:right-10 w-32 h-32 rounded-full pointer-events-none"
        style={{
          animationDelay: "1.4s",
          backgroundImage:
            "radial-gradient(circle, rgba(255, 240, 195, 0.65) 0%, rgba(201, 169, 110, 0.22) 48%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      {/* Layer 1: 3D Frosted-Glass Double Gates swinging slowly INWARD */}
      <div className="gate-doors-wrap" aria-hidden="true">
        <div className="gate-door gate-door-left">
          <OrnateGatePanel />
        </div>
        <div className="gate-door gate-door-right">
          <OrnateGatePanel flip />
        </div>
        {/* Glowing inner halo running vertically down the center gate seam */}
        <div className="gate-seam-halo pointer-events-none" />
      </div>

      {/* Layer 2: Soft outer floral-arch.png border framing the fairytale doorway */}
      <div className="gate-outer-arch absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <img
          src={floralArchUrl}
          alt=""
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-top"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 68% 64% at 50% 48%, transparent 46%, rgba(0,0,0,0.68) 72%, rgba(0,0,0,0.96) 94%)",
            maskImage:
              "radial-gradient(ellipse 68% 64% at 50% 48%, transparent 46%, rgba(0,0,0,0.68) 72%, rgba(0,0,0,0.96) 94%)",
          }}
        />
      </div>

      {/* Pre-tap alive details: floating pearl sparkles + 3 small fluttering blue butterflies near top arch */}
      {!isOpening && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-[22]" aria-hidden="true">
          {COVER_SPARKLES.map((sp, i) => (
            <span
              key={i}
              className="cover-sparkle absolute rounded-full"
              style={{
                left: sp.left,
                top: sp.top,
                width: `${sp.size}px`,
                height: `${sp.size}px`,
                animationDelay: sp.delay,
                animationDuration: sp.dur,
                backgroundColor: "#FAFBFD",
                backgroundImage:
                  "radial-gradient(circle, #FFFFFF 0%, #E7D09D 65%, transparent 100%)",
                boxShadow: "0 0 8px rgba(201, 169, 110, 0.55)",
              }}
            />
          ))}

          {/* 3 small pastel blue butterflies fluttering slowly near top arch edges */}
          <div className="absolute top-14 left-5 sm:left-16 animate-float-slow opacity-85">
            <FineLineButterfly variant="dreamer" color="#7A9AE6" className="w-10 h-11" />
          </div>
          <div
            className="absolute top-16 right-6 sm:right-20 animate-float-slow opacity-80"
            style={{ animationDelay: "1.6s" }}
          >
            <FineLineButterfly variant="freedom" color="#5B82D6" className="w-10 h-11" />
          </div>
          <div
            className="absolute top-28 left-12 sm:left-28 animate-float-slow opacity-70"
            style={{ animationDelay: "2.8s" }}
          >
            <FineLineButterfly variant="magic" color="#C9A96E" className="w-8 h-9" />
          </div>
        </div>
      )}

      {/* Layer 3: Centered Cover Content (top-right language toggle + crest + names + invite badge + button) */}
      <div className="absolute inset-0 z-30 overflow-y-auto overflow-x-hidden flex items-start sm:items-center justify-center px-5 pt-20 sm:pt-14 pb-12">
        {/* Top-right Language Switcher (fades during opening) */}
        <div
          className={`gate-fade-part fixed top-3.5 right-3.5 z-40 safe-top ${
            isOpening ? "is-fading" : ""
          }`}
        >
          <div
            style={{
              backgroundColor: "#FAFBFD",
              backgroundImage: "linear-gradient(180deg, #FFFFFF 0%, #FAFBFD 100%)",
            }}
            className="inline-flex items-center rounded-full border border-[#C9A96E]/75 p-0.5 shadow-soft"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              disabled={isOpening}
              onClick={() => onToggleLang("kh")}
              className={`px-3 py-1 rounded-full text-xs font-medium font-kh-body transition-colors ${
                lang === "kh"
                  ? "bg-[#1E2E4F] text-[#FAFBFD]"
                  : "text-[#1E2E4F]/75 hover:text-[#1E2E4F]"
              }`}
            >
              ខ្មែរ
            </button>
            <button
              type="button"
              disabled={isOpening}
              onClick={() => onToggleLang("en")}
              className={`px-3 py-1 rounded-full text-xs font-medium font-en-body transition-colors ${
                lang === "en"
                  ? "bg-[#1E2E4F] text-[#FAFBFD]"
                  : "text-[#1E2E4F]/75 hover:text-[#1E2E4F]"
              }`}
            >
              EN
            </button>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-[360px] flex flex-col items-center text-center">
          {/* Couple ceremonial eyebrow (fades 0.0 -> 0.5s) */}
          <p
            className={`gate-fade-part mb-3 text-[#1E2E4F] font-semibold ${
              isOpening ? "is-fading" : ""
            } ${
              lang === "kh"
                ? "font-kh-body text-xs sm:text-sm tracking-[0.06em]"
                : "font-en-body text-[11px] uppercase tracking-[0.26em]"
            }`}
          >
            {lang === "kh" ? "សិរីមង្គលអាពាហ៍ពិពាហ៍" : "Wedding Invitation"}
          </p>

          {/* Pearl-and-Gold "S & S" Monogram Medallion (glows brighter 0.0 -> 0.5s then dissolves) */}
          <div className="relative flex items-center justify-center my-1">
            {isOpening && (
              <span
                className="crest-bright-burst pointer-events-none absolute w-40 h-40 rounded-full"
                aria-hidden="true"
              />
            )}

            <button
              type="button"
              disabled={isOpening}
              onClick={handleOpenClick}
              style={{
                backgroundColor: "#FAFBFD",
                backgroundImage:
                  "linear-gradient(145deg, #FFFFFF 0%, #EEF3FE 52%, #DCE7FC 100%)",
              }}
              className={`relative w-32 h-32 sm:w-36 sm:h-36 rounded-full p-1.5 border-2 border-[#C9A96E] ring-4 ring-[#FAFBFD]/85 flex items-center justify-center cursor-pointer transition-transform duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2E4F] ${
                isOpening ? "crest-glow-exit" : "crest-glow-pulse hover:scale-[1.03]"
              }`}
              aria-label="ចុចដើម្បីបើកសំបុត្រ / Open Invitation"
            >
              <div className="monogram-circle w-full h-full rounded-full border border-[#B3C7F9] flex flex-col items-center justify-center px-2 shadow-inner">
                <span className="font-en-display text-[2rem] sm:text-[2.3rem] font-semibold tracking-[0.05em] text-[#1E2E4F] leading-none">
                  S <span className="italic font-normal text-[#8A6B32]">&amp;</span> S
                </span>
                {!monogramFailed ? (
                  <img
                    src={weddingData.media.monogram}
                    alt={`${weddingData.couple.groom.shortKh} & ${weddingData.couple.bride.shortKh}`}
                    onError={() => setMonogramFailed(true)}
                    className="w-14 sm:w-16 h-auto mt-1 opacity-85 object-contain select-none"
                  />
                ) : (
                  <span className="font-kh-body text-[10px] font-semibold text-[#1E2E4F]/85 mt-1">
                    {weddingData.couple.groom.shortKh} &amp; {weddingData.couple.bride.shortKh}
                  </span>
                )}
              </div>
              <span
                className="pointer-events-none absolute -inset-2.5 rounded-full border border-dashed border-[#C9A96E]/75"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Couple names & date (fade 0.0 -> 0.5s) */}
          <div className={`gate-fade-part mt-4 ${isOpening ? "is-fading" : ""}`}>
            <h1 className="font-kh-display text-[1.12rem] sm:text-[1.32rem] text-[#1E2E4F] leading-[1.7] drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)]">
              <span className="whitespace-nowrap">{weddingData.couple.groom.nameKh}</span>
              <span className="inline-block mx-1.5 text-[#8A6B32] font-en-display italic font-normal">
                &amp;
              </span>
              <span className="whitespace-nowrap">{weddingData.couple.bride.nameKh}</span>
            </h1>

            <p className="mt-0.5 font-en-display text-[0.95rem] sm:text-[1.08rem] font-semibold tracking-[0.12em] text-[#1E2E4F]">
              Khim Sopheak <span className="italic font-normal text-[#8A6B32]">&amp;</span> Tan SierLik
            </p>

            <p className="mt-1.5 font-en-display text-xs sm:text-sm tracking-[0.26em] text-[#1E2E4F]/90 font-semibold">
              18 . JANUARY . 2027
            </p>

            <GoldDivider className="max-w-[160px] mx-auto my-3.5" />

            {/* Graceful guest invite badge */}
            <div
              style={{
                backgroundColor: "#FAFBFD",
                backgroundImage:
                  "linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(238,243,254,0.95) 100%)",
              }}
              className="w-full max-w-[300px] mx-auto rounded-2xl border border-[#C9A96E]/80 px-4 py-2.5 mb-5 shadow-soft"
            >
              <p
                className={`text-[11px] text-[#8A6B32] font-semibold ${
                  lang === "kh"
                    ? "font-kh-body"
                    : "font-en-body uppercase tracking-[0.2em]"
                }`}
              >
                {lang === "kh" ? "សូមគោរពអញ្ជើញ" : "Cordially Invited"}
              </p>
              {hasGuestParam ? (
                <p className="font-kh-body font-semibold text-[#1E2E4F] text-[1.04rem] sm:text-[1.14rem] leading-[1.7] break-words mt-0.5">
                  {guestName}
                </p>
              ) : (
                <p className="font-kh-body font-semibold text-[#1E2E4F] text-sm sm:text-base leading-[1.65] mt-0.5">
                  {guestName}
                </p>
              )}
            </div>

            {/* Clear Gold-Trimmed Pill Open Button with gentle soft pulse */}
            <button
              type="button"
              disabled={isOpening}
              onClick={handleOpenClick}
              style={{
                backgroundColor: "#1E2E4F",
                backgroundImage:
                  "linear-gradient(135deg, #1E2E4F 0%, #2B406C 100%)",
              }}
              className="open-pill-pulse inline-flex flex-col items-center justify-center px-8 py-3 rounded-full border-2 border-[#C9A96E] text-[#FAFBFD] shadow-card transition-transform duration-200 hover:scale-[1.03] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2E4F] focus-visible:ring-offset-2 cursor-pointer"
            >
              <span className="font-kh-body font-semibold text-sm leading-snug">
                ចុចដើម្បីបើកសំបុត្រ
              </span>
              <span className="font-en-body text-[11px] tracking-[0.14em] uppercase text-[#B3C7F9]">
                Open Invitation
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* During 1.5s -> 4.8s glide: drifting golden/pearl sparkles across the sunlit garden */}
      {isOpening && (
        <div
          className="glide-sparkles-layer fixed inset-0 z-[34] pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {GLIDE_SPARKLES.map((sp, i) => (
            <span
              key={i}
              className="glide-sparkle absolute rounded-full"
              style={{
                left: sp.left,
                top: sp.top,
                width: `${sp.size}px`,
                height: `${sp.size}px`,
                animationDelay: sp.delay,
                animationDuration: sp.dur,
                backgroundColor: "#FFFFFF",
                backgroundImage:
                  "radial-gradient(circle, #FFFFFF 0%, #F1D9A2 62%, transparent 100%)",
                boxShadow: "0 0 12px rgba(255, 240, 195, 0.85)",
              }}
            />
          ))}
        </div>
      )}

      {/* During 2.6s -> 5.4s: staggered wave of detailed pastel & cobalt blue SVG butterflies */}
      {isOpening && (
        <div
          className="reveal-butterfly-layer fixed inset-0 z-[36] pointer-events-none overflow-hidden flex items-center justify-center"
          aria-hidden="true"
        >
          {BUTTERFLY_WAVE.map((bf) => (
            <div
              key={bf.id}
              className="wave-butterfly absolute"
              style={{
                animationDelay: bf.delay,
                animationDuration: bf.dur,
                "--sx": bf.sx,
                "--sy": bf.sy,
                "--mx": bf.mx,
                "--my": bf.my,
                "--ex": bf.ex,
                "--ey": bf.ey,
                "--r0": bf.r0,
                "--r1": bf.r1,
                "--r2": bf.r2,
              }}
            >
              <DetailedBlueButterfly
                className={bf.size}
                wingFill={bf.wingFill}
                wingAccent={bf.wingAccent}
                flapDuration={bf.flap}
              />
            </div>
          ))}
        </div>
      )}

      {/* Tiny unobtrusive corner Skip button visible ONLY during opening transition */}
      {isOpening && (
        <button
          type="button"
          onClick={onSkip}
          style={{
            backgroundColor: "#FAFBFD",
            backgroundImage:
              "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(238,243,254,0.92) 100%)",
          }}
          className="skip-btn-enter pointer-events-auto fixed top-3.5 right-3.5 z-[60] safe-top px-3.5 py-1.5 rounded-full border border-[#C9A96E]/80 text-[#1E2E4F] text-xs font-semibold shadow-soft backdrop-blur-sm transition-transform active:scale-95 hover:bg-white cursor-pointer"
          aria-label={lang === "kh" ? "រំលងចលនាបើក" : "Skip opening animation"}
        >
          <span className={lang === "kh" ? "font-kh-body" : "font-en-body"}>
            {lang === "kh" ? "រំលង" : "Skip"}
          </span>
        </button>
      )}
    </div>
  );
}
