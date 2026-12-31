import React, { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { weddingData } from "../data/weddingData";

function computeTimeLeft(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    done: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Compact single-row countdown strip placed right below the Hero date block.
 */
export default function CountdownSection({ lang }) {
  const [timeLeft, setTimeLeft] = useState(() =>
    computeTimeLeft(weddingData.event.isoStart)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(weddingData.event.isoStart));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (timeLeft.done) {
    return (
      <div className="light-glass-card mt-3 max-w-lg mx-auto rounded-full border border-[#C9A96E]/65 px-4 py-2 text-center shadow-soft">
        <p
          className={`inline-flex items-center gap-2 text-xs sm:text-sm text-[#1E2E4F] font-semibold ${
            lang === "kh" ? "font-kh-body" : "font-en-body"
          }`}
        >
          <Heart className="w-3.5 h-3.5 text-[#C9A96E] fill-[#C9A96E]" />
          <span>
            {lang === "kh"
              ? "ថ្ងៃមង្គលរបស់យើងខ្ញុំបានមកដល់ហើយ!"
              : "Our Wedding Day Is Here!"}
          </span>
        </p>
      </div>
    );
  }

  const units = [
    { value: String(timeLeft.days).padStart(2, "0"), labelKh: "ថ្ងៃ", labelEn: "Days" },
    { value: String(timeLeft.hours).padStart(2, "0"), labelKh: "ម៉ោង", labelEn: "Hrs" },
    { value: String(timeLeft.minutes).padStart(2, "0"), labelKh: "នាទី", labelEn: "Min" },
    { value: String(timeLeft.seconds).padStart(2, "0"), labelKh: "វិនាទី", labelEn: "Sec" },
  ];

  return (
    <div
      style={{
        backgroundColor: "#FAFBFD",
        backgroundImage: "linear-gradient(180deg, #FFFFFF 0%, #EEF3FE 100%)",
      }}
      className="mt-2.5 max-w-lg mx-auto rounded-full border border-[#B3C7F9] px-2.5 py-1.5 sm:px-5 sm:py-2.5 flex items-center justify-around gap-0.5 sm:gap-1 shadow-soft"
      role="timer"
      aria-live="off"
      aria-label={lang === "kh" ? "រាប់ថយក្រោយដល់ថ្ងៃមង្គល" : "Countdown to wedding"}
    >
      {units.map((unit, idx) => (
        <React.Fragment key={unit.labelEn}>
          <div className="flex items-baseline justify-center gap-0.5 sm:gap-1 min-w-0">
            <span className="font-en-display font-bold tabular-nums text-[1.06rem] sm:text-[1.4rem] leading-none text-[#1E2E4F]">
              {unit.value}
            </span>
            <span
              className={`text-[9px] sm:text-[11px] font-medium text-[#1E2E4F]/75 ${
                lang === "kh" ? "font-kh-body" : "font-en-body uppercase tracking-wider"
              }`}
            >
              {lang === "kh" ? unit.labelKh : unit.labelEn}
            </span>
          </div>
          {idx < units.length - 1 && (
            <span className="text-[#C9A96E] font-en-display font-bold text-sm leading-none" aria-hidden="true">
              :
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
