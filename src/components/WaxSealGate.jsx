import React, { useState } from "react";
import { weddingData } from "../data/weddingData";
import {
  ButterflyMotif,
  GoldDivider,
  HangingVineGarland,
  LotusSealIcon,
  NotchedPlaque,
} from "./Ornaments";

const COVER_MOTES = [
  { left: "14%", top: "24%", size: 4, duration: "6.5s", delay: "0s", dx: "16px", opacity: 0.72 },
  { left: "26%", top: "62%", size: 3.5, duration: "7.8s", delay: "1.4s", dx: "-14px", opacity: 0.6 },
  { left: "42%", top: "38%", size: 3, duration: "8.4s", delay: "2.6s", dx: "12px", opacity: 0.52 },
  { left: "62%", top: "28%", size: 4.5, duration: "7s", delay: "0.8s", dx: "-18px", opacity: 0.7 },
  { left: "78%", top: "58%", size: 3.5, duration: "8.8s", delay: "3.1s", dx: "14px", opacity: 0.64 },
  { left: "86%", top: "22%", size: 4, duration: "6.9s", delay: "1.9s", dx: "-12px", opacity: 0.68 },
];

export default function WaxSealGate({
  isOpen,
  lang,
  onToggleLang,
  guestName,
  onOpen,
}) {
  const [monogramFailed, setMonogramFailed] = useState(false);
  const dateDisplay = weddingData.event.dateShort.replaceAll("-", " . ");

  return (
    <div
      className={`split-gate ${isOpen ? "is-opened" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={isOpen}
      aria-label={
        lang === "kh"
          ? "គម្របលិខិតអញ្ជើញអាពាហ៍ពិពាហ៍"
          : "Wedding Invitation Cover"
      }
    >
      {/* Split-curtain double doors */}
      <div className="gate-door gate-door-left" aria-hidden="true">
        <div
          className="absolute inset-y-8 left-4 right-3 border border-[#C9A96E]/25 rounded-l-3xl pointer-events-none hidden sm:block"
        />
      </div>
      <div className="gate-door gate-door-right" aria-hidden="true">
        <div
          className="absolute inset-y-8 right-4 left-3 border border-[#C9A96E]/25 rounded-r-3xl pointer-events-none hidden sm:block"
        />
      </div>

      {/* Centered moonlight radial halo & drifting gold dust motes */}
      <div className="gate-content absolute inset-0 overflow-y-auto flex items-center justify-center px-4 py-12">
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 34%, rgba(179,199,249,0.22), transparent 58%)",
          }}
          aria-hidden="true"
        />

        {/* Hanging translucent periwinkle & gold vines along cover top */}
        <div className="fixed top-0 inset-x-0 flex justify-between pointer-events-none opacity-80 max-w-3xl mx-auto">
          <HangingVineGarland className="w-1/2 min-w-[200px] h-24 sm:h-32 origin-top animate-sway-slow" />
          <HangingVineGarland
            className="w-1/2 min-w-[200px] h-24 sm:h-32 origin-top animate-sway-reverse"
            flip
          />
        </div>

        {/* Cover gold shimmer motes */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {COVER_MOTES.map((mote, i) => (
            <span
              key={i}
              className="ambient-mote"
              style={{
                left: mote.left,
                top: mote.top,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                background:
                  "radial-gradient(circle, #FFF8E6 0%, #C9A96E 65%, transparent 100%)",
                boxShadow: "0 0 10px rgba(201,169,110,0.65)",
                animationDuration: mote.duration,
                animationDelay: mote.delay,
                "--mote-dx": mote.dx,
                "--mote-opacity": mote.opacity,
              }}
            />
          ))}
        </div>

        {/* Floating delicate butterflies */}
        <ButterflyMotif
          className="w-10 h-8 fixed top-20 left-5 sm:left-16 opacity-65 animate-float-slow pointer-events-none"
          color="#B3C7F9"
        />
        <ButterflyMotif
          className="w-9 h-7 fixed bottom-16 right-6 sm:right-16 opacity-65 animate-float-slow pointer-events-none"
          color="#C9A96E"
        />

        {/* Language switcher on cover */}
        <div className="fixed top-4 right-4 z-20 safe-top">
          <div
            className="inline-flex items-center rounded-full bg-[#131F37]/80 backdrop-blur-md border border-[#C9A96E]/55 p-0.5 shadow-soft"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLang("kh")}
              className={`px-3 py-1 rounded-full text-xs font-medium font-kh-body transition-colors ${
                lang === "kh"
                  ? "bg-[#C9A96E] text-[#1E2E4F]"
                  : "text-[#EEF3FE]/80 hover:text-[#FAFBFD]"
              }`}
            >
              ខ្មែរ
            </button>
            <button
              type="button"
              onClick={() => onToggleLang("en")}
              className={`px-3 py-1 rounded-full text-xs font-medium font-en-body transition-colors ${
                lang === "en"
                  ? "bg-[#C9A96E] text-[#1E2E4F]"
                  : "text-[#EEF3FE]/80 hover:text-[#FAFBFD]"
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Main centered cover composition */}
        <div className="relative z-10 w-full max-w-[420px] flex flex-col items-center text-center animate-fade-up">
          <p
            className={`foil-gold-text animate-shimmer mb-3 ${
              lang === "kh"
                ? "font-kh-display text-[1.2rem] sm:text-[1.45rem]"
                : "font-en-display text-2xl sm:text-3xl tracking-[0.18em] uppercase font-semibold"
            }`}
          >
            {lang === "kh" ? "សិរីមង្គលអាពាហ៍ពិពាហ៍" : "Wedding Invitation"}
          </p>

          {/* Pearl White luminous medallion showcasing midnight-navy monogram.png */}
          <div className="relative my-2 p-1.5 rounded-full bg-gradient-to-br from-[#FAFBFD] via-[#EEF3FE] to-[#B3C7F9] shadow-luxe">
            <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-[#FAFBFD] border border-[#C9A96E]/75 flex items-center justify-center p-5 shadow-inner">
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
                  <span className="text-[#C9A96E]">&amp;</span>
                  <br />
                  {weddingData.couple.bride.shortKh}
                </p>
              )}
            </div>
            {/* Decorative outer hairline ring */}
            <span
              className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-[#C9A96E]/60"
              aria-hidden="true"
            />
          </div>

          <p className="mt-4 foil-pearl-text font-en-display text-xl sm:text-2xl font-medium tracking-[0.22em]">
            {weddingData.couple.groom.nameEn} &amp; {weddingData.couple.bride.nameEn}
          </p>

          <p className="mt-1.5 font-en-display text-sm tracking-[0.28em] text-[#B3C7F9] font-medium">
            {dateDisplay}
          </p>

          <GoldDivider className="max-w-[180px] mx-auto my-5" />

          {/* Notched-corner double-border plaque holding personalized guest name */}
          <p
            className={`text-xs mb-2 text-[#C9A96E] ${
              lang === "kh"
                ? "font-kh-body font-medium"
                : "font-en-body uppercase tracking-[0.22em]"
            }`}
          >
            {lang === "kh" ? "សូមគោរពអញ្ជើញ" : "Cordially Inviting"}
          </p>

          <NotchedPlaque variant="dark" className="w-full max-w-[340px] mb-7">
            <p className="font-kh-body font-semibold text-[#FAFBFD] text-[1.08rem] sm:text-[1.18rem] leading-[1.75] break-words">
              {guestName}
            </p>
          </NotchedPlaque>

          {/* Interactive Champagne Gold Wax Seal Trigger */}
          <button
            type="button"
            onClick={onOpen}
            className="wax-seal-btn animate-seal-pulse relative w-[92px] h-[92px] sm:w-[98px] sm:h-[98px] rounded-full flex flex-col items-center justify-center text-[#1E2E4F] transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFBFD] focus-visible:ring-offset-4 focus-visible:ring-offset-[#1E2E4F] cursor-pointer"
            aria-label={
              lang === "kh"
                ? "ចុចលើត្រាមាស ដើម្បីបើកលិខិតអញ្ជើញ"
                : "Tap the gold seal to open your invitation"
            }
          >
            <span
              className="absolute inset-[7px] rounded-full border border-[#FAFBFD]/60 pointer-events-none"
              aria-hidden="true"
            />
            <span
              className="absolute inset-[11px] rounded-full border border-[#7A5922]/30 pointer-events-none"
              aria-hidden="true"
            />
            <LotusSealIcon className="w-8 h-8 text-[#1E2E4F]/90 mb-0.5" />
            <span className="font-en-display text-[11px] tracking-[0.22em] font-bold text-[#1E2E4F] uppercase">
              Open
            </span>
          </button>

          <p
            className={`mt-4 text-xs sm:text-[0.84rem] text-[#EEF3FE]/85 max-w-[260px] ${
              lang === "kh" ? "font-kh-body" : "font-en-body"
            }`}
          >
            {lang === "kh"
              ? "ចុចលើត្រាមាស ដើម្បីបើកលិខិតអញ្ជើញ"
              : "Tap the gold seal to open your invitation"}
          </p>

          <p
            className={`mt-4 text-[11px] text-[#B3C7F9]/75 ${
              lang === "kh" ? "font-kh-body" : "font-en-body tracking-wide"
            }`}
          >
            {lang === "kh"
              ? `${weddingData.venue.nameKh} • ខេត្តកោះកុង`
              : `${weddingData.venue.nameEn} • Koh Kong Province`}
          </p>
        </div>
      </div>
    </div>
  );
}
