import React, { useState } from "react";
import { Clock } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { useReveal } from "../hooks/useReveal";
import { ScallopedLaceDivider, SectionHeading } from "./Ornaments";

export default function ProgrammeSection({ lang }) {
  const [ref, visible] = useReveal();
  const [activeTab, setActiveTab] = useState("day2");

  const tabs = [
    { id: "day1", labelKh: "ថ្ងៃទី១ : ១៧ មករា", labelEn: "Day 1: 17 Jan" },
    { id: "day2", labelKh: "ថ្ងៃទី២ : ១៨ មករា", labelEn: "Day 2: 18 Jan" },
  ];

  const daysToShow = weddingData.programme.filter((d) => d.dayKey === activeTab);

  return (
    <section
      id="programme"
      className="paper-periwinkle text-[#1E2E4F] relative overflow-hidden"
    >
      {/* Lace transition directly from Pearl White Formal Invitation band */}
      <ScallopedLaceDivider fill="#FAFBFD" laceColor="#C9A96E" flip />

      <div
        ref={ref}
        className={`max-w-2xl mx-auto px-4 py-9 sm:py-12 reveal ${
          visible ? "is-visible" : ""
        }`}
      >
        <SectionHeading
          eyebrow={lang === "kh" ? "ORDER OF EVENTS" : "Wedding Schedule"}
          title={
            lang === "kh"
              ? "កម្មវិធីសិរីមង្គលអាពាហ៍ពិពាហ៍"
              : "Two-Day Wedding Programme"
          }
          subtitle={
            lang === "kh"
              ? "នៅវិមានជ័យ អៀងអាយ ខេត្តកោះកុង"
              : "Celebrated at Vimeanchey Eang Oay, Koh Kong"
          }
          lang={lang}
        />

        {/* Day filter pill tabs */}
        <div className="mt-5 mb-6 flex justify-center">
          <div
            style={{
              backgroundColor: "#FAFBFD",
              backgroundImage: "linear-gradient(180deg, #FFFFFF 0%, #FAFBFD 100%)",
            }}
            className="inline-flex flex-wrap justify-center gap-1 p-1 rounded-full border border-[#C9A96E]/55 shadow-soft"
            role="tablist"
            aria-label={
              lang === "kh" ? "ជ្រើសរើសថ្ងៃកម្មវិធី" : "Filter schedule by day"
            }
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-[0.82rem] font-medium transition-all ${
                    lang === "kh" ? "font-kh-body" : "font-en-body"
                  } ${
                    selected
                      ? "bg-[#1E2E4F] text-[#FAFBFD] shadow-sm font-semibold"
                      : "text-[#1E2E4F]/80 hover:text-[#1E2E4F] hover:bg-[#EEF3FE]"
                  }`}
                >
                  {lang === "kh" ? tab.labelKh : tab.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Centered vertical spine timeline inside crisp Pearl White card */}
        <div className="space-y-5">
          {daysToShow.map((day) => (
            <article
              key={day.dayKey}
              className="stationery-card rounded-[24px] overflow-hidden animate-fade-up"
            >
              {/* Day ribbon header */}
              <div
                style={{
                  backgroundColor: "#EEF3FE",
                  backgroundImage: "linear-gradient(180deg, #EEF3FE 0%, #E1EBFD 100%)",
                }}
                className="px-4 py-3 border-b border-[#C9A96E]/40 text-center"
              >
                <p
                  className={`text-[#1E2E4F] font-semibold ${
                    lang === "kh"
                      ? "font-kh-body text-xs sm:text-[0.92rem]"
                      : "font-en-display text-lg sm:text-[1.32rem] tracking-wide"
                  }`}
                >
                  {lang === "kh" ? day.titleKh : day.titleEn}
                </p>
              </div>

              <div className="px-4 py-4 sm:px-6 sm:py-5">
                <ol className="relative">
                  {/* Mobile left spine */}
                  <span
                    className="sm:hidden absolute left-[0.55rem] top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-[#C9A96E] to-transparent"
                    aria-hidden="true"
                  />
                  {/* Desktop/tablet centered spine */}
                  <span
                    className="hidden sm:block absolute left-[40%] top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-[#C9A96E] to-transparent"
                    aria-hidden="true"
                  />

                  {day.items.map((item, idx) => {
                    const isReception =
                      day.dayKey === "day2" && idx === day.items.length - 1;
                    return (
                      <li
                        key={`${day.dayKey}-${idx}`}
                        className={`relative grid grid-cols-1 sm:grid-cols-[40%_60%] items-start ${
                          idx === day.items.length - 1 ? "" : "pb-3"
                        }`}
                      >
                        <span
                          className={`sm:hidden absolute left-[calc(0.55rem-5.5px)] top-[0.42rem] w-3 h-3 rounded-full border-2 ${
                            isReception
                              ? "border-[#C9A96E] bg-[#C9A96E] ring-4 ring-[#C9A96E]/25"
                              : "border-[#C9A96E] bg-[#FAFBFD]"
                          }`}
                          aria-hidden="true"
                        />

                        <span
                          className={`hidden sm:block absolute left-[calc(40%-5.5px)] top-[0.42rem] w-3 h-3 rounded-full border-2 ${
                            isReception
                              ? "border-[#C9A96E] bg-[#C9A96E] ring-4 ring-[#C9A96E]/25"
                              : "border-[#C9A96E] bg-[#FAFBFD]"
                          }`}
                          aria-hidden="true"
                        />

                        <div className="pl-7 sm:pl-0 sm:pr-5 sm:text-right">
                          <span
                            className={`inline-flex items-center gap-1.5 text-[0.78rem] sm:text-[0.84rem] font-semibold ${
                              isReception ? "text-[#8A6B32]" : "text-[#1E2E4F]"
                            } ${lang === "kh" ? "font-kh-body" : "font-en-body"}`}
                          >
                            <Clock className="w-3 h-3 text-[#C9A96E] shrink-0 sm:hidden" />
                            <span>{lang === "kh" ? item.timeKh : item.timeEn}</span>
                          </span>
                        </div>

                        <div className="pl-7 sm:pl-5">
                          <div
                            className={`rounded-xl transition-colors ${
                              isReception
                                ? "px-3 py-1.5 mist-glass-card border border-[#C9A96E]/65"
                                : ""
                            }`}
                          >
                            <p
                              className={`text-[0.84rem] sm:text-[0.9rem] text-[#1E2E4F] leading-[1.6] ${
                                lang === "kh" ? "font-kh-body" : "font-en-body"
                              } ${isReception ? "font-semibold" : ""}`}
                            >
                              {lang === "kh" ? item.titleKh : item.titleEn}
                            </p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lace transition directly into Ice Mist Gallery section */}
      <ScallopedLaceDivider fill="#EEF3FE" laceColor="#C9A96E" />
    </section>
  );
}
