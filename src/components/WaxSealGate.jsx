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
  { left: "14%", top: "24%", size: 4, duration: "6.5s", delay: "0s", dx: "16px", opacity: 0.65 },
  { left: "26%", top: "62%", size: 3.5, duration: "7.8s", delay: "1.4s", dx: "-14px", opacity: 0.55 },
  { left: "62%", top: "28%", size: 4.5, duration: "7s", delay: "0.8s", dx: "-18px", opacity: 0.6 },
  { left: "78%", top: "58%", size: 3.5, duration: "8.8s", delay: "3.1s", dx: "14px", opacity: 0.58 },
  { left: "86%", top: "22%", size: 4, duration: "6.9s", delay: "1.9s", dx: "-12px", opacity: 0.56 },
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
      {/* Light-mode Periwinkle Blue -> Ice Mist split-curtain double doors */}
      <div className="gate-door gate-door-left" aria-hidden="true">
        <div className="absolute inset-y-8 left-4 right-3 border border-[#C9A96E]/35 rounded-l-3xl pointer-events-none hidden sm:block" />
      </div>
      <div className="gate-door gate-door-right" aria-hidden="true">
        <div className="absolute inset-y-8 right-4 left-3 border border-[#C9A96E]/35 rounded-r-3xl pointer-events-none hidden sm:block" />
      </div>

      {/* Scrollable centered cover content with extra top clearance for mobile */}
      <div className="gate-content absolute inset-0 overflow-y-auto flex items-start sm:items-center justify-center px-4 pt-24 sm:pt-28 pb-12">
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

        {/* Delicate butterflies kept below the top title band */}
        <ButterflyMotif
          className="w-8 h-7 fixed top-36 left-3 sm:left-14 opacity-60 animate-float-slow pointer-events-none"
          color="#1E2E4F"
        />
        <ButterflyMotif
          className="w-8 h-7 fixed bottom-14 right-4 sm:right-14 opacity-65 animate-float-slow pointer-events-none"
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
          {/* Solid Midnight Navy heading (clear contrast & Force Dark safe) */}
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

          {/* Solid Midnight Navy English couple name */}
          <p className="mt-4 font-en-display text-[1.4rem] sm:text-2xl font-semibold tracking-[0.18em] text-[#1E2E4F]">
            {weddingData.couple.groom.nameEn}{" "}
            <span className="text-[#8A6B32] italic font-normal">&amp;</span>{" "}
            {weddingData.couple.bride.nameEn}
          </p>

          <p className="mt-1 font-en-display text-sm tracking-[0.26em] text-[#1E2E4F]/85 font-semibold">
            {dateDisplay}
          </p>

          <GoldDivider className="max-w-[175px] mx-auto my-4" />

          {/* Notched-corner light plaque holding personalized guest name */}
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

          {/* Interactive Champagne Gold Wax Seal Trigger */}
          <button
            type="button"
            onClick={onOpen}
            className="wax-seal-btn animate-seal-pulse relative w-[90px] h-[90px] sm:w-[96px] sm:h-[96px] rounded-full flex flex-col items-center justify-center text-[#1E2E4F] transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2E4F] focus-visible:ring-offset-4 focus-visible:ring-offset-[#EEF3FE] cursor-pointer"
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
    </div>
  );
}
