/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        periwinkle: "#B3C7F9",
        "ice-mist": "#EEF3FE",
        "midnight-navy": "#1E2E4F",
        "champagne-gold": "#C9A96E",
        "pearl-white": "#FAFBFD",
      },
      fontFamily: {
        "kh-display": ['"Moul"', '"Cormorant Garamond"', "serif"],
        "kh-body": ['"Kantumruy Pro"', '"Plus Jakarta Sans"', "sans-serif"],
        "en-display": ['"Cormorant Garamond"', "Georgia", "serif"],
        "en-body": ['"Plus Jakarta Sans"', '"Kantumruy Pro"', "sans-serif"],
      },
      boxShadow: {
        card: "0 20px 55px -24px rgba(30, 46, 79, 0.24)",
        soft: "0 10px 30px -15px rgba(30, 46, 79, 0.16)",
        luxe: "0 24px 60px -20px rgba(30, 46, 79, 0.34), 0 0 0 1px rgba(201, 169, 110, 0.25)",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-8px) rotate(2.5deg)" },
        },
        swaySlow: {
          "0%, 100%": { transform: "rotate(-1.2deg) translateX(0px)" },
          "50%": { transform: "rotate(1.4deg) translateX(4px)" },
        },
        swayReverse: {
          "0%, 100%": { transform: "rotate(1.4deg) translateX(0px)" },
          "50%": { transform: "rotate(-1.2deg) translateX(-4px)" },
        },
        heartBeat: {
          "0%, 100%": { transform: "scale(1)" },
          "18%": { transform: "scale(1.12)" },
          "32%": { transform: "scale(0.98)" },
          "48%": { transform: "scale(1.08)" },
        },
        sealPulse: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(201, 169, 110, 0.48)" },
          "50%": { boxShadow: "0 0 0 16px rgba(201, 169, 110, 0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        equalize: {
          "0%, 100%": { transform: "scaleY(0.35)" },
          "50%": { transform: "scaleY(1)" },
        },
        bounceSoft: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(6px)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "float-slow": "floatSlow 6.8s ease-in-out infinite",
        "sway-slow": "swaySlow 7.5s ease-in-out infinite",
        "sway-reverse": "swayReverse 8.2s ease-in-out infinite",
        "heart-beat": "heartBeat 2.6s ease-in-out infinite",
        "seal-pulse": "sealPulse 2.8s ease-in-out infinite",
        shimmer: "shimmer 5.5s linear infinite",
        equalize: "equalize 1.1s ease-in-out infinite",
        "bounce-soft": "bounceSoft 2.4s ease-in-out infinite",
        "fade-in": "fadeIn 0.28s ease-out both",
        "fade-up": "fadeUp 0.52s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};
