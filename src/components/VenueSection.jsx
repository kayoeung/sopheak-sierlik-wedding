import React, { useEffect, useState } from "react";
import {
  CalendarPlus,
  ExternalLink,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  X,
  ZoomIn,
} from "lucide-react";
import { weddingData } from "../data/weddingData";
import { useReveal } from "../hooks/useReveal";
import { downloadAsset } from "../utils/share";
import { ScallopedLaceDivider, SectionHeading } from "./Ornaments";

export default function VenueSection({ lang, onNotify }) {
  const [ref, visible] = useReveal();
  const [mapOpen, setMapOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const { venue } = weddingData;

  useEffect(() => {
    if (!mapOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e) => {
      if (e.key === "Escape") setMapOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [mapOpen]);

  const handleSaveCalendar = async () => {
    const result = await downloadAsset(
      "./invite.ics",
      "sopheak-sierlik-wedding.ics",
      { openOnFail: true }
    );
    if (result === "downloaded") {
      onNotify(
        lang === "kh"
          ? "បានរក្សាទុកឯកសារប្រតិទិនរួចរាល់"
          : "Calendar invite saved (.ics)"
      );
    } else if (result === "opened") {
      onNotify(
        lang === "kh"
          ? "កំពុងបើកឯកសារប្រតិទិន..."
          : "Opening calendar invite..."
      );
    }
  };

  const openMapViewer = () => {
    setZoom(1);
    setMapOpen(true);
  };

  return (
    <section
      id="venue"
      className="paper-pearl scroll-mt-12 relative overflow-hidden"
    >
      {/* Delicate scalloped lace trim transition from night lantern pond */}
      <ScallopedLaceDivider fill="#182641" laceColor="#C9A96E" flip />

      <div
        ref={ref}
        className={`max-w-3xl mx-auto px-4 py-8 sm:py-11 reveal ${
          visible ? "is-visible" : ""
        }`}
      >
        <SectionHeading
          eyebrow={lang === "kh" ? "VENUE & DIRECTIONS" : "Where To Find Us"}
          title={lang === "kh" ? "ទីកន្លែងប្រារព្ធពិធី" : "Venue & Directions"}
          lang={lang}
        />

        <div className="mt-5 stationery-card rounded-[26px] p-4 sm:p-7 text-center">
          <div className="w-10 h-10 rounded-full bg-[#EEF3FE] border border-[#C9A96E]/75 flex items-center justify-center mx-auto mb-2.5 shadow-sm">
            <MapPin className="w-4 h-4 text-[#1E2E4F]" />
          </div>

          <h3
            className={`text-[#1E2E4F] mb-1.5 ${
              lang === "kh"
                ? "font-kh-display text-[1.1rem] sm:text-[1.32rem]"
                : "font-en-display text-2xl sm:text-[1.8rem] font-semibold"
            }`}
          >
            {lang === "kh" ? venue.nameKh : venue.nameEn}
          </h3>

          {/* Frosted Ice Mist address badge echoing reference map card */}
          <div className="max-w-lg mx-auto rounded-2xl bg-[#EEF3FE]/85 border border-[#B3C7F9]/75 px-3.5 py-2.5 mb-4">
            <p
              className={`text-sm sm:text-[0.95rem] text-[#1E2E4F]/90 mb-0.5 ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              {lang === "kh" ? venue.addressKh : venue.addressEn}
            </p>
            <p
              className={`text-xs text-[#1E2E4F]/60 ${
                lang === "kh" ? "font-en-body" : "font-kh-body"
              }`}
            >
              {lang === "kh"
                ? `${venue.nameEn}, ${venue.addressEn}`
                : `${venue.nameKh}, ${venue.addressKh}`}
            </p>
          </div>

          {/* Clickable sketch map */}
          <button
            type="button"
            onClick={openMapViewer}
            className="group relative w-full max-w-xl mx-auto block rounded-2xl overflow-hidden border-2 border-[#C9A96E]/65 shadow-soft bg-[#1E2E4F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] cursor-zoom-in"
            aria-label={
              lang === "kh"
                ? "ចុចដើម្បីពង្រីកផែនទី"
                : "Tap to zoom sketch map"
            }
          >
            <img
              src={venue.sketchMapImage}
              alt={
                lang === "kh"
                  ? `ផែនទីទៅ ${venue.nameKh}`
                  : `Sketch map to ${venue.nameEn}`
              }
              loading="lazy"
              className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <span
              className={`absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAFBFD]/90 text-[#1E2E4F] text-xs font-medium shadow-soft border border-[#B3C7F9] ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              <ZoomIn className="w-3.5 h-3.5 text-[#8A6B32]" />
              <span>{lang === "kh" ? "ចុចពង្រីកផែនទី" : "Tap to Zoom"}</span>
            </span>
          </button>

          {/* Primary pill CTAs */}
          <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5">
            <a
              href={venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1E2E4F] hover:bg-[#263A63] text-[#FAFBFD] text-sm font-semibold shadow-soft transition-all active:scale-[0.98] ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              <MapPin className="w-4 h-4 text-[#C9A96E]" />
              <span>
                {lang === "kh" ? "បើកផែនទី Google Maps" : "Open Google Maps"}
              </span>
              <ExternalLink className="w-3.5 h-3.5 opacity-75" />
            </a>

            <button
              type="button"
              onClick={handleSaveCalendar}
              className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#EEF3FE] hover:bg-[#B3C7F9]/45 text-[#1E2E4F] border border-[#C9A96E]/80 text-sm font-semibold transition-all active:scale-[0.98] ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              <CalendarPlus className="w-4 h-4 text-[#8A6B32]" />
              <span>
                {lang === "kh" ? "រក្សាទុកក្នុងប្រតិទិន" : "Save to Calendar"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Zoomable Sketch Map Modal */}
      {mapOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0D1629]/95 backdrop-blur-md flex flex-col animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={lang === "kh" ? "ផែនទីទីកន្លែង" : "Zoomable venue map"}
        >
          <div className="flex items-center justify-between px-4 py-3 safe-top border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-[#FAFBFD] flex items-center justify-center"
                aria-label="Zoom out"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="min-w-[48px] text-center text-xs font-medium text-[#EEF3FE] tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(3, Number((z + 0.5).toFixed(1))))}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-[#FAFBFD] flex items-center justify-center"
                aria-label="Zoom in"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-[#FAFBFD] flex items-center justify-center ml-1"
                aria-label="Reset zoom"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMapOpen(false)}
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-[#FAFBFD] flex items-center justify-center"
              aria-label={lang === "kh" ? "បិទ" : "Close"}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="flex-1 overflow-auto flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setMapOpen(false);
            }}
          >
            <img
              src={venue.sketchMapImage}
              alt={venue.nameEn}
              onClick={() => setZoom((z) => (z === 1 ? 2 : 1))}
              style={{
                width: `${zoom * 100}%`,
                maxWidth: zoom === 1 ? "720px" : "none",
              }}
              className="rounded-xl shadow-2xl transition-all duration-200 cursor-zoom-in shrink-0"
            />
          </div>

          <div className="px-4 py-3 safe-bottom text-center border-t border-white/10">
            <a
              href={venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C9A96E] text-[#1E2E4F] text-xs sm:text-sm font-semibold ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>
                {lang === "kh" ? "បើក Google Maps ផ្ទាល់" : "Open in Google Maps"}
              </span>
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
