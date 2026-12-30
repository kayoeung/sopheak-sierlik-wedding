import React from "react";
import { Images, MapPin } from "lucide-react";

export default function Header({ lang, onToggleLang, visible }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      style={{
        backgroundColor: "#FAFBFD",
        backgroundImage:
          "linear-gradient(180deg, rgba(250, 251, 253, 0.96) 0%, rgba(238, 243, 254, 0.96) 100%)",
      }}
      className={`sticky top-0 z-30 safe-top transition-all duration-500 ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 -translate-y-full pointer-events-none"
      } backdrop-blur-md border-b border-[#C9A96E]/40`}
    >
      <div className="px-3 sm:px-4 h-12 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={scrollToTop}
          className="flex items-center gap-2 text-[#1E2E4F] hover:opacity-80 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] rounded-md shrink-0"
          aria-label="Scroll to top"
        >
          <span className="w-7 h-7 rounded-full border border-[#C9A96E]/80 bg-[#EEF3FE] flex items-center justify-center font-en-display text-xs font-semibold tracking-wider text-[#1E2E4F]">
            S&amp;S
          </span>
          <span className="hidden sm:inline font-en-display text-sm tracking-[0.12em] font-semibold text-[#1E2E4F]">
            Sopheak &amp; SierLik
          </span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => scrollToSection("gallery")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF3FE] hover:bg-[#B3C7F9]/35 border border-[#B3C7F9]/75 text-[#1E2E4F] text-[11px] font-medium transition-colors ${
              lang === "kh" ? "font-kh-body" : "font-en-body"
            }`}
          >
            <Images className="w-3 h-3 text-[#8A6B32]" strokeWidth={2} />
            <span>{lang === "kh" ? "រូបភាព" : "Gallery"}</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("venue")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF3FE] hover:bg-[#B3C7F9]/35 border border-[#B3C7F9]/75 text-[#1E2E4F] text-[11px] font-medium transition-colors ${
              lang === "kh" ? "font-kh-body" : "font-en-body"
            }`}
          >
            <MapPin className="w-3 h-3 text-[#8A6B32]" strokeWidth={2} />
            <span>{lang === "kh" ? "ទីតាំង" : "Venue"}</span>
          </button>

          <div
            className="inline-flex items-center rounded-full bg-[#EEF3FE] border border-[#B3C7F9]/75 p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLang("kh")}
              className={`px-2 py-0.5 rounded-full text-[11px] font-medium font-kh-body transition-colors ${
                lang === "kh"
                  ? "bg-[#1E2E4F] text-[#FAFBFD] shadow-sm"
                  : "text-[#1E2E4F]/70 hover:text-[#1E2E4F]"
              }`}
            >
              ខ្មែរ
            </button>
            <button
              type="button"
              onClick={() => onToggleLang("en")}
              className={`px-2 py-0.5 rounded-full text-[11px] font-medium font-en-body transition-colors ${
                lang === "en"
                  ? "bg-[#1E2E4F] text-[#FAFBFD] shadow-sm"
                  : "text-[#1E2E4F]/70 hover:text-[#1E2E4F]"
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
