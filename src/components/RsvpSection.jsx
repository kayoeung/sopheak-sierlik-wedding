import React, { useEffect, useState } from "react";
import { CheckCircle2, Heart, Loader2, Send, Users } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { useReveal } from "../hooks/useReveal";
import { getGuestName } from "../utils/guest";
import { PastelFloralCorner, SectionHeading } from "./Ornaments";

const GUEST_COUNTS = [
  { value: "1", labelKh: "១ នាក់", labelEn: "1 Guest" },
  { value: "2", labelKh: "២ នាក់", labelEn: "2 Guests" },
];
const STORAGE_PREFIX = "sopheak_sierlik_rsvp_v1:";

function getStorageKey(name) {
  return `${STORAGE_PREFIX}${String(name || "guest").trim().toLowerCase()}`;
}

function readSavedResponse(name) {
  try {
    const raw = window.localStorage.getItem(getStorageKey(name));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

function writeSavedResponse(name, payload) {
  try {
    window.localStorage.setItem(
      getStorageKey(name),
      JSON.stringify({ ...payload, submittedAt: Date.now() })
    );
  } catch {
    // Ignore storage errors inside strict mobile WebViews
  }
}

export default function RsvpSection({ lang }) {
  const [ref, visible] = useReveal();
  const { rsvp } = weddingData;

  const guestName = getGuestName("kh");

  const [status, setStatus] = useState("attend");
  const [guestsCount, setGuestsCount] = useState("1");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  // Restore saved RSVP response keyed by the decoded ?g= guest name (or default)
  useEffect(() => {
    const saved = readSavedResponse(guestName);
    if (saved) {
      setStatus(saved.status || "attend");
      setGuestsCount(saved.guestsCount === "2" ? "2" : "1");
      setNote(saved.note || "");
      setSubmittedData(saved);
    }
  }, [guestName]);

  if (!rsvp?.enabled) return null;

  const isPlaceholderUrl =
    !rsvp.scriptUrl ||
    !rsvp.scriptUrl.trim() ||
    /placeholder|your[-_]?script/i.test(rsvp.scriptUrl);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg("");

    const cleanName = guestName.trim() || "ភ្ញៀវកិត្តិយស";

    if (isPlaceholderUrl) {
      setErrorMsg(
        lang === "kh"
          ? "ប្រព័ន្ធ RSVP មិនទាន់បានភ្ជាប់ Script URL នៅឡើយទេ។"
          : "RSVP endpoint is not configured yet. Please add a valid Google Apps Script URL in weddingData.js."
      );
      return;
    }

    const payload = {
      guestName: cleanName,
      status,
      guestsCount: status === "attend" ? guestsCount : "",
      note: note.trim(),
    };

    setSubmitting(true);
    try {
      await fetch(rsvp.scriptUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      writeSavedResponse(cleanName, payload);
      setSubmittedData(payload);
    } catch {
      setErrorMsg(
        lang === "kh"
          ? "មិនអាចផ្ញើបានទេ សូមពិនិត្យអ៊ីនធឺណិត ហើយព្យាយាមម្តងទៀត។"
          : "Could not send your response. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="py-8 sm:py-11 paper-pearl scroll-mt-12 relative overflow-hidden"
    >
      <div
        ref={ref}
        className={`max-w-xl mx-auto px-4 reveal ${visible ? "is-visible" : ""}`}
      >
        <SectionHeading
          eyebrow={lang === "kh" ? "RSVP" : "Kindly Respond"}
          title={lang === "kh" ? rsvp.titleKh : rsvp.titleEn}
          subtitle={lang === "kh" ? rsvp.subtitleKh : rsvp.subtitleEn}
          lang={lang}
        />

        <div className="mt-5 stationery-card rounded-[26px] p-5 sm:p-7 overflow-hidden">
          <PastelFloralCorner position="tl" className="w-11 h-11 absolute top-1.5 left-1.5 opacity-75 pointer-events-none" />
          <PastelFloralCorner position="tr" className="w-11 h-11 absolute top-1.5 right-1.5 opacity-75 pointer-events-none" />
          {submittedData ? (
            <div className="text-center py-3 animate-fade-in">
              <div
                style={{
                  backgroundColor: "#EEF3FE",
                  backgroundImage: "linear-gradient(135deg, #EEF3FE 0%, #FAFBFD 100%)",
                }}
                className="w-12 h-12 rounded-full border border-[#C9A96E] flex items-center justify-center mx-auto mb-3 shadow-sm"
              >
                {submittedData.status === "attend" ? (
                  <CheckCircle2 className="w-6 h-6 text-[#1E2E4F]" />
                ) : (
                  <Heart className="w-5 h-5 text-[#C9A96E] fill-[#C9A96E]" />
                )}
              </div>

              <h3
                className={`text-[#1E2E4F] font-semibold mb-1.5 ${
                  lang === "kh"
                    ? "font-kh-body text-base sm:text-lg"
                    : "font-en-display text-2xl"
                }`}
              >
                {lang === "kh"
                  ? "សូមអរគុណសម្រាប់ការឆ្លើយតប!"
                  : "Thank You for Your Response!"}
              </h3>

              <p
                className={`text-xs sm:text-sm text-[#1E2E4F]/85 max-w-sm mx-auto ${
                  lang === "kh" ? "font-kh-body" : "font-en-body"
                }`}
              >
                {submittedData.status === "attend"
                  ? lang === "kh"
                    ? (
                      <>
                        យើងខ្ញុំរីករាយនឹងស្វាគមន៍ {submittedData.guestName} (
                        {submittedData.guestsCount === "2" ? "២ នាក់" : "១ នាក់"}) ក្នុងថ្ងៃមង្គលរបស់
                        <span className="whitespace-nowrap">យើងខ្ញុំ។</span>
                      </>
                    )
                    : `We look forward to celebrating with you, ${submittedData.guestName} (${
                        submittedData.guestsCount === "2" ? "2 Guests" : "1 Guest"
                      }).`
                  : lang === "kh"
                  ? `សូមអរគុណ ${submittedData.guestName} ចំពោះការជម្រាបជូន និងពរជ័យដ៏ល្អ។`
                  : `Thank you for letting us know, ${submittedData.guestName}. You will be warmly in our thoughts!`}
              </p>

              {submittedData.note ? (
                <p
                  className={`mt-3 text-xs italic text-[#1E2E4F]/70 mist-glass-card rounded-xl px-3.5 py-2 border border-[#B3C7F9]/70 inline-block max-w-full break-words ${
                    lang === "kh" ? "font-kh-body not-italic" : "font-en-body"
                  }`}
                >
                  “{submittedData.note}”
                </p>
              ) : null}

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className={`text-xs font-medium text-[#8A6B32] underline underline-offset-4 hover:text-[#1E2E4F] transition-colors ${
                    lang === "kh" ? "font-kh-body" : "font-en-body"
                  }`}
                >
                  {lang === "kh" ? "កែប្រែការឆ្លើយតប" : "Update response"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Attendance Choice Cards */}
              <div>
                <p
                  className={`text-xs font-semibold text-[#1E2E4F] mb-1.5 ${
                    lang === "kh" ? "font-kh-body" : "font-en-body"
                  }`}
                >
                  {lang === "kh" ? "ការចូលរួម" : "Attendance"}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStatus("attend")}
                    style={
                      status === "attend"
                        ? {
                            backgroundColor: "#1E2E4F",
                            backgroundImage:
                              "linear-gradient(135deg, #1E2E4F 0%, #263A63 100%)",
                          }
                        : {
                            backgroundColor: "#EEF3FE",
                            backgroundImage:
                              "linear-gradient(180deg, #EEF3FE 0%, #E7EFFE 100%)",
                          }
                    }
                    className={`rounded-2xl px-3 py-3 border text-center transition-all active:scale-[0.98] ${
                      status === "attend"
                        ? "border-[#C9A96E] text-[#FAFBFD] shadow-soft"
                        : "border-[#B3C7F9] text-[#1E2E4F] hover:border-[#C9A96E]"
                    }`}
                  >
                    <span className="block font-kh-body font-semibold text-xs sm:text-sm leading-snug">
                      ចូលរួម
                    </span>
                    <span
                      className={`block font-en-body text-[11px] mt-0.5 ${
                        status === "attend" ? "text-[#B3C7F9]" : "text-[#1E2E4F]/70"
                      }`}
                    >
                      Joyfully Attend
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStatus("decline")}
                    style={
                      status === "decline"
                        ? {
                            backgroundColor: "#1E2E4F",
                            backgroundImage:
                              "linear-gradient(135deg, #1E2E4F 0%, #263A63 100%)",
                          }
                        : {
                            backgroundColor: "#EEF3FE",
                            backgroundImage:
                              "linear-gradient(180deg, #EEF3FE 0%, #E7EFFE 100%)",
                          }
                    }
                    className={`rounded-2xl px-3 py-3 border text-center transition-all active:scale-[0.98] ${
                      status === "decline"
                        ? "border-[#C9A96E] text-[#FAFBFD] shadow-soft"
                        : "border-[#B3C7F9] text-[#1E2E4F] hover:border-[#C9A96E]"
                    }`}
                  >
                    <span className="block font-kh-body font-semibold text-xs sm:text-sm leading-snug">
                      មិនអាចចូលរួម
                    </span>
                    <span
                      className={`block font-en-body text-[11px] mt-0.5 ${
                        status === "decline" ? "text-[#B3C7F9]" : "text-[#1E2E4F]/70"
                      }`}
                    >
                      Unable to Attend
                    </span>
                  </button>
                </div>
              </div>

              {/* 2 equal-width Guest Count buttons side by side (hidden when Unable to Attend) */}
              {status === "attend" && (
                <div className="animate-fade-in">
                  <p
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E2E4F] mb-1.5 ${
                      lang === "kh" ? "font-kh-body" : "font-en-body"
                    }`}
                  >
                    <Users className="w-3.5 h-3.5 text-[#8A6B32]" />
                    <span>{lang === "kh" ? "ចំនួនភ្ញៀវ" : "Number of Guests"}</span>
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {GUEST_COUNTS.map((opt) => {
                      const active = guestsCount === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setGuestsCount(opt.value)}
                          style={
                            active
                              ? {
                                  backgroundColor: "#C9A96E",
                                  backgroundImage:
                                    "linear-gradient(135deg, #D9BC84 0%, #C9A96E 100%)",
                                }
                              : {
                                  backgroundColor: "#EEF3FE",
                                  backgroundImage:
                                    "linear-gradient(180deg, #FFFFFF 0%, #EEF3FE 100%)",
                                }
                          }
                          className={`py-2.5 px-3 rounded-2xl border text-xs sm:text-sm font-semibold transition-all active:scale-[0.98] ${
                            lang === "kh" ? "font-kh-body" : "font-en-body"
                          } ${
                            active
                              ? "border-[#A98443] text-[#1E2E4F] shadow-sm"
                              : "border-[#B3C7F9] text-[#1E2E4F]/85 hover:border-[#C9A96E]"
                          }`}
                        >
                          {lang === "kh" ? opt.labelKh : opt.labelEn}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Polite Wish Label (no "optional" text) */}
              <div>
                <label
                  htmlFor="rsvp-note"
                  className={`block text-xs font-semibold text-[#1E2E4F] mb-1.5 ${
                    lang === "kh" ? "font-kh-body" : "font-en-body"
                  }`}
                >
                  {lang === "kh" ? "សារជូនពរ" : "Wishes for the Couple"}
                </label>
                <textarea
                  id="rsvp-note"
                  rows={2}
                  maxLength={280}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={
                    lang === "kh"
                      ? "សរសេរសារជូនពរដល់គូស្វាមីភរិយា..."
                      : "Share your warm wishes for Sopheak & SierLik..."
                  }
                  style={{
                    backgroundColor: "#FAFBFD",
                    backgroundImage:
                      "linear-gradient(180deg, #FFFFFF 0%, #FAFBFD 100%)",
                  }}
                  className="w-full resize-none rounded-xl border border-[#B3C7F9] focus:border-[#C9A96E] focus:ring-2 focus:ring-[#B3C7F9]/50 outline-none px-3.5 py-2.5 text-sm text-[#1E2E4F] placeholder:text-[#1E2E4F]/40 font-kh-body transition-all"
                />
              </div>

              {errorMsg ? (
                <p
                  role="alert"
                  className={`text-xs text-[#9B2C2C] bg-[#FFF5F5] border border-[#FEB2B2] rounded-xl px-3 py-2 ${
                    lang === "kh" ? "font-kh-body" : "font-en-body"
                  }`}
                >
                  {errorMsg}
                </p>
              ) : null}

              {isPlaceholderUrl && !errorMsg ? (
                <p
                  className={`text-xs text-[#8A6B32] bg-[#EEF3FE] border border-[#C9A96E]/60 rounded-xl px-3 py-2 ${
                    lang === "kh" ? "font-kh-body" : "font-en-body"
                  }`}
                >
                  {lang === "kh"
                    ? "សូមបញ្ចូល Google Apps Script URL ក្នុង src/data/weddingData.js ដើម្បីទទួលការឆ្លើយតប។"
                    : "Configure rsvp.scriptUrl in src/data/weddingData.js to enable submissions."}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                style={{
                  backgroundColor: "#1E2E4F",
                  backgroundImage:
                    "linear-gradient(135deg, #1E2E4F 0%, #263A63 100%)",
                }}
                className={`w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full text-[#FAFBFD] border border-[#C9A96E]/65 text-sm font-semibold shadow-soft transition-all active:scale-[0.99] disabled:opacity-65 disabled:cursor-not-allowed ${
                  lang === "kh" ? "font-kh-body" : "font-en-body"
                }`}
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#C9A96E]" />
                ) : (
                  <Send className="w-4 h-4 text-[#C9A96E]" />
                )}
                <span>
                  {submitting
                    ? lang === "kh"
                      ? "កំពុងផ្ញើ..."
                      : "Sending..."
                    : lang === "kh"
                    ? "បញ្ជូនការឆ្លើយតប"
                    : "Submit RSVP"}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
