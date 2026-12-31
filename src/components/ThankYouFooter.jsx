import React, { useState } from "react";
import { Check, Copy, MessageCircle, Phone, Send, Share2 } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { useReveal } from "../hooks/useReveal";
import { copyTextSafely, getCleanBaseUrl } from "../utils/share";
import {
  ButterflyMotif,
  GoldDivider,
  PastelFloralCorner,
  SectionHeading,
} from "./Ornaments";
import { KohRongShorelineBackdrop } from "./CambodianLandscapes";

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
      className="paper-periwinkle text-[#1E2E4F] pt-4 pb-28 sm:pb-32 relative overflow-hidden"
    >
      {/* Crisp 1px gold/navy hairline rule */}
      <div className="max-w-xl mx-auto px-6 mb-7" aria-hidden="true">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C9A96E]/70 to-transparent" />
      </div>

      <ButterflyMotif
        className="w-9 h-7 absolute top-14 right-5 sm:right-14 opacity-55 animate-float-slow pointer-events-none"
        color="#C9A96E"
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
        />

        <div className="stationery-card mt-5 rounded-[26px] px-4 py-5 sm:px-8 sm:py-7 text-center overflow-hidden">
          <PastelFloralCorner position="tl" className="w-11 h-11 absolute top-1.5 left-1.5 opacity-80 pointer-events-none" />
          <PastelFloralCorner position="tr" className="w-11 h-11 absolute top-1.5 right-1.5 opacity-80 pointer-events-none" />
          <PastelFloralCorner position="bl" className="w-11 h-11 absolute bottom-1.5 left-1.5 opacity-70 pointer-events-none" />
          <PastelFloralCorner position="br" className="w-11 h-11 absolute bottom-1.5 right-1.5 opacity-70 pointer-events-none" />
          <p
            className={`text-[0.84rem] sm:text-[0.92rem] text-[#1E2E4F]/90 max-w-2xl mx-auto ${
              lang === "kh" ? "font-kh-body leading-[1.85]" : "font-en-body leading-relaxed"
            }`}
          >
            {lang === "kh" ? thankYou.bodyKh : thankYou.bodyEn}
          </p>

          <GoldDivider className="max-w-[160px] mx-auto my-5" />

          {/* Host Contacts (tap-to-call) */}
          <p
            className={`text-xs uppercase tracking-[0.22em] text-[#8A6B32] font-semibold mb-3 ${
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
                className="mist-glass-card flex items-center justify-center sm:flex-col gap-2 sm:gap-0.5 px-3.5 py-2.5 rounded-2xl border border-[#B3C7F9] hover:border-[#C9A96E] text-[#1E2E4F] transition-all active:scale-[0.98]"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#1E2E4F]/75">
                  <Phone className="w-3.5 h-3.5 text-[#8A6B32]" />
                  <span className={lang === "kh" ? "font-kh-body" : "font-en-body"}>
                    {lang === "kh" ? contact.labelKh : contact.labelEn}
                  </span>
                </span>
                <span className="font-en-body font-semibold text-sm tabular-nums tracking-wide text-[#1E2E4F]">
                  {contact.display}
                </span>
              </a>
            ))}
          </div>

          <GoldDivider className="max-w-[160px] mx-auto my-5" />

          {/* Quick Share Bar */}
          <p
            className={`text-xs uppercase tracking-[0.22em] text-[#8A6B32] font-semibold mb-3 ${
              lang === "kh" ? "font-kh-body tracking-wide text-[0.82rem]" : "font-en-body"
            }`}
          >
            {lang === "kh" ? "ចែករំលែកលិខិតអញ្ជើញ" : "Share Invitation"}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1E2E4F] hover:bg-[#263A63] text-[#FAFBFD] text-xs font-semibold transition-colors ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              <Send className="w-3.5 h-3.5 text-[#C9A96E]" />
              <span>Telegram</span>
            </a>

            <button
              type="button"
              onClick={handleMessengerShare}
              className={`mist-glass-card inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#B3C7F9] hover:border-[#C9A96E] text-[#1E2E4F] text-xs font-semibold transition-colors ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#1E2E4F]" />
              <span>Messenger</span>
            </button>

            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`mist-glass-card inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#B3C7F9] hover:border-[#C9A96E] text-[#1E2E4F] text-xs font-semibold transition-colors ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              <Share2 className="w-3.5 h-3.5 text-[#1E2E4F]" />
              <span>Facebook</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className={`light-glass-card inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C9A96E] text-[#1E2E4F] text-xs font-semibold transition-colors ${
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

        {/* Closing signature in solid Midnight Navy & Champagne Gold */}
        <div className="mt-7 text-center">
          <p className="font-en-display text-2xl sm:text-[1.85rem] font-semibold tracking-[0.14em] text-[#1E2E4F]">
            {couple.groom.nameEn}{" "}
            <span className="italic font-normal text-[#8A6B32]">&amp;</span>{" "}
            {couple.bride.nameEn}
          </p>
          <p className="mt-1 text-xs tracking-[0.26em] text-[#1E2E4F]/75 font-en-body font-medium">
            {event.dateShort.replaceAll("-", " . ")} · KOH KONG, CAMBODIA
          </p>
        </div>
      </div>

      {/* 3. Animated Koh Rong beach shoreline: rolling waves, swaying palms & gold shimmers */}
      <KohRongShorelineBackdrop className="absolute inset-x-0 bottom-0 h-40 sm:h-48 z-0" />
    </footer>
  );
}
