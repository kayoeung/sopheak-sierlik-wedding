import React, { useState } from "react";
import { weddingData } from "../data/weddingData";
import { FineLineButterfly } from "./AmbientLayer";
import { GoldDivider, PastelFloralCorner } from "./Ornaments";

/**
 * 2x delicate pastel blue, lavender & champagne-gold butterflies sweeping
 * gracefully across the sunlit garden path as the frosted-glass gates open.
 */
const REVEAL_FLOCK = [
  {
    id: "focal-pair",
    variant: "together",
    color: "#7A9AE6",
    size: "w-[184px] h-[184px] sm:w-[220px] sm:h-[220px]",
    delay: "0.28s",
    duration: "2.45s",
    sx: "-24px",
    sy: "54px",
    mx: "20px",
    my: "-105px",
    ex: "110px",
    ey: "-295px",
    r0: "-8deg",
    r1: "5deg",
    r2: "12deg",
    s0: 0.52,
    s1: 1.0,
    s2: 1.1,
  },
  {
    id: "bf-left-1",
    variant: "dreamer",
    color: "#B3C7F9",
    size: "w-[92px] h-[104px] sm:w-[104px] sm:h-[118px]",
    delay: "0.34s",
    duration: "2.3s",
    sx: "-18px",
    sy: "30px",
    mx: "-92px",
    my: "-95px",
    ex: "-158px",
    ey: "-260px",
    r0: "6deg",
    r1: "-10deg",
    r2: "-18deg",
    s0: 0.42,
    s1: 0.94,
    s2: 0.86,
  },
  {
    id: "bf-right-1",
    variant: "freedom",
    color: "#C9A96E",
    size: "w-[96px] h-[112px] sm:w-[112px] sm:h-[128px]",
    delay: "0.38s",
    duration: "2.35s",
    sx: "18px",
    sy: "22px",
    mx: "86px",
    my: "-120px",
    ex: "156px",
    ey: "-290px",
    r0: "-6deg",
    r1: "8deg",
    r2: "16deg",
    s0: 0.4,
    s1: 0.95,
    s2: 0.88,
  },
  {
    id: "bf-left-2",
    variant: "magic",
    color: "#1E2E4F",
    size: "w-[82px] h-[90px] sm:w-[96px] sm:h-[104px]",
    delay: "0.46s",
    duration: "2.2s",
    sx: "-10px",
    sy: "36px",
    mx: "-58px",
    my: "-145px",
    ex: "-112px",
    ey: "-320px",
    r0: "-4deg",
    r1: "-14deg",
    r2: "-6deg",
    s0: 0.36,
    s1: 0.84,
    s2: 0.74,
  },
  {
    id: "bf-right-2",
    variant: "magic",
    color: "#7A9AE6",
    size: "w-[84px] h-[92px] sm:w-[96px] sm:h-[104px]",
    delay: "0.52s",
    duration: "2.25s",
    sx: "22px",
    sy: "38px",
    mx: "108px",
    my: "-62px",
    ex: "162px",
    ey: "-215px",
    r0: "8deg",
    r1: "14deg",
    r2: "20deg",
    s0: 0.42,
    s1: 0.86,
    s2: 0.75,
  },
  {
    id: "bf-top-1",
    variant: "hope",
    color: "#FAFBFD",
    size: "w-[76px] h-[90px] sm:w-[92px] sm:h-[108px]",
    delay: "0.58s",
    duration: "2.1s",
    sx: "0px",
    sy: "16px",
    mx: "-26px",
    my: "-175px",
    ex: "-46px",
    ey: "-340px",
    r0: "0deg",
    r1: "-8deg",
    r2: "4deg",
    s0: 0.35,
    s1: 0.86,
    s2: 0.78,
  },
];

/**
 * Silver-filigree arched inner ornament drawn on each frosted-glass gate leaf.
 */
function GateFiligreeLeaf({ flip = false }) {
  return (
    <svg
      viewBox="0 0 180 560"
      fill="none"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      {/* Outer arched silver frame matching the right gate half */}
      <path
        d="M14 544 V136 C14 70 68 24 178 18 V544 H14 Z"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeOpacity="0.92"
      />
      <path
        d="M24 534 V142 C24 82 74 38 168 32 V534 H24 Z"
        stroke="#C9A96E"
        strokeWidth="1.15"
        strokeOpacity="0.62"
      />
      {/* Delicate vertical filigree bar */}
      <path d="M96 50 V520" stroke="#B3C7F9" strokeOpacity="0.58" strokeWidth="1" />
      <path
        d="M96 140 C68 160 68 205 96 225 C124 205 124 160 96 140 Z"
        stroke="#FFFFFF"
        strokeOpacity="0.72"
        strokeWidth="1.2"
      />
      <path
        d="M96 340 C66 362 66 410 96 432 C126 410 126 362 96 340 Z"
        stroke="#FFFFFF"
        strokeOpacity="0.72"
        strokeWidth="1.2"
      />
      {/* Subtle floral scroll swirls along inner seam */}
      <path
        d="M178 90 C142 96 128 124 146 144 C156 154 170 150 176 140"
        stroke="#C9A96E"
        strokeOpacity="0.55"
        strokeWidth="1.1"
      />
      <path
        d="M178 468 C142 462 128 434 146 414 C156 404 170 408 176 418"
        stroke="#C9A96E"
        strokeOpacity="0.55"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export default function WaxSealGate({
  stage = "closed",
  lang,
  onToggleLang,
  guestName,
  onOpen,
}) {
  const [monogramFailed, setMonogramFailed] = useState(false);
  const dateDisplay = weddingData.event.dateShort.replaceAll("-", " . ");
  const isOpening = stage === "opening";
  const gardenPathUrl = `${import.meta.env.BASE_URL}images/garden-path.png`;

  const handleOpenClick = () => {
    if (stage !== "closed") return;
    onOpen();
  };

  return (
    <div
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
      {/* Sunlit fairytale garden path revealed when the 3D frosted gates swing open */}
      <img
        src={gardenPathUrl}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        className="gate-backdrop-img"
      />

      {/* Soft ethereal daylight veil over garden path for effortless butterfly readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% 44%, rgba(250, 251, 253, 0.22), rgba(179, 199, 249, 0.16) 72%, rgba(238, 243, 254, 0.28) 100%)",
        }}
        aria-hidden="true"
      />

      {/* 3D Frosted-Glass Double Gates swinging open via rotateY */}
      <div className="gate-doors-wrap" aria-hidden="true">
        <div className="gate-door gate-door-left">
          <GateFiligreeLeaf />
          <PastelFloralCorner
            position="tl"
            className="w-24 h-24 sm:w-32 sm:h-32 absolute top-0 left-0 opacity-90"
          />
          <PastelFloralCorner
            position="bl"
            className="w-20 h-20 sm:w-28 sm:h-28 absolute bottom-0 left-0 opacity-85"
          />
        </div>

        <div className="gate-door gate-door-right">
          <GateFiligreeLeaf flip />
          <PastelFloralCorner
            position="tr"
            className="w-24 h-24 sm:w-32 sm:h-32 absolute top-0 right-0 opacity-90"
          />
          <PastelFloralCorner
            position="br"
            className="w-20 h-20 sm:w-28 sm:h-28 absolute bottom-0 right-0 opacity-85"
          />
        </div>
      </div>

      {/* Centered crest, decoded ?g= guest name, and "ចុចដើម្បីបើក / Tap to Open" */}
      <div className="gate-content absolute inset-0 overflow-y-auto overflow-x-hidden flex items-start sm:items-center justify-center px-4 pt-20 sm:pt-12 pb-10">
        {/* Language switcher with generous clearance */}
        <div className="fixed top-3.5 right-3.5 z-20 safe-top">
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

        <div className="relative z-10 w-full max-w-[390px] flex flex-col items-center text-center animate-fade-up">
          <p
            className={`mb-4 text-[#1E2E4F] drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)] ${
              lang === "kh"
                ? "font-kh-display text-[1.18rem] sm:text-[1.42rem]"
                : "font-en-display text-2xl sm:text-3xl tracking-[0.18em] uppercase font-semibold"
            }`}
          >
            {lang === "kh" ? "សិរីមង្គលអាពាហ៍ពិពាហ៍" : "Wedding Invitation"}
          </p>

          {/* Frosted Pearl "S & S" Crest Medallion (gradient-protected for Force Dark) */}
          <div className="relative flex items-center justify-center my-1">
            {isOpening && (
              <span
                className="seal-glow-ripple pointer-events-none absolute w-36 h-36 rounded-full"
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
                  "linear-gradient(145deg, #FFFFFF 0%, #EEF3FE 55%, #DCE7FC 100%)",
              }}
              className="crest-glow-pulse relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-2 border-2 border-[#FFFFFF] ring-1 ring-[#C9A96E]/80 flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-[1.03] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2E4F]"
              aria-label="ចុចដើម្បីបើក / Tap to Open"
            >
              <div className="monogram-circle w-full h-full rounded-full border border-[#B3C7F9] flex flex-col items-center justify-center px-3 shadow-inner">
                <span className="font-en-display text-[2.25rem] sm:text-[2.7rem] font-semibold tracking-[0.06em] text-[#1E2E4F] leading-none">
                  S <span className="italic font-normal text-[#8A6B32]">&amp;</span> S
                </span>
                {!monogramFailed ? (
                  <img
                    src={weddingData.media.monogram}
                    alt={`${weddingData.couple.groom.shortKh} & ${weddingData.couple.bride.shortKh}`}
                    onError={() => setMonogramFailed(true)}
                    className="w-16 sm:w-20 h-auto mt-1 opacity-85 object-contain select-none"
                  />
                ) : (
                  <span className="font-kh-body text-[11px] font-semibold text-[#1E2E4F]/85 mt-1">
                    {weddingData.couple.groom.shortKh} &amp; {weddingData.couple.bride.shortKh}
                  </span>
                )}
              </div>
              <span
                className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-[#C9A96E]/70"
                aria-hidden="true"
              />
            </button>
          </div>

          <p className="mt-4 font-en-display text-[1.3rem] sm:text-[1.5rem] font-semibold tracking-[0.18em] text-[#1E2E4F]">
            {weddingData.couple.groom.nameEn}{" "}
            <span className="italic font-normal text-[#8A6B32]">&amp;</span>{" "}
            {weddingData.couple.bride.nameEn}
          </p>
          <p className="mt-0.5 font-en-display text-sm tracking-[0.26em] text-[#1E2E4F]/85 font-semibold">
            {dateDisplay}
          </p>

          <GoldDivider className="max-w-[165px] mx-auto my-4" />

          {/* Decoded ?g= Personalized Guest Plaque */}
          <div
            style={{
              backgroundColor: "#FAFBFD",
              backgroundImage:
                "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(238,243,254,0.95) 100%)",
            }}
            className="w-full max-w-[310px] rounded-2xl border border-[#C9A96E]/75 px-4 py-3 mb-5 shadow-soft"
          >
            <p
              className={`text-[11px] text-[#8A6B32] font-semibold mb-0.5 ${
                lang === "kh"
                  ? "font-kh-body"
                  : "font-en-body uppercase tracking-[0.2em]"
              }`}
            >
              {lang === "kh" ? "សូមគោរពអញ្ជើញ" : "Cordially Inviting"}
            </p>
            <p className="font-kh-body font-semibold text-[#1E2E4F] text-[1.06rem] sm:text-[1.16rem] leading-[1.7] break-words">
              {guestName}
            </p>
          </div>

          {/* Primary Open Gates CTA Button */}
          <button
            type="button"
            disabled={isOpening}
            onClick={handleOpenClick}
            style={{
              backgroundColor: "#1E2E4F",
              backgroundImage:
                "linear-gradient(135deg, #1E2E4F 0%, #2B406C 100%)",
            }}
            className="inline-flex flex-col items-center justify-center px-8 py-3 rounded-full border border-[#C9A96E] text-[#FAFBFD] shadow-card transition-transform duration-200 hover:scale-[1.03] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2E4F] focus-visible:ring-offset-2 cursor-pointer"
          >
            <span className="font-kh-body font-semibold text-sm leading-snug">
              ចុចដើម្បីបើក
            </span>
            <span className="font-en-body text-[11px] tracking-[0.14em] uppercase text-[#B3C7F9]">
              Tap to Open
            </span>
          </button>

          <p
            className={`mt-4 text-[11px] text-[#1E2E4F]/80 font-medium ${
              lang === "kh" ? "font-kh-body" : "font-en-body tracking-wide"
            }`}
          >
            {lang === "kh"
              ? `${weddingData.venue.nameKh} • ខេត្តកោះកុង`
              : `${weddingData.venue.nameEn} • Koh Kong Province`}
          </p>
        </div>
      </div>

      {/* Delicate 2x blue/gold butterflies sweeping across the open garden path */}
      {isOpening && (
        <div
          className="reveal-butterfly-layer fixed inset-0 z-30 pointer-events-none overflow-hidden flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="relative translate-y-16 sm:translate-y-20">
            {REVEAL_FLOCK.map((bf) => (
              <div
                key={bf.id}
                className="reveal-butterfly absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2"
                style={{
                  animationDuration: bf.duration,
                  animationDelay: bf.delay,
                  "--sx": bf.sx,
                  "--sy": bf.sy,
                  "--mx": bf.mx,
                  "--my": bf.my,
                  "--ex": bf.ex,
                  "--ey": bf.ey,
                  "--r0": bf.r0,
                  "--r1": bf.r1,
                  "--r2": bf.r2,
                  "--s0": bf.s0,
                  "--s1": bf.s1,
                  "--s2": bf.s2,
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
        </div>
      )}
    </div>
  );
}
