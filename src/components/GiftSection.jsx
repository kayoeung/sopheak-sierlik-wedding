import React, { useEffect, useState } from "react";
import { Download, Gift, X, ZoomIn } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { useReveal } from "../hooks/useReveal";
import { downloadAsset } from "../utils/share";
import { SectionHeading } from "./Ornaments";

export default function GiftSection({ lang, onNotify }) {
  const [ref, visible] = useReveal();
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
    const safeName = qr.accountName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const result = await downloadAsset(
      qr.image,
      `${safeName || "wedding"}-aba-khqr.png`,
      { openOnFail: true, detectImageExt: true }
    );
    if (result === "downloaded") {
      onNotify(
        lang === "kh"
          ? "បានរក្សាទុករូបភាព KHQR រួចរាល់"
          : "KHQR image saved to your device"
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
    <section id="gift" className="relative pt-9 sm:pt-12 overflow-hidden paper-mist">
      {/* Semicircular Periwinkle Blue arch backdrop rising into Ice Mist section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[74%] sm:h-[72%]"
        aria-hidden="true"
      >
        <div
          className="w-[140%] sm:w-[116%] h-full -ml-[20%] sm:-ml-[8%] rounded-t-[100%] paper-periwinkle border-t-2 border-[#C9A96E]/70 shadow-soft"
        />
      </div>

      <div
        ref={ref}
        className={`relative z-10 max-w-2xl mx-auto px-4 pb-8 sm:pb-10 reveal ${
          visible ? "is-visible" : ""
        }`}
      >
        <div className="mb-5">
          <SectionHeading
            eyebrow={lang === "kh" ? "WITH GRATITUDE" : "Blessings & Gifts"}
            title={lang === "kh" ? gift.titleKh : gift.titleEn}
            subtitle={lang === "kh" ? gift.noteKh : gift.noteEn}
            lang={lang}
          />
        </div>

        <div
          className={`grid gap-5 ${
            gift.qrCodes.length > 1 ? "sm:grid-cols-2" : "max-w-[320px] mx-auto"
          }`}
        >
          {gift.qrCodes.map((qr) => (
            <article
              key={`${qr.bank}-${qr.accountName}`}
              className="stationery-card rounded-[26px] p-4 sm:p-5 text-center"
            >
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EEF3FE] border border-[#C9A96E]/70 text-xs font-semibold text-[#1E2E4F] mb-4">
                <Gift className="w-3.5 h-3.5 text-[#8A6B32]" />
                <span>{qr.bank}</span>
              </div>

              <button
                type="button"
                onClick={() => setEnlargedQr(qr)}
                className="group relative w-full block rounded-2xl overflow-hidden border border-[#B3C7F9]/80 bg-white shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] cursor-zoom-in"
                aria-label={
                  lang === "kh" ? "ចុចដើម្បីពង្រីក KHQR" : "Tap to enlarge QR"
                }
              >
                <img
                  src={qr.image}
                  alt={`${qr.bank} — ${qr.accountName}`}
                  loading="lazy"
                  className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute inset-0 bg-[#1E2E4F]/0 group-hover:bg-[#1E2E4F]/10 transition-colors" />
              </button>

              <p className="mt-4 font-en-body font-semibold text-sm tracking-[0.08em] text-[#1E2E4F]">
                {qr.accountName}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setEnlargedQr(qr)}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full bg-[#EEF3FE] hover:bg-[#B3C7F9]/45 border border-[#B3C7F9] text-[#1E2E4F] text-xs font-semibold transition-colors ${
                    lang === "kh" ? "font-kh-body" : "font-en-body"
                  }`}
                >
                  <ZoomIn className="w-3.5 h-3.5 text-[#8A6B32]" />
                  <span>{lang === "kh" ? "ពង្រីកមើល" : "Tap to Enlarge"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveQr(qr)}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full bg-[#1E2E4F] hover:bg-[#263A63] text-[#FAFBFD] text-xs font-semibold shadow-sm transition-colors ${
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
      </div>

      {/* Enlarged QR Lightbox */}
      {enlargedQr && (
        <div
          className="fixed inset-0 z-50 bg-[#0D1629]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={enlargedQr.bank}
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
              alt={`${enlargedQr.bank} — ${enlargedQr.accountName}`}
              className="w-full h-auto rounded-2xl block"
            />
          </div>

          <button
            type="button"
            onClick={() => handleSaveQr(enlargedQr)}
            className={`mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C9A96E] text-[#1E2E4F] text-sm font-semibold shadow-lg ${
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
