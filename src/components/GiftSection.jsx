import React, { useEffect, useState } from "react";
import { ChevronUp, Download, Gift, X, ZoomIn } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { useReveal } from "../hooks/useReveal";
import { downloadAsset } from "../utils/share";
import { GoldDivider } from "./Ornaments";

/**
 * Illustrated Pearl White & Champagne Gold satin ribbon gift box
 * inspired by the reference site's tap-to-reveal gift box inside the arch.
 */
function GiftBoxIllustration({ className = "w-32 h-32" }) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Soft ground shadow */}
      <ellipse cx="70" cy="118" rx="44" ry="8" fill="#1E2E4F" fillOpacity="0.14" />

      {/* Box body */}
      <rect
        x="28"
        y="58"
        width="84"
        height="56"
        rx="10"
        fill="#FAFBFD"
        stroke="#B3C7F9"
        strokeWidth="1.5"
      />
      {/* Subtle shading stripe */}
      <rect x="28" y="58" width="84" height="10" fill="#1E2E4F" fillOpacity="0.06" />

      {/* Vertical Champagne Gold satin ribbon */}
      <rect x="61" y="58" width="18" height="56" fill="#C9A96E" />
      <rect x="64" y="58" width="4" height="56" fill="#E8D2A1" fillOpacity="0.65" />

      {/* Box lid */}
      <rect
        x="22"
        y="40"
        width="96"
        height="22"
        rx="8"
        fill="#FFFFFF"
        stroke="#C9A96E"
        strokeWidth="1.2"
      />
      {/* Lid center ribbon */}
      <rect x="61" y="40" width="18" height="22" fill="#C9A96E" />
      <rect x="64" y="40" width="4" height="22" fill="#E8D2A1" fillOpacity="0.65" />

      {/* Satin bow loops */}
      <path
        d="M70 40C54 40 37 32 42 20C47 10 61 19 69 38Z"
        fill="#D7BA80"
        stroke="#A68241"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M70 40C86 40 103 32 98 20C93 10 79 19 71 38Z"
        fill="#D7BA80"
        stroke="#A68241"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      {/* Inner bow folds */}
      <path
        d="M66 36C55 34 47 28 49 23C52 19 60 25 66 36Z"
        fill="#C9A96E"
        fillOpacity="0.55"
      />
      <path
        d="M74 36C85 34 93 28 91 23C88 19 80 25 74 36Z"
        fill="#C9A96E"
        fillOpacity="0.55"
      />
      {/* Center bow knot */}
      <rect
        x="62"
        y="30"
        width="16"
        height="13"
        rx="5"
        fill="#E5CD96"
        stroke="#A68241"
        strokeWidth="1.1"
      />
      {/* Tiny sparkles around bow */}
      <path
        d="M28 24L29.5 28L33 29.5L29.5 31L28 35L26.5 31L23 29.5L26.5 28Z"
        fill="#C9A96E"
      />
      <path
        d="M112 22L113.2 25L116 26.2L113.2 27.4L112 30.4L110.8 27.4L108 26.2L110.8 25Z"
        fill="#FAFBFD"
      />
    </svg>
  );
}

export default function GiftSection({ lang, onNotify }) {
  const [ref, visible] = useReveal();
  const [revealed, setRevealed] = useState(false);
  const [enlargedQr, setEnlargedQr] = useState(null);
  const { gift } = weddingData;

  useEffect(() => {
    if (!enlargedQr) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e) => {
      if (e.key === "Escape") setEnlargedQr(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [enlargedQr]);

  if (!gift?.enabled || !gift.qrCodes?.length) return null;

  const handleSaveQr = async (qr) => {
    const safeName = (qr.label || "sierliksopheak")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const result = await downloadAsset(
      qr.image,
      `${safeName || "sierliksopheak"}-qr.png`,
      { openOnFail: true, detectImageExt: true }
    );
    if (result === "downloaded") {
      onNotify(
        lang === "kh"
          ? "បានរក្សាទុករូបភាព QR រួចរាល់"
          : "QR image saved to your device"
      );
    } else if (result === "opened") {
      onNotify(
        lang === "kh"
          ? "សូមចុចសង្កត់លើរូបភាពដើម្បីរក្សាទុក"
          : "Press and hold the image to save it"
      );
    }
  };

  return (
    <section
      id="gift"
      className="relative pt-10 sm:pt-14 overflow-hidden paper-pearl"
    >
      {/* Solid rounded Periwinkle Blue arch anchored from top so it never shifts when expanded */}
      <div
        className="pointer-events-none absolute inset-x-0 top-5 sm:top-7 bottom-0"
        aria-hidden="true"
      >
        <div
          style={{
            backgroundColor: "#B3C7F9",
            backgroundImage:
              "linear-gradient(180deg, #B3C7F9 0%, #CEE0FD 58%, #D8E4FC 100%)",
          }}
          className="w-[146%] sm:w-[118%] h-full -ml-[23%] sm:-ml-[9%] rounded-t-[50%_120px] sm:rounded-t-[50%_150px] border-t-2 border-[#C9A96E]/80 shadow-soft"
        />
      </div>

      <div
        ref={ref}
        className={`relative z-10 max-w-xl mx-auto px-4 pt-14 sm:pt-16 pb-8 sm:pb-10 text-center reveal ${
          visible ? "is-visible" : ""
        }`}
      >
        {/* Heading seated inside the upper curve of the arch */}
        <p
          className={`text-[11px] uppercase tracking-[0.26em] text-[#8A6B32] font-semibold mb-1.5 ${
            lang === "kh" ? "font-kh-body tracking-wide text-xs" : "font-en-body"
          }`}
        >
          {lang === "kh" ? "WITH GRATITUDE" : "With Gratitude"}
        </p>

        <h2
          className={`text-[#1E2E4F] ${
            lang === "kh"
              ? "font-kh-display text-[1.32rem] sm:text-[1.68rem]"
              : "font-en-display text-[2rem] sm:text-[2.4rem] font-semibold"
          }`}
        >
          {lang === "kh" ? "ប្រអប់ចំណងដៃ" : gift.titleEn}
        </h2>

        <GoldDivider className="max-w-[165px] mx-auto my-2.5" />

        <p
          className={`text-sm sm:text-[0.95rem] text-[#1E2E4F]/90 max-w-sm mx-auto mb-6 whitespace-pre-line font-medium ${
            lang === "kh" ? "font-kh-body leading-[1.8]" : "font-en-body"
          }`}
        >
          {lang === "kh" ? gift.noteKh : gift.noteEn}
        </p>

        {/* Interactive in-place swap: Closed Gift Box -> Generously Rounded QR Card */}
        {!revealed ? (
          <div className="relative py-4 flex flex-col items-center animate-fade-in">
            {/* Flanking smaller tilted mini gift boxes echoing reference */}
            <div className="relative flex items-center justify-center">
              <GiftBoxIllustration className="w-14 h-14 -rotate-12 opacity-75 -mr-5 mt-12 pointer-events-none select-none hidden sm:block" />

              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="group relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2E4F] rounded-3xl p-2 cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95"
                aria-expanded={revealed}
                aria-label={
                  lang === "kh"
                    ? "ផ្ញើពរជ័យ / ចំណងដៃពីចម្ងាយ"
                    : "For those unable to attend — view QR details"
                }
              >
                <span className="animate-float-slow inline-block drop-shadow-md">
                  <GiftBoxIllustration className="w-36 h-36 sm:w-40 sm:h-40" />
                </span>
              </button>

              <GiftBoxIllustration className="w-16 h-16 rotate-12 opacity-80 -ml-6 -mt-8 pointer-events-none select-none hidden sm:block" />
            </div>

            <button
              type="button"
              onClick={() => setRevealed(true)}
              style={{
                backgroundColor: "#FAFBFD",
                backgroundImage:
                  "linear-gradient(180deg, #FFFFFF 0%, #FAFBFD 100%)",
              }}
              className={`mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C9A96E] text-[#1E2E4F] text-xs sm:text-sm font-semibold shadow-soft hover:border-[#1E2E4F] transition-all active:scale-95 ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              <Gift className="w-4 h-4 text-[#8A6B32]" />
              <span>
                {lang === "kh"
                  ? "ផ្ញើពរជ័យ / ចំណងដៃពីចម្ងាយ"
                  : "For Those Unable to Attend"}
              </span>
            </button>
          </div>
        ) : (
          <div className="animate-fade-up">
            <div
              className={`grid gap-5 ${
                gift.qrCodes.length > 1
                  ? "sm:grid-cols-2"
                  : "max-w-[300px] sm:max-w-[320px] mx-auto"
              }`}
            >
              {gift.qrCodes.map((qr) => (
                <article
                  key={qr.image}
                  style={{
                    backgroundColor: "#FFFFFF",
                    backgroundImage:
                      "linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 100%)",
                  }}
                  className="rounded-[30px] p-4 sm:p-5 shadow-card text-center"
                >
                  {/* Clean portrait rounded QR card matching the downloadable image identically */}
                  <button
                    type="button"
                    onClick={() => setEnlargedQr(qr)}
                    className="group relative w-full block rounded-2xl overflow-hidden bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] cursor-zoom-in"
                    aria-label={
                      lang === "kh"
                        ? "ចុចដើម្បីពង្រីក QR កូដ"
                        : "Tap to enlarge QR code"
                    }
                  >
                    <img
                      src={qr.image}
                      alt={qr.label || "SierlikSopheak"}
                      className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  {/* Neutral actions: Enlarge & Save QR (MIME-aware extension detection) */}
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setEnlargedQr(qr)}
                      style={{
                        backgroundColor: "#EEF3FE",
                        backgroundImage:
                          "linear-gradient(180deg, #EEF3FE 0%, #E7EFFE 100%)",
                      }}
                      className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full border border-[#B3C7F9] text-[#1E2E4F] text-xs font-semibold hover:border-[#C9A96E] transition-colors ${
                        lang === "kh" ? "font-kh-body" : "font-en-body"
                      }`}
                    >
                      <ZoomIn className="w-3.5 h-3.5 text-[#8A6B32]" />
                      <span>
                        {lang === "kh" ? "ពង្រីកមើល" : "Enlarge"}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSaveQr(qr)}
                      style={{
                        backgroundColor: "#1E2E4F",
                        backgroundImage:
                          "linear-gradient(135deg, #1E2E4F 0%, #263A63 100%)",
                      }}
                      className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full text-[#FAFBFD] text-xs font-semibold shadow-sm hover:opacity-95 transition-opacity ${
                        lang === "kh" ? "font-kh-body" : "font-en-body"
                      }`}
                    >
                      <Download className="w-3.5 h-3.5 text-[#C9A96E]" />
                      <span>{lang === "kh" ? "រក្សាទុក QR" : "Save QR"}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setRevealed(false)}
              className={`mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#1E2E4F]/75 hover:text-[#1E2E4F] transition-colors ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              <ChevronUp className="w-3.5 h-3.5" />
              <span>{lang === "kh" ? "បិទ" : "Hide QR details"}</span>
            </button>
          </div>
        )}
      </div>

      {/* Enlarged QR Lightbox */}
      {enlargedQr && (
        <div
          className="fixed inset-0 z-50 bg-[#0D1629]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={enlargedQr.label || "SierlikSopheak"}
          onClick={(e) => {
            if (e.target === e.currentTarget) setEnlargedQr(null);
          }}
        >
          <button
            type="button"
            onClick={() => setEnlargedQr(null)}
            className="absolute top-4 right-4 safe-top w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-[#FAFBFD] flex items-center justify-center"
            aria-label={lang === "kh" ? "បិទ" : "Close"}
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-full max-w-md rounded-3xl bg-white p-3 sm:p-4 shadow-2xl">
            <img
              src={enlargedQr.image}
              alt={enlargedQr.label || "SierlikSopheak"}
              className="w-full h-auto rounded-2xl block"
            />
          </div>

          <button
            type="button"
            onClick={() => handleSaveQr(enlargedQr)}
            style={{
              backgroundColor: "#C9A96E",
              backgroundImage:
                "linear-gradient(135deg, #DEC289 0%, #C9A96E 100%)",
            }}
            className={`mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full text-[#1E2E4F] text-sm font-semibold shadow-lg ${
              lang === "kh" ? "font-kh-body" : "font-en-body"
            }`}
          >
            <Download className="w-4 h-4" />
            <span>{lang === "kh" ? "រក្សាទុក QR" : "Save QR Image"}</span>
          </button>
        </div>
      )}
    </section>
  );
}
