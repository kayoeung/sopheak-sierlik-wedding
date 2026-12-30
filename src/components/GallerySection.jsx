import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { useReveal } from "../hooks/useReveal";
import { SectionHeading } from "./Ornaments";

export default function GallerySection({ lang }) {
  const [ref, visible] = useReveal();
  const photos = weddingData.media.gallery || [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [orientations, setOrientations] = useState({});

  const carouselTouchStart = useRef(null);
  const lightboxTouchStart = useRef(null);

  const prevIndex = (activeIndex - 1 + photos.length) % photos.length;
  const nextIndex = (activeIndex + 1) % photos.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  const lbPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const lbNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") lbPrev();
      if (e.key === "ArrowRight") lbNext();
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, lbPrev, lbNext]);

  const handleImageLoad = (idx, e) => {
    const img = e.currentTarget;
    if (!img.naturalWidth || !img.naturalHeight) return;
    const isLandscape = img.naturalWidth > img.naturalHeight * 1.1;
    setOrientations((prev) =>
      prev[idx] === (isLandscape ? "landscape" : "portrait")
        ? prev
        : { ...prev, [idx]: isLandscape ? "landscape" : "portrait" }
    );
  };

  const handleCarouselTouchStart = (e) => {
    carouselTouchStart.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleCarouselTouchEnd = (e) => {
    if (!carouselTouchStart.current) return;
    const dx = e.changedTouches[0].clientX - carouselTouchStart.current.x;
    const dy = e.changedTouches[0].clientY - carouselTouchStart.current.y;
    carouselTouchStart.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleLightboxTouchStart = (e) => {
    lightboxTouchStart.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleLightboxTouchEnd = (e) => {
    if (!lightboxTouchStart.current) return;
    const dx = e.changedTouches[0].clientX - lightboxTouchStart.current.x;
    const dy = e.changedTouches[0].clientY - lightboxTouchStart.current.y;
    lightboxTouchStart.current = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) lbNext();
      else lbPrev();
    }
  };

  if (!photos.length) return null;

  return (
    <section
      id="gallery"
      className="py-9 sm:py-12 paper-mist scroll-mt-12 relative overflow-hidden"
    >
      <div
        ref={ref}
        className={`max-w-3xl mx-auto px-4 reveal ${visible ? "is-visible" : ""}`}
      >
        <SectionHeading
          eyebrow={lang === "kh" ? "MOMENTS" : "Album"}
          title={lang === "kh" ? "កម្រងរូបភាព" : "Gallery"}
          subtitle={
            lang === "kh"
              ? "អូសឆ្វេង-ស្តាំ ឬចុចលើរូបភាពដើម្បីមើលពេញអេក្រង់"
              : "Swipe or tap the photo to browse fullscreen"
          }
          lang={lang}
        />

        {/* Single clean 3-up Center-Elevated Coverflow Carousel (no duplicate grid) */}
        <div
          className="mt-6 relative select-none touch-pan-y"
          onTouchStart={handleCarouselTouchStart}
          onTouchEnd={handleCarouselTouchEnd}
        >
          <div className="relative h-[300px] sm:h-[390px] flex items-center justify-center">
            {/* Left peeking sibling photo */}
            <button
              type="button"
              onClick={goPrev}
              className="absolute left-0 sm:left-4 w-[52%] sm:w-[44%] h-[215px] sm:h-[290px] rounded-2xl overflow-hidden border border-[#FAFBFD]/90 shadow-soft opacity-65 scale-90 -translate-x-2 sm:translate-x-0 transition-all duration-500 hover:opacity-85 bg-[#1E2E4F]"
              aria-label={lang === "kh" ? "រូបភាពមុន" : "Previous photo"}
            >
              <img
                src={photos[prevIndex]}
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover object-[50%_22%]"
              />
            </button>

            {/* Right peeking sibling photo */}
            <button
              type="button"
              onClick={goNext}
              className="absolute right-0 sm:right-4 w-[52%] sm:w-[44%] h-[215px] sm:h-[290px] rounded-2xl overflow-hidden border border-[#FAFBFD]/90 shadow-soft opacity-65 scale-90 translate-x-2 sm:translate-x-0 transition-all duration-500 hover:opacity-85 bg-[#1E2E4F]"
              aria-label={lang === "kh" ? "រូបភាពបន្ទាប់" : "Next photo"}
            >
              <img
                src={photos[nextIndex]}
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover object-[50%_22%]"
              />
            </button>

            {/* Elevated center active photo framed in Pearl White & Champagne Gold */}
            <button
              type="button"
              onClick={() => setLightboxIndex(activeIndex)}
              className="relative z-10 w-[72%] sm:w-[56%] h-[290px] sm:h-[380px] rounded-[24px] overflow-hidden p-1.5 bg-gradient-to-br from-[#FAFBFD] via-[#EEF3FE] to-[#C9A96E] shadow-luxe cursor-zoom-in transition-transform duration-500 hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2E4F]"
              aria-label={
                lang === "kh"
                  ? `ពង្រីករូបភាពទី ${activeIndex + 1}`
                  : `View photo ${activeIndex + 1} fullscreen`
              }
            >
              <div className="relative w-full h-full rounded-[19px] overflow-hidden bg-[#1E2E4F] flex items-center justify-center">
                <img
                  src={photos[activeIndex]}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45"
                />
                <img
                  key={photos[activeIndex]}
                  src={photos[activeIndex]}
                  alt={`${weddingData.couple.groom.nameEn} & ${weddingData.couple.bride.nameEn} — ${activeIndex + 1}`}
                  onLoad={(e) => handleImageLoad(activeIndex, e)}
                  className="relative z-10 w-full h-full object-cover object-[50%_22%] animate-fade-in"
                  style={
                    orientations[activeIndex] === "landscape"
                      ? { objectFit: "contain" }
                      : undefined
                  }
                />
                {/* Corner counter + expand badge */}
                <span className="absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1E2E4F]/75 backdrop-blur-sm border border-[#FAFBFD]/25 text-[#FAFBFD] text-[11px] font-medium tabular-nums">
                  <span>
                    {activeIndex + 1} / {photos.length}
                  </span>
                  <Expand className="w-3 h-3 text-[#C9A96E]" />
                </span>
              </div>
            </button>

            {/* Prev / Next floating round arrows */}
            <button
              type="button"
              onClick={goPrev}
              className="absolute left-1 sm:left-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FAFBFD]/90 hover:bg-[#FAFBFD] text-[#1E2E4F] border border-[#B3C7F9] flex items-center justify-center shadow-soft transition-transform active:scale-95"
              aria-label={lang === "kh" ? "រូបភាពមុន" : "Previous photo"}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="absolute right-1 sm:right-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FAFBFD]/90 hover:bg-[#FAFBFD] text-[#1E2E4F] border border-[#B3C7F9] flex items-center justify-center shadow-soft transition-transform active:scale-95"
              aria-label={lang === "kh" ? "រូបភាពបន្ទាប់" : "Next photo"}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Indicator dots + compact button to open full album viewer */}
          <div className="mt-4 flex flex-col items-center gap-3">
            <div className="flex items-center justify-center gap-1.5 flex-wrap">
              {photos.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-6 bg-[#1E2E4F]"
                      : "w-1.5 bg-[#1E2E4F]/25 hover:bg-[#1E2E4F]/50"
                  }`}
                  aria-label={
                    lang === "kh" ? `ទៅរូបភាពទី ${idx + 1}` : `Go to photo ${idx + 1}`
                  }
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(activeIndex)}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FAFBFD] hover:bg-white border border-[#C9A96E]/75 text-[#1E2E4F] text-xs font-medium shadow-sm transition-colors ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              <Expand className="w-3.5 h-3.5 text-[#8A6B32]" />
              <span>
                {lang === "kh"
                  ? `មើលរូបភាពទាំង ${photos.length}`
                  : `View All ${photos.length} Photos`}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0D1629]/95 backdrop-blur-md flex flex-col items-center justify-between animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={lang === "kh" ? "មើលរូបភាពពេញអេក្រង់" : "Photo viewer"}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <div className="w-full flex items-center justify-between px-4 py-3 safe-top z-10">
            <span className="px-3 py-1 rounded-full bg-white/10 text-[#FAFBFD] text-xs font-medium tabular-nums">
              {lightboxIndex + 1} / {photos.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-[#FAFBFD] flex items-center justify-center transition-colors"
              aria-label={lang === "kh" ? "បិទ" : "Close"}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative flex-1 w-full flex items-center justify-center px-3 sm:px-14 py-2 overflow-hidden"
            onTouchStart={handleLightboxTouchStart}
            onTouchEnd={handleLightboxTouchEnd}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxIndex(null);
            }}
          >
            <img
              key={photos[lightboxIndex]}
              src={photos[lightboxIndex]}
              alt={`${weddingData.couple.groom.nameEn} & ${weddingData.couple.bride.nameEn} — ${lightboxIndex + 1}`}
              className="max-h-[78dvh] max-w-full w-auto h-auto object-contain rounded-xl shadow-2xl animate-fade-in select-none"
            />

            <button
              type="button"
              onClick={lbPrev}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-[#FAFBFD] flex items-center justify-center transition-colors backdrop-blur-sm"
              aria-label={lang === "kh" ? "រូបភាពមុន" : "Previous photo"}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={lbNext}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-[#FAFBFD] flex items-center justify-center transition-colors backdrop-blur-sm"
              aria-label={lang === "kh" ? "រូបភាពបន្ទាប់" : "Next photo"}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="py-3 px-4 safe-bottom text-center">
            <p
              className={`text-xs text-[#EEF3FE]/65 ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              {lang === "kh"
                ? "អូសឆ្វេង-ស្តាំ ដើម្បីមើលរូបភាពបន្ទាប់"
                : "Swipe left or right to browse photos"}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
