import React, { useState } from "react";
import { Check, Copy, MessageCircle, Phone, Send, Share2 } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { useReveal } from "../hooks/useReveal";
import { copyTextSafely, getCleanBaseUrl } from "../utils/share";
import { ButterflyMotif, GoldDivider, SectionHeading } from "./Ornaments";

export default function ThankYouFooter({ lang, onNotify, ariaHidden = false }) {
  const [ref, visible] = useReveal();
  const [copied, setCopied] = useState(false);
  const { thankYou, contacts, couple, event } = weddingData;

  const baseUrl = getCleanBaseUrl();
  const shareText =
    lang === "kh"
      ? `សូមគោរពអញ្ជើញចូលរួមពិធីរៀបអាពាហ៍ពិពាហ៍ ${couple.groom.nameKh} & ${couple.bride.nameKh} (១៨ មករា ២០២៧ - ខេត្តកោះកុង)`
      : `You are cordially invited to the wedding of ${couple.groom.fullNameEn} & ${couple.bride.fullNameEn} (January 18, 2027 · Koh Kong)`;

  const handleCopy = async () => {
    const ok = await copyTextSafely(baseUrl);
    if (ok) {
      setCopied(true);
      onNotify(
        lang === "kh" ? "បានចម្លងតំណភ្ជាប់រួចរាល់" : "Invitation link copied!"
      );
      window.setTimeout(() => setCopied(false), 2400);
    } else {
      onNotify(
        lang === "kh"
          ? "សូមចម្លងតំណភ្ជាប់ពីរបារអាសយដ្ឋាន"
          : "Please copy the link from your browser address bar"
      );
    }
  };

  const handleMessengerShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${couple.groom.nameEn} & ${couple.bride.nameEn} Wedding`,
          text: shareText,
          url: baseUrl,
        });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    const ok = await copyTextSafely(baseUrl);
    onNotify(
      ok
        ? lang === "kh"
          ? "បានចម្លងតំណភ្ជាប់ — សូមបិទភ្ជាប់ក្នុង Messenger"
          : "Link copied — paste in Messenger to share"
        : lang === "kh"
        ? "សូមចែករំលែកតំណភ្ជាប់ពីកម្មវិធីរុករក"
        : "Copy the link from your browser to share in Messenger"
    );
  };

  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(
    baseUrl
  )}&text=${encodeURIComponent(shareText)}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    baseUrl
  )}`;

  return (
    <footer
      id="thank-you"
      aria-hidden={ariaHidden}
      className="paper-navy text-[#FAFBFD] pt-4 pb-16 sm:pb-20 relative overflow-hidden"
    >
      {/* Crisp 1px ivory/periwinkle hairline rule echoing reference footer */}
      <div className="max-w-xl mx-auto px-6 mb-7" aria-hidden="true">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#EEF3FE]/45 to-transparent" />
      </div>

      <ButterflyMotif
        className="w-10 h-8 absolute top-14 right-6 sm:right-14 opacity-50 animate-float-slow pointer-events-none"
        color="#B3C7F9"
      />

      <div
        ref={ref}
        className={`relative z-10 max-w-2xl mx-auto px-4 reveal ${
          visible ? "is-visible" : ""
        }`}
      >
        <SectionHeading
          eyebrow={lang === "kh" ? "WITH LOVE & GRATITUDE" : "Thank You"}
          title={lang === "kh" ? thankYou.titleKh : thankYou.titleEn}
          lang={lang}
          light
        />

        <div className="mt-5 rounded-[26px] bg-[#13203A]/72 backdrop-blur-sm border border-[#C9A96E]/45 px-4 py-5 sm:px-8 sm:py-7 text-center shadow-card">
          <p
            className={`text-[0.84rem] sm:text-[0.92rem] text-[#EEF3FE]/95 max-w-2xl mx-auto ${
              lang === "kh" ? "font-kh-body leading-[1.85]" : "font-en-body leading-relaxed"
            }`}
          >
            {lang === "kh" ? thankYou.bodyKh : thankYou.bodyEn}
          </p>

          <GoldDivider className="max-w-[160px] mx-auto my-5" />

          {/* Host Contacts (tap-to-call) */}
          <p
            className={`text-xs uppercase tracking-[0.22em] text-[#C9A96E] font-medium mb-3 ${
              lang === "kh" ? "font-kh-body tracking-wide text-[0.82rem]" : "font-en-body"
            }`}
          >
            {lang === "kh" ? "ទំនាក់ទំនងម្ចាស់កម្មវិធី" : "Host Contacts"}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 max-w-xl mx-auto">
            {contacts.map((contact) => (
              <a
                key={contact.tel}
                href={`tel:${contact.tel}`}
                className="flex items-center justify-center sm:flex-col gap-2 sm:gap-0.5 px-3.5 py-2.5 rounded-2xl bg-[#FAFBFD]/10 hover:bg-[#FAFBFD]/15 border border-[#B3C7F9]/40 text-[#FAFBFD] transition-all active:scale-[0.98]"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#B3C7F9]">
                  <Phone className="w-3.5 h-3.5 text-[#C9A96E]" />
                  <span className={lang === "kh" ? "font-kh-body" : "font-en-body"}>
                    {lang === "kh" ? contact.labelKh : contact.labelEn}
                  </span>
                </span>
                <span className="font-en-body font-semibold text-sm tabular-nums tracking-wide text-[#FAFBFD]">
                  {contact.display}
                </span>
              </a>
            ))}
          </div>

          <GoldDivider className="max-w-[160px] mx-auto my-5" />

          {/* Quick Share Bar */}
          <p
            className={`text-xs uppercase tracking-[0.22em] text-[#C9A96E] font-medium mb-3 ${
              lang === "kh" ? "font-kh-body tracking-wide text-[0.82rem]" : "font-en-body"
            }`}
          >
            {lang === "kh" ? "ចែករំលែកលិខិតអញ្ជើញ" : "Share Invitation"}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#C9A96E] hover:bg-[#d8bc85] text-[#1E2E4F] text-xs font-semibold transition-colors ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              <Send className="w-3.5 h-3.5" />
              <span>Telegram</span>
            </a>

            <button
              type="button"
              onClick={handleMessengerShare}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAFBFD]/10 hover:bg-[#FAFBFD]/20 border border-[#B3C7F9]/45 text-[#FAFBFD] text-xs font-semibold transition-colors ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#B3C7F9]" />
              <span>Messenger</span>
            </button>

            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAFBFD]/10 hover:bg-[#FAFBFD]/20 border border-[#B3C7F9]/45 text-[#FAFBFD] text-xs font-semibold transition-colors ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              <Share2 className="w-3.5 h-3.5 text-[#B3C7F9]" />
              <span>Facebook</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAFBFD] hover:bg-[#EEF3FE] text-[#1E2E4F] text-xs font-semibold transition-colors ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-700" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#8A6B32]" />
              )}
              <span>
                {copied
                  ? lang === "kh"
                    ? "បានចម្លង"
                    : "Copied"
                  : lang === "kh"
                  ? "ចម្លងតំណភ្ជាប់"
                  : "Copy Link"}
              </span>
            </button>
          </div>
        </div>

        {/* Closing signature */}
        <div className="mt-7 text-center">
          <p className="foil-gold-text font-en-display text-2xl sm:text-[1.85rem] font-semibold tracking-[0.14em]">
            {couple.groom.nameEn}{" "}
            <span className="italic font-normal">&amp;</span>{" "}
            {couple.bride.nameEn}
          </p>
          <p className="mt-1 text-xs tracking-[0.26em] text-[#B3C7F9]/75 font-en-body">
            {event.dateShort.replaceAll("-", " . ")} · KOH KONG, CAMBODIA
          </p>
        </div>
      </div>
    </footer>
  );
}
