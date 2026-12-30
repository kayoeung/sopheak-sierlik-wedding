import React from "react";
import { weddingData } from "../data/weddingData";
import { useReveal } from "../hooks/useReveal";
import { BotanicalSprig, SectionHeading } from "./Ornaments";

export default function StorySection({ lang }) {
  const [ref, visible] = useReveal();

  if (!weddingData.story?.enabled || !weddingData.story.milestones?.length) {
    return null;
  }

  return (
    <section
      id="story"
      className="py-8 sm:py-11 paper-pearl relative overflow-hidden"
    >
      <div
        ref={ref}
        className={`max-w-3xl mx-auto px-4 reveal ${visible ? "is-visible" : ""}`}
      >
        <SectionHeading
          eyebrow={lang === "kh" ? "OUR JOURNEY" : "Love Story"}
          title={lang === "kh" ? "ដំណើររឿងស្នេហារបស់យើង" : "Our Story"}
          subtitle={
            lang === "kh"
              ? "អនុស្សាវរីយ៍ខ្លីៗមុនឈានដល់ថ្ងៃមង្គល"
              : "A few moments on our way to forever"
          }
          lang={lang}
        />

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {weddingData.story.milestones.map((milestone, idx) => (
            <div
              key={`${milestone.year}-${idx}`}
              className="stationery-card rounded-2xl px-4 py-4 sm:py-5 text-center flex flex-col items-center"
            >
              <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#EEF3FE] border border-[#C9A96E]/70 font-en-display text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#8A6B32] mb-2">
                {milestone.year}
              </span>
              <h3
                className={`text-[#1E2E4F] mb-1 ${
                  lang === "kh"
                    ? "font-kh-body font-bold text-sm sm:text-[0.95rem]"
                    : "font-en-display text-xl font-semibold"
                }`}
              >
                {lang === "kh" ? milestone.titleKh : milestone.titleEn}
              </h3>
              <p
                className={`text-xs sm:text-[0.84rem] text-[#1E2E4F]/80 ${
                  lang === "kh" ? "font-kh-body" : "font-en-body"
                }`}
              >
                {lang === "kh" ? milestone.textKh : milestone.textEn}
              </p>
              <BotanicalSprig
                className="hidden sm:block w-16 h-6 mt-3 opacity-70"
                flip={idx % 2 === 1}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
