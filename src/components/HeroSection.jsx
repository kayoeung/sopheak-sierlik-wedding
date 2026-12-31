import React from "react";
import { Calendar, ChevronDown, Heart, MapPin } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { GoldDivider, ScallopedLaceDivider } from "./Ornaments";
import { CambodianMountainsBackdrop } from "./CambodianLandscapes";
import CountdownSection from "./CountdownSection";

export default function HeroSection({ lang }) {
  const { couple, event, venue, media } = weddingData;
  const floralArchUrl = `${import.meta.env.BASE_URL}images/floral-arch.png`;

  const scrollToFormal = () => {
    const el = document.getElementById("invitation");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden hero-backdrop text-[#1E2E4F]"
    >
      {/* Fairytale pastel blue & lavender floral arch frame background */}
      <img
        src={floralArchUrl}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none select-none z-0"
      />

      {/* Ultra-soft center pearl veil guaranteeing razor-sharp #1E2E4F text contrast */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 68% 58% at 50% 42%, rgba(250, 251, 253, 0.52) 0%, rgba(238, 243, 254, 0.22) 60%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle Cambodian misty mountains softly kissing the bottom transition */}
      <CambodianMountainsBackdrop className="absolute inset-x-0 bottom-3 h-36 sm:h-44 z-0 opacity-75" />

      {/* Live Khmer / English content framed cleanly inside the open center of the arch */}
      <div className="relative z-10 max-w-xl mx-auto px-12 sm:px-16 pt-28 sm:pt-36 pb-10 sm:pb-12">
        <div className="text-center mb-3.5 sm:mb-5">
          <p
            className={`text-[#1E2E4F] font-semibold mb-1 ${
              lang === "kh"
                ? "font-kh-body tracking-[0.04em] text-[0.74rem] sm:text-[0.86rem]"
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
                ? "font-kh-display text-[1.06rem] sm:text-[1.55rem] leading-[1.72]"
                : "font-en-display text-[2.05rem] sm:text-[2.85rem] font-semibold tracking-wide leading-[1.15]"
            }`}
          >
            <span className="whitespace-nowrap">
              {lang === "kh" ? couple.groom.nameKh : couple.groom.nameEn}
            </span>
            <span className="inline-block mx-1.5 sm:mx-3 text-[#8A6B32] font-en-display italic font-normal text-[1.15em]">
              &amp;
            </span>
            <span className="whitespace-nowrap">
              {lang === "kh" ? couple.bride.nameKh : couple.bride.nameEn}
            </span>
          </h1>

          <p
            className={`mt-0.5 text-[0.72rem] sm:text-sm font-semibold text-[#1E2E4F]/85 ${
              lang === "kh"
                ? "font-en-display tracking-[0.2em] uppercase"
                : "font-kh-body"
            }`}
          >
            {lang === "kh"
              ? `${couple.groom.nameEn} & ${couple.bride.nameEn}`
              : `${couple.groom.nameKh} & ${couple.bride.nameKh}`}
          </p>
        </div>

        {/* Arched couple portrait nestled cleanly inside the center */}
        <div className="relative max-w-[230px] sm:max-w-[300px] mx-auto">
          <div className="hero-bezel">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[20px] bg-[#EEF3FE] aspect-[4/3.1] sm:aspect-[16/10.5]">
              <img
                src={media.heroPhoto}
                alt={`${couple.groom.fullNameEn} & ${couple.bride.fullNameEn}`}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-[56%_60%] transition-transform duration-1000 hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* Date, Lunar Date & Venue Summary Pearl White Card */}
        <div className="light-glass-card mt-4 sm:mt-5 max-w-[272px] sm:max-w-sm mx-auto rounded-3xl border border-[#C9A96E]/65 shadow-card px-3.5 py-3 sm:px-5 sm:py-4 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[#1E2E4F]">
            <div className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#8A6B32] shrink-0" />
              <span
                className={`font-semibold text-[0.76rem] sm:text-sm ${
                  lang === "kh" ? "font-kh-body" : "font-en-body"
                }`}
              >
                {lang === "kh"
                  ? `ថ្ងៃ${event.dayKh} ទី${event.dateNumKh} ខែ${event.monthKh} ឆ្នាំ${event.yearKh}`
                  : `${event.dayEn}, ${event.dateNumEn} ${event.monthEn} ${event.yearEn}`}
              </span>
            </div>
            <Heart
              className="w-3 h-3 text-[#C9A96E] fill-[#C9A96E] animate-heart-beat shrink-0"
              aria-hidden="true"
            />
            <span
              className={`text-[0.76rem] sm:text-sm font-medium text-[#1E2E4F] ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              {lang === "kh" ? event.timeKh : event.timeEn}
            </span>
          </div>

          <GoldDivider className="max-w-[125px] mx-auto my-2" />

          <p className="font-kh-body text-[0.68rem] sm:text-[0.8rem] text-[#1E2E4F]/90 mb-2 px-0.5 leading-[1.65]">
            {event.lunarKh}
          </p>

          <div
            style={{
              backgroundColor: "#EEF3FE",
              backgroundImage: "linear-gradient(180deg, #EEF3FE 0%, #E8EFFE 100%)",
            }}
            className="inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-full border border-[#B3C7F9] text-[0.68rem] sm:text-xs text-[#1E2E4F]"
          >
            <MapPin className="w-3 h-3 text-[#8A6B32] shrink-0" />
            <span className={lang === "kh" ? "font-kh-body" : "font-en-body"}>
              {lang === "kh"
                ? `${venue.nameKh} • ខេត្តកោះកុង`
                : `${venue.nameEn} • Koh Kong Province`}
            </span>
          </div>
        </div>

        {/* Sleek single-row live countdown strip tucked cleanly between corner lanterns */}
        <div className="max-w-[264px] sm:max-w-sm mx-auto">
          <CountdownSection lang={lang} />
        </div>

        {/* Gentle scroll cue */}
        <div className="mt-3.5 flex justify-center">
          <button
            type="button"
            onClick={scrollToFormal}
            className="inline-flex flex-col items-center gap-0.5 text-[#1E2E4F]/80 hover:text-[#1E2E4F] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] rounded-full p-1"
            aria-label={lang === "kh" ? "រំកិលចុះក្រោម" : "Scroll down"}
          >
            <span
              className={`text-[11px] tracking-[0.16em] uppercase font-medium ${
                lang === "kh" ? "font-kh-body tracking-normal text-xs" : "font-en-body"
              }`}
            >
              {lang === "kh" ? "សូមអានបន្ត" : "Scroll"}
            </span>
            <ChevronDown className="w-4 h-4 animate-bounce-soft text-[#8A6B32]" />
          </button>
        </div>
      </div>

      {/* Horizontal scalloped lace trim transitioning cleanly into Pearl White body */}
      <div className="relative z-10">
        <ScallopedLaceDivider fill="#FAFBFD" laceColor="#B3C7F9" />
      </div>
    </section>
  );
}
