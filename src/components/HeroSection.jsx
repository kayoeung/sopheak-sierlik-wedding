import React from "react";
import { Calendar, ChevronDown, Heart, MapPin } from "lucide-react";
import { weddingData } from "../data/weddingData";
import {
  BotanicalSprig,
  ButterflyMotif,
  GoldDivider,
  HangingVineGarland,
  ScallopedLaceDivider,
} from "./Ornaments";
import { CambodianMountainsBackdrop } from "./CambodianLandscapes";
import CountdownSection from "./CountdownSection";

export default function HeroSection({ lang }) {
  const { couple, event, venue, media } = weddingData;

  const scrollToFormal = () => {
    const el = document.getElementById("invitation");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden hero-backdrop text-[#1E2E4F] pt-12 sm:pt-16"
    >
      {/* Subtle bright periwinkle radial wash behind portrait */}
      <div
        className="absolute inset-x-0 top-12 h-80 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% 45%, rgba(250,251,253,0.62), transparent 64%)",
        }}
        aria-hidden="true"
      />

      {/* Butterflies placed cleanly beside the portrait arch, well below heading text */}
      <ButterflyMotif
        className="w-8 h-7 absolute top-44 left-2 sm:left-8 opacity-55 animate-float-slow pointer-events-none"
        color="#1E2E4F"
      />
      <ButterflyMotif
        className="w-8 h-7 absolute top-48 right-2 sm:right-8 opacity-65 animate-float-slow pointer-events-none"
        color="#C9A96E"
      />

      <div className="relative z-10 max-w-2xl mx-auto px-4 pb-6 sm:pb-8">
        {/* Top ceremonial heading in solid high-contrast Midnight Navy */}
        <div className="text-center mb-5 sm:mb-6">
          <p
            className={`text-[#1E2E4F] font-semibold mb-2 ${
              lang === "kh"
                ? "font-kh-body tracking-[0.08em] text-xs sm:text-[0.86rem]"
                : "font-en-body text-[11px] uppercase tracking-[0.26em]"
            }`}
          >
            {lang === "kh"
              ? "សិរីមង្គលអាពាហ៍ពិពាហ៍"
              : "The Wedding Celebration Of"}
          </p>

          <h1
            className={`text-[#1E2E4F] ${
              lang === "kh"
                ? "font-kh-display text-[1.35rem] sm:text-[1.95rem] leading-[1.78]"
                : "font-en-display text-[2.3rem] sm:text-[3.2rem] font-semibold tracking-wide leading-[1.15]"
            }`}
          >
            <span>{lang === "kh" ? couple.groom.nameKh : couple.groom.nameEn}</span>
            <span className="inline-block mx-2.5 sm:mx-3.5 text-[#8A6B32] font-en-display italic font-normal text-[1.18em]">
              &amp;
            </span>
            <span>{lang === "kh" ? couple.bride.nameKh : couple.bride.nameEn}</span>
          </h1>

          <p
            className={`mt-1 text-sm font-semibold text-[#1E2E4F]/80 ${
              lang === "kh"
                ? "font-en-display tracking-[0.22em] uppercase text-[0.84rem] sm:text-[0.94rem]"
                : "font-kh-body"
            }`}
          >
            {lang === "kh"
              ? `${couple.groom.nameEn} & ${couple.bride.nameEn}`
              : `${couple.groom.nameKh} & ${couple.bride.nameKh}`}
          </p>
        </div>

        {/* Scalloped Arched / Oval Portrait Bezel with overlapping hanging floral vine */}
        <div className="relative max-w-[360px] sm:max-w-[420px] mx-auto pt-2">
          <HangingVineGarland className="w-[82%] mx-auto h-12 sm:h-16 absolute -top-2 left-1/2 -translate-x-1/2 z-20 pointer-events-none opacity-85 drop-shadow-sm" />

          <div className="hero-bezel">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[24px] bg-[#EEF3FE] aspect-[4/3.1] sm:aspect-[16/10.5]">
              <img
                src={media.heroPhoto}
                alt={`${couple.groom.fullNameEn} & ${couple.bride.fullNameEn}`}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-[56%_60%] transition-transform duration-1000 hover:scale-[1.03]"
              />
            </div>
          </div>

          <BotanicalSprig className="w-24 sm:w-28 h-10 absolute -bottom-4 -left-3 sm:-left-6 pointer-events-none z-20" />
          <BotanicalSprig
            className="w-24 sm:w-28 h-10 absolute -bottom-4 -right-3 sm:-right-6 pointer-events-none z-20"
            flip
          />
        </div>

        {/* Date, Lunar Date & Venue Summary Pearl White Card */}
        <div className="light-glass-card mt-6 sm:mt-7 max-w-lg mx-auto rounded-3xl border border-[#C9A96E]/65 shadow-card px-4 py-4 sm:px-6 sm:py-5 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 text-[#1E2E4F]">
            <div className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#8A6B32] shrink-0" />
              <span
                className={`font-semibold text-sm sm:text-base ${
                  lang === "kh" ? "font-kh-body" : "font-en-body"
                }`}
              >
                {lang === "kh"
                  ? `ថ្ងៃ${event.dayKh} ទី${event.dateNumKh} ខែ${event.monthKh} ឆ្នាំ${event.yearKh}`
                  : `${event.dayEn}, ${event.dateNumEn} ${event.monthEn} ${event.yearEn}`}
              </span>
            </div>
            <Heart
              className="w-3.5 h-3.5 text-[#C9A96E] fill-[#C9A96E] animate-heart-beat shrink-0"
              aria-hidden="true"
            />
            <span
              className={`text-sm sm:text-base font-medium text-[#1E2E4F] ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              {lang === "kh" ? event.timeKh : event.timeEn}
            </span>
          </div>

          <GoldDivider className="max-w-[150px] mx-auto my-2.5" />

          <p className="font-kh-body text-xs sm:text-[0.84rem] text-[#1E2E4F]/90 mb-2.5 px-2">
            {event.lunarKh}
          </p>

          <div
            style={{
              backgroundColor: "#EEF3FE",
              backgroundImage: "linear-gradient(180deg, #EEF3FE 0%, #E8EFFE 100%)",
            }}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1 rounded-full border border-[#B3C7F9] text-xs sm:text-sm text-[#1E2E4F]"
          >
            <MapPin className="w-3.5 h-3.5 text-[#8A6B32] shrink-0" />
            <span className={lang === "kh" ? "font-kh-body" : "font-en-body"}>
              {lang === "kh"
                ? `${venue.nameKh} • ខេត្តកោះកុង`
                : `${venue.nameEn} • Koh Kong Province`}
            </span>
          </div>
        </div>

        {/* Sleek single-row live countdown strip directly below hero date block */}
        <CountdownSection lang={lang} />

        {/* Gentle scroll cue */}
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={scrollToFormal}
            className="inline-flex flex-col items-center gap-1 text-[#1E2E4F]/75 hover:text-[#1E2E4F] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] rounded-full p-1"
            aria-label={lang === "kh" ? "រំកិលចុះក្រោម" : "Scroll down"}
          >
            <span
              className={`text-[11px] tracking-[0.18em] uppercase font-medium ${
                lang === "kh" ? "font-kh-body tracking-normal text-xs" : "font-en-body"
              }`}
            >
              {lang === "kh" ? "សូមអានបន្ត" : "Scroll"}
            </span>
            <ChevronDown className="w-4 h-4 animate-bounce-soft text-[#8A6B32]" />
          </button>
        </div>
      </div>

      {/* 1. Animated Cambodian misty mountains across lower hero transition */}
      <CambodianMountainsBackdrop className="absolute inset-x-0 bottom-3 h-40 sm:h-52 z-0" />

      {/* Horizontal scalloped lace trim transitioning cleanly into Pearl White body */}
      <div className="relative z-10">
        <ScallopedLaceDivider fill="#FAFBFD" laceColor="#B3C7F9" />
      </div>
    </section>
  );
}
