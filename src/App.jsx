import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { weddingData } from "./data/weddingData";
import { OPENING_TIMING } from "./constants/openingTiming";
import { getGuestName } from "./utils/guest";
import AmbientLayer from "./components/AmbientLayer";
import WaxSealGate from "./components/WaxSealGate";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import FormalInviteSection from "./components/FormalInviteSection";
import ProgrammeSection from "./components/ProgrammeSection";
import GallerySection from "./components/GallerySection";
import LotusLanternCanvas from "./components/LotusLanternCanvas";
import VenueSection from "./components/VenueSection";
import RsvpSection from "./components/RsvpSection";
import GiftSection from "./components/GiftSection";
import ThankYouFooter from "./components/ThankYouFooter";
import MusicToggle from "./components/MusicToggle";

export default function App() {
  const [lang, setLang] = useState("kh");
  // "closed" -> "opening" (~6.2s staged fairytale reveal) -> "open" (gate unmounted)
  const [gateStage, setGateStage] = useState("closed");
  const [isPlaying, setIsPlaying] = useState(false);
  const [toast, setToast] = useState(null);
  const audioRef = useRef(null);
  const toastTimerRef = useRef(null);
  const gateTimerRef = useRef(null);

  const guestName = useMemo(() => getGuestName(lang), [lang]);
  const isRevealed = gateStage !== "closed";
  const isFullyOpen = gateStage === "open";

  useEffect(() => {
    document.documentElement.lang = lang === "kh" ? "km" : "en";
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--color-primary-blue", weddingData.theme.primaryBlue);
    root.style.setProperty("--color-light-tint", weddingData.theme.lightTint);
    root.style.setProperty("--color-midnight-navy", weddingData.theme.midnightNavy);
    root.style.setProperty("--color-champagne-gold", weddingData.theme.champagneGold);
    root.style.setProperty("--color-pearl-white", weddingData.theme.pearlWhite);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isFullyOpen ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isFullyOpen]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (gateTimerRef.current) window.clearTimeout(gateTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  /**
   * Gold wax seal click handler:
   * - Guards against double-taps while the reveal plays.
   * - Calls audio.play() synchronously (zero setTimeout) so mobile browsers
   *   and Telegram/Messenger WebViews start bgm.mp3 reliably.
   * - Schedules unmounting of WaxSealGate after the slow butterfly reveal.
   */
  const handleOpenInvitation = () => {
    if (gateStage !== "closed") return;

    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.38;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }

    setGateStage("opening");

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const durationMs = prefersReduced
      ? OPENING_TIMING.reducedMotionMs
      : OPENING_TIMING.totalMs;

    if (gateTimerRef.current) window.clearTimeout(gateTimerRef.current);
    gateTimerRef.current = window.setTimeout(() => {
      setGateStage("open");
      gateTimerRef.current = null;
    }, durationMs);
  };

  const handleSkipOpening = () => {
    if (gateTimerRef.current) {
      window.clearTimeout(gateTimerRef.current);
      gateTimerRef.current = null;
    }
    setGateStage("open");
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.volume = 0.38;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => {
            setIsPlaying(false);
            showToast(
              lang === "kh"
                ? "មិនអាចចាក់ភ្លេងបានទេនៅលើកម្មវិធីរុករកនេះ"
                : "Audio playback was blocked by this browser"
            );
          });
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="min-h-[100dvh] outer-canvas text-[#1E2E4F] relative">
      {/* Background audio with preload="none" for fast initial load */}
      <audio
        ref={audioRef}
        src={weddingData.media.bgmAudio}
        loop
        preload="none"
        playsInline
      />

      {/* Opening seal gate — unmounts cleanly once the butterfly reveal completes */}
      {!isFullyOpen && (
        <WaxSealGate
          stage={gateStage}
          lang={lang}
          onToggleLang={setLang}
          guestName={guestName}
          onOpen={handleOpenInvitation}
          onSkip={handleSkipOpening}
        />
      )}

      {/* Subtle ambient fine-line butterflies in outer margins */}
      <AmbientLayer active={isFullyOpen} />

      {/* Centered framed editorial column on desktop, full-bleed on mobile */}
      <div className="column-shell relative z-10 w-full max-w-[760px] mx-auto shadow-[0_0_60px_rgba(30,46,79,0.14)] md:border-x md:border-[#C9A96E]/40">
        <Header lang={lang} onToggleLang={setLang} visible={isRevealed} />

        <main aria-hidden={!isRevealed}>
          <HeroSection lang={lang} />
          <FormalInviteSection lang={lang} guestName={guestName} />
          <ProgrammeSection lang={lang} />
          <GallerySection lang={lang} />
          <LotusLanternCanvas lang={lang} />
          <VenueSection lang={lang} onNotify={showToast} />
          <RsvpSection lang={lang} />
          <GiftSection lang={lang} onNotify={showToast} />
        </main>

        <ThankYouFooter lang={lang} onNotify={showToast} ariaHidden={!isRevealed} />
      </div>

      {/* Compact circular bottom-right play / mute toggle */}
      <MusicToggle
        isPlaying={isPlaying}
        onToggle={handleToggleMusic}
        lang={lang}
        visible={isRevealed}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          style={{
            bottom: "max(4.6rem, calc(env(safe-area-inset-bottom) + 3.8rem))",
          }}
          className="fixed left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#1E2E4F]/95 text-[#FAFBFD] border border-[#C9A96E]/65 text-xs sm:text-[0.82rem] shadow-card max-w-[90vw] text-center animate-fade-up pointer-events-none"
        >
          <span className={lang === "kh" ? "font-kh-body" : "font-en-body"}>
            {toast}
          </span>
        </div>
      )}
    </div>
  );
}
