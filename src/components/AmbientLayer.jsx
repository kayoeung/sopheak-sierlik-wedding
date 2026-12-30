import React from "react";
import { CornerFernSpray, HangingVineGarland } from "./Ornaments";

const PETALS = [
  { left: "6%", size: 11, duration: "15s", delay: "0s", drift: "28px", color: "#B3C7F9", opacity: 0.42 },
  { left: "18%", size: 9, duration: "18s", delay: "3.5s", drift: "-24px", color: "#FFFFFF", opacity: 0.55 },
  { left: "34%", size: 13, duration: "21s", delay: "7s", drift: "30px", color: "#B3C7F9", opacity: 0.3 },
  { left: "50%", size: 8, duration: "16s", delay: "1.8s", drift: "-18px", color: "#C9A96E", opacity: 0.38 },
  { left: "65%", size: 10, duration: "19s", delay: "5.2s", drift: "24px", color: "#B3C7F9", opacity: 0.38 },
  { left: "79%", size: 9, duration: "17s", delay: "9.4s", drift: "-26px", color: "#FFFFFF", opacity: 0.5 },
  { left: "91%", size: 12, duration: "22s", delay: "2.6s", drift: "-20px", color: "#B3C7F9", opacity: 0.3 },
];

const MOTES = [
  { left: "12%", top: "30%", size: 4, duration: "7.5s", delay: "0.4s", dx: "14px", opacity: 0.55 },
  { left: "26%", top: "74%", size: 4.5, duration: "9s", delay: "2.2s", dx: "-14px", opacity: 0.48 },
  { left: "74%", top: "68%", size: 4.5, duration: "10s", delay: "1.2s", dx: "-16px", opacity: 0.55 },
  { left: "86%", top: "38%", size: 3.5, duration: "8.5s", delay: "4.6s", dx: "12px", opacity: 0.45 },
];

/**
 * Pure CSS GPU-composited ambient floral & bokeh layer anchored to the viewport.
 * Slimmed at the top edge so hanging vines frame cleanly without overlapping Khmer titles.
 */
export default function AmbientLayer({ active }) {
  if (!active) return null;

  return (
    <div
      className="fixed inset-0 z-20 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Slim swaying floral vines along top viewport edge */}
      <div className="absolute top-12 inset-x-0 max-w-[780px] mx-auto opacity-45 sm:opacity-65 flex justify-between overflow-hidden">
        <HangingVineGarland className="w-[46%] min-w-[160px] h-10 sm:h-16 -mt-2 origin-top animate-sway-slow" />
        <HangingVineGarland
          className="w-[46%] min-w-[160px] h-10 sm:h-16 -mt-2 origin-top animate-sway-reverse"
          flip
        />
      </div>

      {/* Subtle Periwinkle bottom fade veil on larger screens */}
      <div
        className="hidden sm:block absolute inset-x-0 bottom-0 h-20"
        style={{
          backgroundImage:
            "linear-gradient(to top, rgba(179, 199, 249, 0.24), transparent)",
        }}
      />

      {/* Translucent lower corner botanical sprays */}
      <div className="absolute bottom-0 left-0 -ml-6 -mb-5 sm:ml-0 sm:mb-0 opacity-50 sm:opacity-70 origin-bottom-left animate-sway-slow">
        <CornerFernSpray className="w-24 h-20 sm:w-40 sm:h-32" />
      </div>
      <div className="hidden sm:block absolute bottom-0 right-0 -mr-2 -mb-2 opacity-60 origin-bottom-right animate-sway-reverse">
        <CornerFernSpray className="w-36 h-28" flip />
      </div>

      {/* Drifting Periwinkle petals & Champagne Gold motes */}
      {PETALS.map((petal, idx) => (
        <span
          key={`petal-${idx}`}
          className="ambient-petal"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${Math.round(petal.size * 0.72)}px`,
            backgroundColor: petal.color,
            backgroundImage: `radial-gradient(circle at 35% 35%, #FFFFFF 0%, ${petal.color} 72%)`,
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
            backgroundColor: "#C9A96E",
            backgroundImage:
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
