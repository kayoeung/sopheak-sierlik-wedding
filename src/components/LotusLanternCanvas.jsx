import React, { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import { SectionHeading } from "./Ornaments";

const MAX_LANTERNS = 24;

function createLantern(x, y, width, height, seed = false) {
  return {
    x,
    y,
    vx: (Math.random() - 0.5) * 0.22 + 0.09,
    vy: (Math.random() - 0.5) * 0.08,
    scale: 0.72 + Math.random() * 0.48,
    phase: Math.random() * Math.PI * 2,
    opacity: seed ? 1 : 0.02,
    minY: height * 0.28,
    maxY: height * 0.88,
    width,
  };
}

function drawLotusLantern(ctx, lantern, time) {
  const { x, y, scale, phase, opacity } = lantern;
  const bob = Math.sin(time * 1.4 + phase) * 2.2;
  const flicker = 0.88 + Math.sin(time * 5.2 + phase * 1.7) * 0.12;
  const ly = y + bob;

  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.translate(x, ly);
  ctx.scale(scale, scale);

  // Reflected shimmering light on the water below
  const refl = ctx.createRadialGradient(0, 14, 1, 0, 16, 26);
  refl.addColorStop(0, `rgba(229, 198, 130, ${0.38 * flicker})`);
  refl.addColorStop(0.5, `rgba(201, 169, 110, ${0.14 * flicker})`);
  refl.addColorStop(1, "rgba(201, 169, 110, 0)");
  ctx.fillStyle = refl;
  ctx.beginPath();
  ctx.ellipse(0, 15, 24, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ambient halo around candle
  const halo = ctx.createRadialGradient(0, -6, 1, 0, -4, 34);
  halo.addColorStop(0, `rgba(255, 232, 168, ${0.65 * flicker})`);
  halo.addColorStop(0.35, `rgba(201, 169, 110, ${0.28 * flicker})`);
  halo.addColorStop(1, "rgba(201, 169, 110, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, -4, 34, 0, Math.PI * 2);
  ctx.fill();

  // Floating water ring beneath lotus
  ctx.strokeStyle = "rgba(179, 199, 249, 0.24)";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.ellipse(0, 5, 19, 4.5, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Outer petals (soft champagne-ivory)
  ctx.fillStyle = "rgba(238, 224, 192, 0.86)";
  ctx.strokeStyle = "rgba(201, 169, 110, 0.65)";
  ctx.lineWidth = 0.8;

  // Far left & right petals
  ctx.beginPath();
  ctx.moveTo(-2, 4);
  ctx.quadraticCurveTo(-18, 2, -16, -8);
  ctx.quadraticCurveTo(-8, -3, -1, 3);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(2, 4);
  ctx.quadraticCurveTo(18, 2, 16, -8);
  ctx.quadraticCurveTo(8, -3, 1, 3);
  ctx.fill();
  ctx.stroke();

  // Inner petals (warm gold-tinted)
  ctx.fillStyle = "rgba(250, 238, 206, 0.94)";
  ctx.beginPath();
  ctx.moveTo(-1, 4);
  ctx.quadraticCurveTo(-11, -3, -9, -13);
  ctx.quadraticCurveTo(-3, -7, 0, 3);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(1, 4);
  ctx.quadraticCurveTo(11, -3, 9, -13);
  ctx.quadraticCurveTo(3, -7, 0, 3);
  ctx.fill();
  ctx.stroke();

  // Center petal
  ctx.fillStyle = "rgba(255, 248, 224, 0.96)";
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.quadraticCurveTo(-6, -5, 0, -15);
  ctx.quadraticCurveTo(6, -5, 0, 4);
  ctx.fill();

  // Candle flame glow
  ctx.fillStyle = `rgba(255, 220, 128, ${flicker})`;
  ctx.beginPath();
  ctx.moveTo(0, -14 - flicker * 2.5);
  ctx.quadraticCurveTo(3.2, -9, 0, -5.5);
  ctx.quadraticCurveTo(-3.2, -9, 0, -14 - flicker * 2.5);
  ctx.fill();

  ctx.fillStyle = "#FFFDF5";
  ctx.beginPath();
  ctx.arc(0, -8.5, 1.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export default function LotusLanternCanvas({ lang }) {
  const [sectionRef, visible] = useReveal(0.1);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const lanternsRef = useRef([]);
  const ripplesRef = useRef([]);
  const starsRef = useRef([]);
  const sizeRef = useRef({ width: 640, height: 320 });
  const inViewRef = useRef(false);
  const rafRef = useRef(null);
  const reducedMotionRef = useRef(false);

  const [lanternCount, setLanternCount] = useState(6);

  const seedLanterns = useCallback((width, height) => {
    const initial = [];
    for (let i = 0; i < 6; i += 1) {
      const x = width * (0.1 + (i / 5.4) * 0.8) + (Math.random() - 0.5) * 32;
      const y = height * (0.38 + Math.random() * 0.42);
      initial.push(createLantern(x, y, width, height, true));
    }
    lanternsRef.current = initial;
    ripplesRef.current = [];
    setLanternCount(initial.length);

    const stars = [];
    for (let i = 0; i < 28; i += 1) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.22,
        r: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
      });
    }
    starsRef.current = stars;
  }, []);

  const renderFrame = useCallback((timeSec) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = sizeRef.current;
    const horizon = height * 0.24;

    // Night sky above horizon
    const sky = ctx.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, "#0E172A");
    sky.addColorStop(1, "#1C2C4D");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, horizon);

    // Gentle twinkling stars
    starsRef.current.forEach((star) => {
      const alpha = 0.35 + Math.sin(timeSec * 1.8 + star.phase) * 0.3;
      ctx.fillStyle = `rgba(238, 243, 254, ${Math.max(0.1, alpha)})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Subtle soft horizon glow
    const horizonGlow = ctx.createRadialGradient(
      width * 0.5,
      horizon,
      10,
      width * 0.5,
      horizon,
      width * 0.48
    );
    horizonGlow.addColorStop(0, "rgba(179, 199, 249, 0.2)");
    horizonGlow.addColorStop(1, "rgba(30, 46, 79, 0)");
    ctx.fillStyle = horizonGlow;
    ctx.fillRect(0, horizon - 30, width, 60);

    // Midnight water surface
    const water = ctx.createLinearGradient(0, horizon, 0, height);
    water.addColorStop(0, "#1A2947");
    water.addColorStop(0.55, "#1E2E4F");
    water.addColorStop(1, "#101A30");
    ctx.fillStyle = water;
    ctx.fillRect(0, horizon, width, height - horizon);

    // Subtle horizontal water shimmer lines
    ctx.strokeStyle = "rgba(179, 199, 249, 0.08)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i += 1) {
      const ry = horizon + 18 + i * ((height - horizon - 28) / 5.5);
      const waveOffset = Math.sin(timeSec * 0.7 + i * 1.3) * 14;
      ctx.beginPath();
      ctx.moveTo(width * 0.08 + waveOffset, ry);
      ctx.lineTo(width * 0.36 + waveOffset, ry);
      ctx.moveTo(width * 0.58 - waveOffset, ry + 5);
      ctx.lineTo(width * 0.88 - waveOffset, ry + 5);
      ctx.stroke();
    }

    // Expanding tap ripples
    for (let i = ripplesRef.current.length - 1; i >= 0; i -= 1) {
      const rip = ripplesRef.current[i];
      rip.radius += 0.9;
      rip.alpha -= 0.015;
      if (rip.alpha <= 0) {
        ripplesRef.current.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = `rgba(201, 169, 110, ${rip.alpha})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(rip.x, rip.y + 4, rip.radius, rip.radius * 0.32, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Update & sort lanterns by depth (y) so closer ones overlap naturally
    const list = lanternsRef.current;
    list.sort((a, b) => a.y - b.y);
    for (let i = 0; i < list.length; i += 1) {
      const lantern = list[i];
      if (!reducedMotionRef.current) {
        lantern.x += lantern.vx;
        lantern.y += lantern.vy + Math.sin(timeSec * 0.5 + lantern.phase) * 0.035;
        if (lantern.opacity < 1) lantern.opacity = Math.min(1, lantern.opacity + 0.045);

        if (lantern.x > width + 32) lantern.x = -32;
        if (lantern.x < -32) lantern.x = width + 32;
        if (lantern.y < lantern.minY) lantern.vy = Math.abs(lantern.vy) * 0.8 + 0.02;
        if (lantern.y > lantern.maxY) lantern.vy = -Math.abs(lantern.vy) * 0.8 - 0.02;
      } else {
        lantern.opacity = 1;
      }
      drawLotusLantern(ctx, lantern, timeSec);
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    reducedMotionRef.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(280, Math.floor(rect.width));
      const height = Math.max(260, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      sizeRef.current = { width, height };
      if (!lanternsRef.current.length) {
        seedLanterns(width, height);
      } else {
        lanternsRef.current.forEach((l) => {
          l.minY = height * 0.28;
          l.maxY = height * 0.88;
          l.width = width;
          l.y = Math.max(l.minY, Math.min(l.maxY, l.y));
          if (l.x > width) l.x = Math.random() * width;
        });
        starsRef.current.forEach((s) => {
          s.x = Math.random() * width;
          s.y = Math.random() * height * 0.22;
        });
      }
      renderFrame(performance.now() * 0.001);
    };

    resize();
    window.addEventListener("resize", resize);

    const stopLoop = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const tick = (now) => {
      if (!inViewRef.current) {
        rafRef.current = null;
        return;
      }
      renderFrame(now * 0.001);
      rafRef.current = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotionRef.current || rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(tick);
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inViewRef.current = entries.some((entry) => entry.isIntersecting);
              if (inViewRef.current) startLoop();
              else stopLoop();
            },
            { threshold: 0.05 }
          )
        : null;

    if (observer) observer.observe(container);
    else {
      inViewRef.current = true;
      startLoop();
    }

    return () => {
      stopLoop();
      window.removeEventListener("resize", resize);
      if (observer) observer.disconnect();
    };
  }, [renderFrame, seedLanterns]);

  const handleWaterTap = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = Math.max(
      sizeRef.current.height * 0.29,
      Math.min(sizeRef.current.height * 0.87, e.clientY - rect.top)
    );

    ripplesRef.current.push({ x, y, radius: 6, alpha: 0.65 });
    const next = createLantern(
      x,
      y,
      sizeRef.current.width,
      sizeRef.current.height,
      false
    );
    lanternsRef.current.push(next);
    if (lanternsRef.current.length > MAX_LANTERNS) {
      lanternsRef.current.shift();
    }
    setLanternCount(lanternsRef.current.length);

    if (reducedMotionRef.current) {
      renderFrame(performance.now() * 0.001);
    }
  };

  const handleReset = () => {
    seedLanterns(sizeRef.current.width, sizeRef.current.height);
    renderFrame(performance.now() * 0.001);
  };

  return (
    <section
      id="candlelight"
      className="py-8 sm:py-11 paper-navy relative overflow-hidden"
    >
      <div
        ref={sectionRef}
        className={`max-w-4xl mx-auto px-4 reveal ${visible ? "is-visible" : ""}`}
      >
        <SectionHeading
          eyebrow={lang === "kh" ? "MAKE A WISH" : "By Candlelight"}
          title={
            lang === "kh" ? "បណ្តែតប្រទីបជូនពរ" : "Float a Lotus Lantern"
          }
          subtitle={
            lang === "kh"
              ? "ចុចលើផ្ទៃទឹកខាងក្រោម ដើម្បីបណ្តែតប្រទីបផ្កាឈូកជូនពរដល់គូស្វាមីភរិយា"
              : "Tap anywhere on the water to float a glowing champagne-gold lotus lantern with your wish"
          }
          lang={lang}
          light
        />

        <div className="mt-5 rounded-[24px] overflow-hidden border border-[#C9A96E]/55 shadow-card bg-[#0E172A]">
          <div
            ref={containerRef}
            className="relative w-full h-[220px] sm:h-[250px]"
          >
            <canvas
              ref={canvasRef}
              onClick={handleWaterTap}
              className="block w-full h-full cursor-pointer touch-manipulation"
              role="img"
              aria-label={
                lang === "kh"
                  ? "ផ្ទៃទឹកបណ្តែតប្រទីបផ្កាឈូក"
                  : "Interactive midnight water with floating lotus lanterns"
              }
            />
          </div>

          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 bg-[#131F38] border-t border-[#B3C7F9]/15">
            <p
              className={`inline-flex items-center gap-2 text-xs text-[#EEF3FE]/85 ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C9A96E]" />
              <span>
                {lang === "kh"
                  ? `ប្រទីបកំពុងអណ្តែត៖ ${lanternCount}`
                  : `${lanternCount} lanterns floating`}
              </span>
            </p>
            <button
              type="button"
              onClick={handleReset}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#B3C7F9]/30 hover:border-[#C9A96E]/70 text-[#EEF3FE]/85 hover:text-[#FAFBFD] text-xs transition-colors ${
                lang === "kh" ? "font-kh-body" : "font-en-body"
              }`}
            >
              <RotateCcw className="w-3 h-3" />
              <span>{lang === "kh" ? "កំណត់ឡើងវិញ" : "Reset"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
