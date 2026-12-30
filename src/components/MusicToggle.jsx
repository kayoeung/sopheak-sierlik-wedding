import React from "react";
import { Music, VolumeX } from "lucide-react";

export default function MusicToggle({ isPlaying, onToggle, lang, visible }) {
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onToggle}
      style={{ bottom: "max(1.1rem, env(safe-area-inset-bottom))" }}
      className={`fixed right-4 sm:right-6 z-40 group flex items-center gap-2 rounded-full border shadow-card transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] ${
        isPlaying
          ? "bg-[#1E2E4F] text-[#FAFBFD] border-[#C9A96E]/80 pl-3 pr-3.5 py-2.5"
          : "bg-[#FAFBFD]/95 text-[#1E2E4F] border-[#B3C7F9] pl-3 pr-3.5 py-2.5 backdrop-blur-md"
      }`}
      aria-label={
        isPlaying
          ? lang === "kh"
            ? "បិទភ្លេង"
            : "Mute background music"
          : lang === "kh"
          ? "បើកភ្លេង"
          : "Play background music"
      }
      aria-pressed={isPlaying}
    >
      {isPlaying ? (
        <span className="flex items-end gap-[2.5px] h-4 w-4 justify-center" aria-hidden="true">
          <span
            className="w-[2.5px] h-full rounded-full bg-[#C9A96E] animate-equalize origin-bottom"
            style={{ animationDelay: "0ms" }}
          />
          <span
            className="w-[2.5px] h-full rounded-full bg-[#C9A96E] animate-equalize origin-bottom"
            style={{ animationDelay: "220ms" }}
          />
          <span
            className="w-[2.5px] h-full rounded-full bg-[#C9A96E] animate-equalize origin-bottom"
            style={{ animationDelay: "440ms" }}
          />
        </span>
      ) : (
        <VolumeX className="w-4 h-4 text-[#1E2E4F]/75" />
      )}
      <span
        className={`text-[11px] font-medium tracking-wide hidden sm:inline ${
          lang === "kh" ? "font-kh-body" : "font-en-body"
        }`}
      >
        {isPlaying
          ? lang === "kh"
            ? "កំពុងចាក់ភ្លេង"
            : "Music On"
          : lang === "kh"
          ? "ភ្លេងបិទ"
          : "Music Off"}
      </span>
      <Music className="w-3.5 h-3.5 sm:hidden opacity-70" aria-hidden="true" />
    </button>
  );
}
