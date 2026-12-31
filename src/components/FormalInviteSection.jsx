import React, { useState } from "react";
import { weddingData } from "../data/weddingData";
import { useReveal } from "../hooks/useReveal";
import {
  ButterflyMotif,
  GoldDivider,
  HeartLineConnector,
  NotchedPlaque,
  PastelFloralCorner,
} from "./Ornaments";
import { AngkorTempleBackdrop } from "./CambodianLandscapes";

export default function FormalInviteSection({ lang, guestName }) {
  const [ref, visible] = useReveal();
  const [monogramFailed, setMonogramFailed] = useState(false);
  const { couple, formalInvite, media } = weddingData;

  return (
    <section
      id="invitation"
      className="pt-28 pb-8 sm:pt-32 sm:pb-11 paper-pearl relative overflow-hidden"
    >
      {/* 2. Fine-line Angkor-inspired lotus-tower silhouette crowning the Formal Invite */}
      <AngkorTempleBackdrop className="absolute inset-x-0 top-2 h-36 sm:h-44 z-0" />

      <div
        ref={ref}
        className={`relative z-10 max-w-2xl mx-auto px-4 reveal ${
          visible ? "is-visible" : ""
        }`}
      >
        <div className="stationery-card rounded-[26px] px-4 py-6 sm:px-8 sm:py-9 text-center relative overflow-hidden">
          <PastelFloralCorner position="tl" className="w-12 h-12 sm:w-14 sm:h-14 absolute top-1.5 left-1.5 opacity-85 pointer-events-none" />
          <PastelFloralCorner position="tr" className="w-12 h-12 sm:w-14 sm:h-14 absolute top-1.5 right-1.5 opacity-85 pointer-events-none" />
          <PastelFloralCorner position="bl" className="w-12 h-12 sm:w-14 sm:h-14 absolute bottom-1.5 left-1.5 opacity-85 pointer-events-none" />
          <PastelFloralCorner position="br" className="w-12 h-12 sm:w-14 sm:h-14 absolute bottom-1.5 right-1.5 opacity-85 pointer-events-none" />

          {/* Monogram crest */}
          <div className="stagger-1">
            {!monogramFailed ? (
              <img
                src={media.monogram}
                alt=""
                aria-hidden="true"
                onError={() => setMonogramFailed(true)}
                className="w-16 h-auto mx-auto mb-2 opacity-90 select-none"
              />
            ) : (
              <p className="font-kh-display text-base text-[#1E2E4F] mb-2">
                {couple.groom.shortKh} &amp; {couple.bride.shortKh}
              </p>
            )}

            <h2
              className={`text-[#1E2E4F] mb-4 ${
                lang === "kh"
                  ? "font-kh-display text-[1.2rem] sm:text-[1.45rem]"
                  : "font-en-display text-2xl sm:text-[2rem] font-semibold"
              }`}
            >
              {lang === "kh" ? "សិរីមង្គលអាពាហ៍ពិពាហ៍" : "Formal Invitation"}
            </h2>
          </div>

          {/* Side-by-side two-column Parents layout even on mobile */}
          <div className="stagger-2 grid grid-cols-2 gap-2.5 sm:gap-5 mb-5 text-center">
            <div className="rounded-2xl bg-[#EEF3FE]/75 border border-[#B3C7F9]/60 px-2.5 py-3 sm:px-4 sm:py-3.5">
              <p
                className={`text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#8A6B32] font-medium mb-1 ${
                  lang === "kh" ? "font-kh-body tracking-normal text-[11px]" : "font-en-body"
                }`}
              >
                {lang === "kh" ? "មាតាបិតាកូនប្រុស" : "Groom's Parents"}
              </p>
              <p
                className={`text-[#1E2E4F] font-semibold text-xs sm:text-[0.95rem] ${
                  lang === "kh" ? "font-kh-body" : "font-en-body"
                }`}
              >
                {lang === "kh" ? couple.groom.fatherKh : couple.groom.fatherEn}
              </p>
              <p
                className={`text-[#1E2E4F] font-semibold text-xs sm:text-[0.95rem] mt-0.5 ${
                  lang === "kh" ? "font-kh-body" : "font-en-body"
                }`}
              >
                {lang === "kh" ? couple.groom.motherKh : couple.groom.motherEn}
              </p>
            </div>

            <div className="rounded-2xl bg-[#EEF3FE]/75 border border-[#B3C7F9]/60 px-2.5 py-3 sm:px-4 sm:py-3.5">
              <p
                className={`text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#8A6B32] font-medium mb-1 ${
                  lang === "kh" ? "font-kh-body tracking-normal text-[11px]" : "font-en-body"
                }`}
              >
                {lang === "kh" ? "មាតាបិតាកូនស្រី" : "Bride's Parents"}
              </p>
              <p
                className={`text-[#1E2E4F] font-semibold text-xs sm:text-[0.95rem] ${
                  lang === "kh" ? "font-kh-body" : "font-en-body"
                }`}
              >
                {lang === "kh" ? couple.bride.fatherKh : couple.bride.fatherEn}
              </p>
              <p
                className={`text-[#1E2E4F] font-semibold text-xs sm:text-[0.95rem] mt-0.5 ${
                  lang === "kh" ? "font-kh-body" : "font-en-body"
                }`}
              >
                {lang === "kh" ? couple.bride.motherKh : couple.bride.motherEn}
              </p>
            </div>
          </div>

          <h3
            className={`text-[#1E2E4F] mb-3 ${
              lang === "kh"
                ? "font-kh-display text-[1rem] sm:text-[1.22rem]"
                : "font-en-display text-[1.45rem] sm:text-[1.8rem] font-semibold"
            }`}
          >
            {lang === "kh" ? formalInvite.headerKh : formalInvite.headerEn}
          </h3>

          {/* Notched-corner double-border personalized guest greeting plaque */}
          <div className="relative my-3.5 max-w-md mx-auto">
            <ButterflyMotif
              className="w-6 h-5 absolute -top-2.5 right-3 z-20 opacity-85"
              color="#C9A96E"
            />
            <NotchedPlaque variant="light" className="py-3">
              <p
                className={`text-[11px] text-[#8A6B32] font-medium mb-0.5 ${
                  lang === "kh"
                    ? "font-kh-body"
                    : "font-en-body uppercase tracking-[0.2em]"
                }`}
              >
                {lang === "kh" ? "សូមគោរពអញ្ជើញ" : "Cordially Inviting"}
              </p>
              <p className="font-kh-body font-semibold text-[#1E2E4F] text-[1.06rem] sm:text-[1.2rem] leading-[1.7] break-words">
                {guestName}
              </p>
            </NotchedPlaque>
          </div>

          <p
            className={`text-[0.84rem] sm:text-[0.94rem] text-[#1E2E4F]/90 max-w-lg mx-auto mb-3.5 ${
              lang === "kh" ? "font-kh-body leading-[1.85]" : "font-en-body leading-relaxed"
            }`}
          >
            {lang === "kh" ? formalInvite.bodyKh : formalInvite.bodyEn}
          </p>

          <GoldDivider className="max-w-[160px] mx-auto my-3.5" />

          {/* Couple Names side-by-side connected by continuous Champagne Gold heart line */}
          <div className="stagger-3 grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 sm:gap-3 my-3.5">
            <div className="text-center">
              <p
                className={`text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#8A6B32] mb-0.5 ${
                  lang === "kh" ? "font-kh-body tracking-normal text-[11px]" : "font-en-body"
                }`}
              >
                {lang === "kh" ? "កូនប្រុសនាម" : "Groom"}
              </p>
              <p
                className={`text-[#1E2E4F] ${
                  lang === "kh"
                    ? "font-kh-display text-[0.92rem] sm:text-[1.12rem]"
                    : "font-en-display text-lg sm:text-[1.58rem] font-semibold"
                }`}
              >
                {lang === "kh" ? couple.groom.nameKh : couple.groom.fullNameEn}
              </p>
            </div>

            <div className="w-16 sm:w-28 mx-auto">
              <HeartLineConnector className="w-full h-8 sm:h-11 animate-heart-beat" />
            </div>

            <div className="text-center">
              <p
                className={`text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#8A6B32] mb-0.5 ${
                  lang === "kh" ? "font-kh-body tracking-normal text-[11px]" : "font-en-body"
                }`}
              >
                {lang === "kh" ? "កូនស្រីនាម" : "Bride"}
              </p>
              <p
                className={`text-[#1E2E4F] ${
                  lang === "kh"
                    ? "font-kh-display text-[0.92rem] sm:text-[1.12rem]"
                    : "font-en-display text-lg sm:text-[1.58rem] font-semibold"
                }`}
              >
                {lang === "kh" ? couple.bride.nameKh : couple.bride.fullNameEn}
              </p>
            </div>
          </div>

          {/* Reception details banner (light Periwinkle tint matching palette) */}
          <div className="mist-glass-card mt-4 rounded-2xl text-[#1E2E4F] px-4 py-4 sm:px-6 sm:py-5 shadow-soft border border-[#C9A96E]/65">
            <p
              className={`text-[11px] uppercase tracking-[0.22em] text-[#8A6B32] font-semibold mb-1.5 ${
                lang === "kh" ? "font-kh-body tracking-wide text-xs" : "font-en-body"
              }`}
            >
              {lang === "kh" ? "កម្មវិធីពិសាភោជនាហារ" : "Wedding Dinner Reception"}
            </p>
            <p
              className={`text-xs sm:text-[0.88rem] text-[#1E2E4F] ${
                lang === "kh" ? "font-kh-body leading-[1.85]" : "font-en-body leading-relaxed"
              }`}
            >
              {lang === "kh" ? formalInvite.receptionKh : formalInvite.receptionEn}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
