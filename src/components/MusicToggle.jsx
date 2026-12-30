import React from "react";
import { VolumeX } from "lucide-react";

/**
 * Compact 40px x 40px circular play/mute toggle so it never overlaps
 * the Khmer lunar date line or cards on narrow mobile screens.
 */
export default function MusicToggle({ isPlaying, onToggle, lang, visible }) {
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onToggle}
      style={{
        bottom: "max(0.9rem, env(safe-area-inset-bottom))",
        backgroundColor: isPlaying ? "#1E2E4F" : "#FAFBFD",
        backgroundImage: isPlaying
          ? "linear-gradient(135deg, #1E2E4F 0%, #263A63 100%)"
          : "linear-gradient(135deg, #FFFFFF 0%, #FAFBFD 100%)",
      }}
      className={`fixed right-3.5 sm:right-5 z-40 w-10 h-10 rounded-full flex items-center justify-center border shadow-card transition-transform duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] ${
        isPlaying
          ? "text-[#FAFBFD] border-[#C9A96E]"
          : "text-[#1E2E4F] border-[#B3C7F9]"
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
        <VolumeX className="w-4 h-4 text-[#1E2E4F]" />
      )}
    </button>
  );
}
