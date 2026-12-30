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
      className="relative overflow-hidden hero-backdrop text-[#FAFBFD] pt-6 sm:pt-9"
    >
      {/* Subtle moonlight glow behind arched portrait */}
      <div
        className="absolute inset-x-0 top-12 h-80 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(179,199,249,0.28), transparent 64%)",
        }}
        aria-hidden="true"
      />

      {/* Ambient delicate butterflies */}
      <ButterflyMotif
        className="w-10 h-8 absolute top-14 left-4 sm:left-10 opacity-70 animate-float-slow pointer-events-none"
        color="#B3C7F9"
      />
      <ButterflyMotif
        className="w-8 h-7 absolute top-28 right-5 sm:right-12 opacity-70 animate-float-slow pointer-events-none"
        color="#C9A96E"
      />

      <div className="relative z-10 max-w-2xl mx-auto px-4 pb-6 sm:pb-8">
        {/* Top ceremonial heading */}
        <div className="text-center mb-4 sm:mb-6">
          <p
            className={`text-[#B3C7F9] font-medium mb-2 ${
              lang === "kh"
                ? "font-kh-body tracking-[0.12em] text-xs sm:text-[0.84rem]"
                : "font-en-body text-[11px] uppercase tracking-[0.28em]"
            }`}
          >
            {lang === "kh"
              ? "សិរីមង្គលអាពាហ៍ពិពាហ៍"
              : "The Wedding Celebration Of"}
          </p>

          <h1
            className={`foil-pearl-text ${
              lang === "kh"
                ? "font-kh-display text-[1.42rem] sm:text-[2.05rem] leading-[1.78]"
                : "font-en-display text-[2.35rem] sm:text-[3.3rem] font-semibold tracking-wide leading-[1.15]"
            }`}
          >
            <span>{lang === "kh" ? couple.groom.nameKh : couple.groom.nameEn}</span>
            <span className="inline-block mx-2.5 sm:mx-3.5 text-[#C9A96E] font-en-display italic font-normal text-[1.2em] [-webkit-text-fill-color:#C9A96E]">
              &amp;
            </span>
            <span>{lang === "kh" ? couple.bride.nameKh : couple.bride.nameEn}</span>
          </h1>

          <p
            className={`mt-1 text-sm text-[#B3C7F9]/90 ${
              lang === "kh"
                ? "font-en-display tracking-[0.24em] uppercase text-[0.82rem] sm:text-[0.92rem]"
                : "font-kh-body"
            }`}
          >
            {lang === "kh"
              ? `${couple.groom.nameEn} & ${couple.bride.nameEn}`
              : `${couple.groom.nameKh} & ${couple.bride.nameKh}`}
          </p>
        </div>

        {/* Scalloped Arched / Oval Portrait Bezel with overlapping hanging floral vine */}
        <div className="relative max-w-[390px] sm:max-w-[430px] mx-auto pt-3">
          {/* Hanging vine cascading slightly in front of upper arch rim for layered depth */}
          <HangingVineGarland className="w-[82%] mx-auto h-14 sm:h-16 absolute -top-2 left-1/2 -translate-x-1/2 z-20 pointer-events-none opacity-90 drop-shadow-sm" />

          <div className="hero-bezel">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[24px] bg-[#16233D] aspect-[4/3.6] sm:aspect-[16/11]">
              <img
                src={media.heroPhoto}
                alt={`${couple.groom.fullNameEn} & ${couple.bride.fullNameEn}`}
                className="w-full h-full object-cover object-[56%_60%] transition-transform duration-1000 hover:scale-[1.03]"
                fetchPriority="high"
              />
            </div>
          </div>

          <BotanicalSprig
            className="w-24 sm:w-28 h-10 absolute -bottom-4 -left-3 sm:-left-6 pointer-events-none z-20"
            dark
          />
          <BotanicalSprig
            className="w-24 sm:w-28 h-10 absolute -bottom-4 -right-3 sm:-right-6 pointer-events-none z-20"
            flip
            dark
          />
        </div>

        {/* Date, Lunar Date & Venue Summary Plaque */}
        <div className="mt-6 sm:mt-7 max-w-lg mx-auto rounded-3xl bg-[#13203A]/75 backdrop-blur-md border border-[#C9A96E]/55 shadow-card px-4 py-4 sm:px-6 sm:py-5 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[#FAFBFD]">
            <div className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#C9A96E] shrink-0" />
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
              className={`text-sm sm:text-base font-medium text-[#EEF3FE] ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              {lang === "kh" ? event.timeKh : event.timeEn}
            </span>
          </div>

          <GoldDivider className="max-w-[150px] mx-auto my-2.5" />

          <p className="font-kh-body text-xs sm:text-[0.84rem] text-[#EEF3FE]/90 mb-2.5">
            {event.lunarKh}
          </p>

          <div className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FAFBFD]/10 border border-[#B3C7F9]/45 text-xs sm:text-sm text-[#FAFBFD]">
            <MapPin className="w-3.5 h-3.5 text-[#C9A96E] shrink-0" />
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
            className="inline-flex flex-col items-center gap-1 text-[#EEF3FE]/75 hover:text-[#FAFBFD] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] rounded-full p-1"
            aria-label={lang === "kh" ? "រំកិលចុះក្រោម" : "Scroll down"}
          >
            <span
              className={`text-[11px] tracking-[0.18em] uppercase ${
                lang === "kh" ? "font-kh-body tracking-normal text-xs" : "font-en-body"
              }`}
            >
              {lang === "kh" ? "សូមអានបន្ត" : "Scroll"}
            </span>
            <ChevronDown className="w-4 h-4 animate-bounce-soft text-[#C9A96E]" />
          </button>
        </div>
      </div>

      {/* Horizontal scalloped lace trim transitioning cleanly into Pearl White body */}
      <ScallopedLaceDivider fill="#FAFBFD" laceColor="#B3C7F9" />
    </section>
  );
}
