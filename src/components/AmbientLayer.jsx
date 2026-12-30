import React from "react";
import { CornerFernSpray, HangingVineGarland } from "./Ornaments";

const PETALS = [
  { left: "6%", size: 12, duration: "15s", delay: "0s", drift: "30px", color: "#B3C7F9", opacity: 0.42 },
  { left: "18%", size: 9, duration: "18s", delay: "3.5s", drift: "-24px", color: "#EEF3FE", opacity: 0.5 },
  { left: "31%", size: 14, duration: "21s", delay: "7s", drift: "34px", color: "#B3C7F9", opacity: 0.28 },
  { left: "47%", size: 8, duration: "16s", delay: "1.8s", drift: "-20px", color: "#C9A96E", opacity: 0.36 },
  { left: "63%", size: 11, duration: "19s", delay: "5.2s", drift: "26px", color: "#B3C7F9", opacity: 0.38 },
  { left: "77%", size: 10, duration: "17s", delay: "9.4s", drift: "-30px", color: "#EEF3FE", opacity: 0.46 },
  { left: "89%", size: 13, duration: "22s", delay: "2.6s", drift: "-22px", color: "#B3C7F9", opacity: 0.3 },
  { left: "94%", size: 8, duration: "14s", delay: "11s", drift: "-18px", color: "#C9A96E", opacity: 0.34 },
];

const MOTES = [
  { left: "12%", top: "30%", size: 4, duration: "7.5s", delay: "0.4s", dx: "16px", opacity: 0.6 },
  { left: "26%", top: "74%", size: 5, duration: "9s", delay: "2.2s", dx: "-14px", opacity: 0.5 },
  { left: "54%", top: "24%", size: 3.5, duration: "8.2s", delay: "3.8s", dx: "12px", opacity: 0.55 },
  { left: "74%", top: "68%", size: 4.5, duration: "10s", delay: "1.2s", dx: "-18px", opacity: 0.62 },
  { left: "86%", top: "38%", size: 3.5, duration: "8.5s", delay: "4.6s", dx: "14px", opacity: 0.48 },
];

/**
 * Pure CSS GPU-composited ambient floral & bokeh layer anchored to the viewport.
 * Recreates the atmospheric botanical framing and drifting petals of the
 * reference invitation in our Serenity Blue / Champagne Gold palette with
 * minimal CPU/GPU cost on Telegram & Messenger mobile WebViews.
 */
export default function AmbientLayer({ active }) {
  if (!active) return null;

  return (
    <div
      className="fixed inset-0 z-20 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Delicate swaying floral vines along top viewport edge */}
      <div className="absolute top-12 inset-x-0 max-w-[780px] mx-auto opacity-65 sm:opacity-75 flex justify-between overflow-hidden">
        <HangingVineGarland className="w-1/2 min-w-[200px] h-16 sm:h-24 -mt-2 origin-top animate-sway-slow" />
        <HangingVineGarland
          className="w-1/2 min-w-[200px] h-16 sm:h-24 -mt-2 origin-top animate-sway-reverse"
          flip
        />
      </div>

      {/* Subtle bottom vignette fade so scrolling text dissolves behind corner florals */}
      <div
        className="hidden sm:block absolute inset-x-0 bottom-0 h-28"
        style={{
          background:
            "linear-gradient(to top, rgba(22, 34, 59, 0.22), transparent)",
        }}
      />

      {/* Translucent lower corner botanical sprays */}
      <div className="absolute bottom-0 left-0 -ml-5 -mb-4 sm:ml-0 sm:mb-0 opacity-60 sm:opacity-75 origin-bottom-left animate-sway-slow">
        <CornerFernSpray className="w-28 h-24 sm:w-44 sm:h-36" />
      </div>
      <div className="hidden sm:block absolute bottom-0 right-0 -mr-2 -mb-2 opacity-65 origin-bottom-right animate-sway-reverse">
        <CornerFernSpray className="w-40 h-32" flip />
      </div>

      {/* Drifting Periwinkle Blue petals & Champagne Gold bokeh motes */}
      {PETALS.map((petal, idx) => (
        <span
          key={`petal-${idx}`}
          className="ambient-petal"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${Math.round(petal.size * 0.72)}px`,
            background: `radial-gradient(circle at 35% 35%, #FFFFFF 0%, ${petal.color} 72%)`,
            animationDuration: petal.duration,
            animationDelay: petal.delay,
            "--drift-x": petal.drift,
            "--petal-opacity": petal.opacity,
          }}
        />
      ))}

      {MOTES.map((mote, idx) => (
        <span
          key={`mote-${idx}`}
          className="ambient-mote"
          style={{
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            background:
              "radial-gradient(circle, #FFF8E6 0%, #C9A96E 65%, transparent 100%)",
            boxShadow: "0 0 8px rgba(201, 169, 110, 0.45)",
            animationDuration: mote.duration,
            animationDelay: mote.delay,
            "--mote-dx": mote.dx,
            "--mote-opacity": mote.opacity,
          }}
        />
      ))}
    </div>
  );
}
