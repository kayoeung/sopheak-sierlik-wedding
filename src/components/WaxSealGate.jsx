import React, { useState } from "react";
import { weddingData } from "../data/weddingData";
import { FineLineButterfly } from "./AmbientLayer";
import {
  ButterflyMotif,
  GoldDivider,
  HangingVineGarland,
  LotusSealIcon,
  NotchedPlaque,
} from "./Ornaments";

const COVER_MOTES = [
  { left: "14%", top: "24%", size: 4, duration: "6.5s", delay: "0s", dx: "16px", opacity: 0.65 },
  { left: "26%", top: "62%", size: 3.5, duration: "7.8s", delay: "1.4s", dx: "-14px", opacity: 0.55 },
  { left: "62%", top: "28%", size: 4.5, duration: "7s", delay: "0.8s", dx: "-18px", opacity: 0.6 },
  { left: "78%", top: "58%", size: 3.5, duration: "8.8s", delay: "3.1s", dx: "14px", opacity: 0.58 },
  { left: "86%", top: "22%", size: 4, duration: "6.9s", delay: "1.9s", dx: "-12px", opacity: 0.56 },
];

/**
 * Slow, graceful flying butterfly reveal launched behind the wax seal on tap:
 * 1 focal pair (#7 Together) gliding diagonally across center + 7 smaller
 * fine-line butterflies (#1 Dreamer, #3 Freedom, #11 Magic, #4 Balance, #10 Hope)
 * fluttering upward and outward.
 */
const REVEAL_FLOCK = [
  // Focal graceful pair gliding smoothly diagonally across the center (2x base size)
  {
    id: "focal-pair",
    variant: "together",
    color: "#C9A96E",
    size: "w-[192px] h-[192px] sm:w-[224px] sm:h-[224px]",
    delay: "0.08s",
    duration: "2.15s",
    sx: "-14px",
    sy: "30px",
    mx: "18px",
    my: "-110px",
    ex: "92px",
    ey: "-290px",
    r0: "-8deg",
    r1: "5deg",
    r2: "12deg",
    s0: 0.55,
    s1: 1.02,
    s2: 1.12,
  },
  // 7 smaller delicate butterflies fluttering slowly upward & outward (2x base size)
  {
    id: "bf-left-1",
    variant: "dreamer",
    color: "#C9A96E",
    size: "w-[88px] h-[96px] sm:w-[96px] sm:h-[112px]",
    delay: "0.12s",
    duration: "2.05s",
    sx: "-18px",
    sy: "16px",
    mx: "-86px",
    my: "-95px",
    ex: "-148px",
    ey: "-265px",
    r0: "6deg",
    r1: "-10deg",
    r2: "-18deg",
    s0: 0.42,
    s1: 0.92,
    s2: 0.85,
  },
  {
    id: "bf-right-1",
    variant: "freedom",
    color: "#7A9AE6",
    size: "w-[96px] h-[112px] sm:w-[112px] sm:h-[128px]",
    delay: "0.16s",
    duration: "2.1s",
    sx: "18px",
    sy: "10px",
    mx: "78px",
    my: "-120px",
    ex: "146px",
    ey: "-295px",
    r0: "-6deg",
    r1: "8deg",
    r2: "16deg",
    s0: 0.4,
    s1: 0.94,
    s2: 0.86,
  },
  {
    id: "bf-left-2",
    variant: "magic",
    color: "#1E2E4F",
    size: "w-[80px] h-[88px] sm:w-[96px] sm:h-[104px]",
    delay: "0.24s",
    duration: "1.95s",
    sx: "-8px",
    sy: "22px",
    mx: "-52px",
    my: "-145px",
    ex: "-102px",
    ey: "-320px",
    r0: "-4deg",
    r1: "-14deg",
    r2: "-6deg",
    s0: 0.36,
    s1: 0.82,
    s2: 0.72,
  },
  {
    id: "bf-right-2",
    variant: "magic",
    color: "#C9A96E",
    size: "w-[80px] h-[88px] sm:w-[96px] sm:h-[104px]",
    delay: "0.28s",
    duration: "2.0s",
    sx: "22px",
    sy: "26px",
    mx: "108px",
    my: "-62px",
    ex: "162px",
    ey: "-210px",
    r0: "8deg",
    r1: "14deg",
    r2: "20deg",
    s0: 0.42,
    s1: 0.85,
    s2: 0.75,
  },
  {
    id: "bf-top-1",
    variant: "hope",
    color: "#7A9AE6",
    size: "w-[72px] h-[88px] sm:w-[88px] sm:h-[104px]",
    delay: "0.34s",
    duration: "1.9s",
    sx: "0px",
    sy: "12px",
    mx: "-26px",
    my: "-175px",
    ex: "-48px",
    ey: "-340px",
    r0: "0deg",
    r1: "-8deg",
    r2: "4deg",
    s0: 0.35,
    s1: 0.85,
    s2: 0.78,
  },
  {
    id: "bf-low-left",
    variant: "balance",
    color: "#1E2E4F",
    size: "w-[72px] h-[80px] sm:w-[88px] sm:h-[96px]",
    delay: "0.3s",
    duration: "2.0s",
    sx: "-24px",
    sy: "34px",
    mx: "-116px",
    my: "-48px",
    ex: "-165px",
    ey: "-175px",
    r0: "-10deg",
    r1: "-16deg",
    r2: "-22deg",
    s0: 0.38,
    s1: 0.78,
    s2: 0.7,
  },
  {
    id: "bf-right-3",
    variant: "dreamer",
    color: "#B3C7F9",
    size: "w-[88px] h-[96px] sm:w-[96px] sm:h-[112px]",
    delay: "0.38s",
    duration: "1.9s",
    sx: "10px",
    sy: "28px",
    mx: "56px",
    my: "-155px",
    ex: "118px",
    ey: "-330px",
    r0: "5deg",
    r1: "12deg",
    r2: "18deg",
    s0: 0.38,
    s1: 0.88,
    s2: 0.8,
  },
];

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

  const handleSealClick = () => {
    // Guard against double-taps while the graceful reveal sequence runs
    if (stage !== "closed") return;
    onOpen();
  };

  return (
    <div
      className={`split-gate overflow-hidden ${
        isOpening ? "is-opening pointer-events-none" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={isOpening}
      aria-label={
        lang === "kh"
          ? "គម្របលិខិតអញ្ជើញអាពាហ៍ពិពាហ៍"
          : "Wedding Invitation Cover"
      }
    >
      {/* Light-mode Periwinkle Blue -> Ice Mist cover layer dissolving smoothly */}
      <div className="gate-door gate-door-left" aria-hidden="true">
        <div className="absolute inset-y-8 left-4 right-3 border border-[#C9A96E]/35 rounded-l-3xl pointer-events-none hidden sm:block" />
      </div>
      <div className="gate-door gate-door-right" aria-hidden="true">
        <div className="absolute inset-y-8 right-4 left-3 border border-[#C9A96E]/35 rounded-r-3xl pointer-events-none hidden sm:block" />
      </div>

      {/* Scrollable centered cover content with generous mobile top clearance */}
      <div className="gate-content absolute inset-0 overflow-y-auto overflow-x-hidden flex items-start sm:items-center justify-center px-4 pt-24 sm:pt-28 pb-12">
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 50% 34%, rgba(250,251,253,0.68), transparent 60%)",
          }}
          aria-hidden="true"
        />

        {/* Slim hanging vines anchored cleanly along top edge */}
        <div className="fixed top-0 inset-x-0 flex justify-between pointer-events-none opacity-60 max-w-3xl mx-auto">
          <HangingVineGarland className="w-[46%] min-w-[155px] h-14 sm:h-20 origin-top animate-sway-slow" />
          <HangingVineGarland
            className="w-[46%] min-w-[155px] h-14 sm:h-20 origin-top animate-sway-reverse"
            flip
          />
        </div>

        {/* Cover gold shimmer motes */}
        <div
          className="fixed inset-0 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {COVER_MOTES.map((mote, i) => (
            <span
              key={i}
              className="ambient-mote"
              style={{
                left: mote.left,
                top: mote.top,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                backgroundColor: "#C9A96E",
                backgroundImage:
                  "radial-gradient(circle, #FFF8E6 0%, #C9A96E 65%, transparent 100%)",
                boxShadow: "0 0 10px rgba(201,169,110,0.55)",
                animationDuration: mote.duration,
                animationDelay: mote.delay,
                "--mote-dx": mote.dx,
                "--mote-opacity": mote.opacity,
              }}
            />
          ))}
        </div>

        {/* Delicate ambient butterflies kept along side edges below top title */}
        <ButterflyMotif
          className="w-[64px] h-[56px] fixed top-36 -left-2 sm:left-10 opacity-45 animate-float-slow pointer-events-none"
          color="#1E2E4F"
        />
        <ButterflyMotif
          className="w-[64px] h-[56px] fixed bottom-16 -right-1 sm:right-10 opacity-50 animate-float-slow pointer-events-none"
          color="#C9A96E"
        />

        {/* Language switcher on cover */}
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

        {/* Main centered cover composition */}
        <div className="relative z-10 w-full max-w-[400px] flex flex-col items-center text-center animate-fade-up">
          <p
            className={`mb-4 text-[#1E2E4F] ${
              lang === "kh"
                ? "font-kh-display text-[1.2rem] sm:text-[1.45rem]"
                : "font-en-display text-2xl sm:text-3xl tracking-[0.18em] uppercase font-semibold"
            }`}
          >
            {lang === "kh" ? "សិរីមង្គលអាពាហ៍ពិពាហ៍" : "Wedding Invitation"}
          </p>

          {/* Pearl White monogram circle protected with linear-gradient against Force Dark */}
          <div
            style={{
              backgroundColor: "#FAFBFD",
              backgroundImage:
                "linear-gradient(135deg, #FFFFFF 0%, #EEF3FE 55%, #B3C7F9 100%)",
            }}
            className="relative my-1.5 p-1.5 rounded-full shadow-luxe"
          >
            <div className="monogram-circle w-44 h-44 sm:w-48 sm:h-48 rounded-full border border-[#C9A96E]/80 flex items-center justify-center p-5 shadow-inner">
              {!monogramFailed ? (
                <img
                  src={weddingData.media.monogram}
                  alt={`${weddingData.couple.groom.shortKh} & ${weddingData.couple.bride.shortKh}`}
                  onError={() => setMonogramFailed(true)}
                  className="w-full h-full object-contain select-none"
                />
              ) : (
                <p className="font-kh-display text-lg text-[#1E2E4F]">
                  {weddingData.couple.groom.shortKh}
                  <br />
                  <span className="text-[#8A6B32]">&amp;</span>
                  <br />
                  {weddingData.couple.bride.shortKh}
                </p>
              )}
            </div>
            <span
              className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-[#C9A96E]/75"
              aria-hidden="true"
            />
          </div>

          <p className="mt-4 font-en-display text-[1.4rem] sm:text-2xl font-semibold tracking-[0.18em] text-[#1E2E4F]">
            {weddingData.couple.groom.nameEn}{" "}
            <span className="text-[#8A6B32] italic font-normal">&amp;</span>{" "}
            {weddingData.couple.bride.nameEn}
          </p>

          <p className="mt-1 font-en-display text-sm tracking-[0.26em] text-[#1E2E4F]/85 font-semibold">
            {dateDisplay}
          </p>

          <GoldDivider className="max-w-[175px] mx-auto my-4" />

          <p
            className={`text-xs mb-1.5 text-[#8A6B32] font-semibold ${
              lang === "kh"
                ? "font-kh-body"
                : "font-en-body uppercase tracking-[0.22em]"
            }`}
          >
            {lang === "kh" ? "សូមគោរពអញ្ជើញ" : "Cordially Inviting"}
          </p>

          <NotchedPlaque variant="light" className="w-full max-w-[330px] mb-6 py-3">
            <p className="font-kh-body font-semibold text-[#1E2E4F] text-[1.08rem] sm:text-[1.18rem] leading-[1.75] break-words">
              {guestName}
            </p>
          </NotchedPlaque>

          {/* Interactive Champagne Gold Wax Seal Trigger with soft glow ripple on tap */}
          <div className="relative flex items-center justify-center">
            {isOpening && (
              <span
                className="seal-glow-ripple pointer-events-none absolute w-24 h-24 rounded-full"
                aria-hidden="true"
              />
            )}

            <button
              type="button"
              disabled={isOpening}
              onClick={handleSealClick}
              className={`wax-seal-btn relative w-[90px] h-[90px] sm:w-[96px] sm:h-[96px] rounded-full flex flex-col items-center justify-center text-[#1E2E4F] transition-transform duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2E4F] focus-visible:ring-offset-4 focus-visible:ring-offset-[#EEF3FE] ${
                isOpening
                  ? "seal-dissolve cursor-default"
                  : "animate-seal-pulse hover:scale-105 cursor-pointer"
              }`}
              aria-label={
                lang === "kh"
                  ? "ចុចលើត្រាមាស ដើម្បីបើកលិខិតអញ្ជើញ"
                  : "Tap the gold seal to open your invitation"
              }
            >
              <span
                className="absolute inset-[7px] rounded-full border border-[#FAFBFD]/65 pointer-events-none"
                aria-hidden="true"
              />
              <span
                className="absolute inset-[11px] rounded-full border border-[#7A5922]/30 pointer-events-none"
                aria-hidden="true"
              />
              <LotusSealIcon className="w-8 h-8 text-[#1E2E4F] mb-0.5" />
              <span className="font-en-display text-[11px] tracking-[0.22em] font-bold text-[#1E2E4F] uppercase">
                Open
              </span>
            </button>
          </div>

          <p
            className={`mt-3.5 text-xs sm:text-[0.84rem] text-[#1E2E4F] font-medium max-w-[260px] ${
              lang === "kh" ? "font-kh-body" : "font-en-body"
            }`}
          >
            {lang === "kh"
              ? "ចុចលើត្រាមាស ដើម្បីបើកលិខិតអញ្ជើញ"
              : "Tap the gold seal to open your invitation"}
          </p>

          <p
            className={`mt-3 text-[11px] text-[#1E2E4F]/75 ${
              lang === "kh" ? "font-kh-body" : "font-en-body tracking-wide"
            }`}
          >
            {lang === "kh"
              ? `${weddingData.venue.nameKh} • ខេត្តកោះកុង`
              : `${weddingData.venue.nameEn} • Koh Kong Province`}
          </p>
        </div>
      </div>

      {/* Graceful flying butterfly reveal overlay (GPU transform/opacity, zero pointer blocking) */}
      {isOpening && (
        <div
          className="reveal-butterfly-layer fixed inset-0 z-30 pointer-events-none overflow-hidden flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="relative translate-y-24 sm:translate-y-28">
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
