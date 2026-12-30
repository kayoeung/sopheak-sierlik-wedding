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
 * Compact single-row countdown strip designed to sit directly below the
 * Hero date block without adding a tall standalone section.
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
      <div className="mt-3 max-w-lg mx-auto rounded-full bg-[#13203A]/75 border border-[#C9A96E]/55 px-4 py-2 text-center">
        <p
          className={`inline-flex items-center gap-2 text-xs sm:text-sm text-[#FAFBFD] font-medium ${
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
      className="mt-3 max-w-lg mx-auto rounded-full bg-[#13203A]/78 backdrop-blur-md border border-[#C9A96E]/50 px-3 py-2 sm:px-5 sm:py-2.5 flex items-center justify-around gap-1 shadow-soft"
      role="timer"
      aria-live="off"
      aria-label={lang === "kh" ? "រាប់ថយក្រោយដល់ថ្ងៃមង្គល" : "Countdown to wedding"}
    >
      {units.map((unit, idx) => (
        <React.Fragment key={unit.labelEn}>
          <div className="flex items-baseline justify-center gap-1 min-w-0">
            <span className="font-en-display font-semibold tabular-nums text-[1.2rem] sm:text-[1.45rem] leading-none text-[#FAFBFD]">
              {unit.value}
            </span>
            <span
              className={`text-[10px] sm:text-[11px] font-medium text-[#B3C7F9] ${
                lang === "kh" ? "font-kh-body" : "font-en-body uppercase tracking-wider"
              }`}
            >
              {lang === "kh" ? unit.labelKh : unit.labelEn}
            </span>
          </div>
          {idx < units.length - 1 && (
            <span className="text-[#C9A96E]/80 font-en-display text-sm leading-none" aria-hidden="true">
              :
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
