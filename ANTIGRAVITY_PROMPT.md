# Google Antigravity Build Specification: Sopheak & SierLik Wedding E-Invitation

Build a mobile-first, bilingual (Khmer default, English toggle) static wedding e-invitation using **Vite + React + Tailwind CSS**, configured for static deployment on **GitHub Pages**.

Use the existing files in this workspace as your single source of truth:
- `src/data/weddingData.js` for all copy, dates, schedule, venue details, gallery list, ABA KHQR gift config, audio path, and contacts
- `src/utils/guest.js` for decoding the personalized guest name from the `?g=` query parameter
- `public/invite.ics` for the "Save to Calendar" button
- `public/images/` for `hero.webp`, `monogram.png`, `sketch-map.webp`, `og-preview.jpg`, `khqr-aba.png`, and `gallery-01.webp` through `gallery-10.webp`
- `public/audio/bgm.mp3` for subtle background music triggered when the guest taps the gold wax seal

## 1. Visual Theme & Typography

- **Color Palette (Serenity Blue, Midnight Navy, and Champagne Gold):**
  - Primary Periwinkle Blue: `#B3C7F9` (hero washes, soft borders, decorative floral and butterfly motifs, subtle gradients)
  - Ice Mist Tint: `#EEF3FE` (alternating section surfaces and soft info cards)
  - Midnight Navy: `#1E2E4F` (primary Khmer and English text, headings, schedule times, main action buttons; keep high WCAG contrast)
  - Champagne Gold: `#C9A96E` (opening wax seal, thin ornamental dividers, icon accents, couple monogram framing)
  - Pearl White: `#FAFBFD` (main page canvas and invitation card surfaces)
- **Google Fonts:**
  - Khmer display/ceremonial titles: `Moul`
  - Khmer body and mixed Khmer/Latin guest names: `Kantumruy Pro` (with `line-height: 1.75` so Khmer subscripts and Latin characters align cleanly)
  - English display/serif headings: `Cormorant Garamond`
  - English UI/body: `Plus Jakarta Sans`
- **Motif:** Soft botanical and subtle butterfly line-art accents inspired by the couple's physical card, rendered cleanly with lightweight inline SVG.

## 2. Core User Flow & Required Sections

1. **Opening Cover / Wax Seal Gate (Full Viewport):**
   - Displays `./images/monogram.png` (with a styled text fallback `សុភ័ក្ត្រ & សៀលិ`), wedding date (`18 . 01 . 2027`), and a prominent personalized guest greeting card:
     - Label: `សូមគោរពអញ្ជើញ` / `Cordially Inviting`
     - Guest name loaded via `getGuestName()` from `src/utils/guest.js` (supports mixed Khmer and English names such as `លោក Say SoKheng និង ភរិយា`)
   - Interactive Champagne Gold wax seal button (`ចុចលើត្រាមាស ដើម្បីបើកលិខិតអញ្ជើញ` / `Tap the gold seal to open your invitation`).
   - Tapping the seal smoothly reveals the main invitation, unlocks scrolling, and starts background music (`./audio/bgm.mp3`, looping softly) with a floating play/mute toggle button in the bottom-right corner.
2. **Sticky Minimal Header:**
   - Couple initials (`S & S`), quick jump button to Venue (`ទីតាំង` / `Location`), and Khmer / English language switcher (`ខ្មែរ | EN`).
3. **Hero Section:**
   - Hero portrait (`./images/hero.webp`), couple names (`ឃឹម សុភ័ក្ត្រ & តាន់ សៀលិ` / `Sopheak & SierLik`), date block (Monday, 18 January 2027, 5:30 PM), Khmer lunar date (`ថ្ងៃចន្ទ ១១កើត ខែបុស្ស ឆ្នាំមមី អដ្ឋស័ក ព.ស. ២៥៧០`), and venue summary.
4. **Formal Invitation Card:**
   - Displays both sets of parents, the personalized guest greeting banner (`សូមគោរពអញ្ជើញ [Guest Name]`), formal Khmer and English invitation wording, and reception details.
5. **Countdown Timer:**
   - Live countdown to `2027-01-18T17:30:00+07:00` (Days, Hours, Minutes, Seconds) in Periwinkle and Navy styled cards.
6. **Two-Day Wedding Programme (`កម្មវិធីសិរីមង្គលអាពាហ៍ពិពាហ៍`):**
   - Clean tabbed or vertical timeline split into **Day 1 (Sunday, 17 Jan 2027)** and **Day 2 (Monday, 18 Jan 2027)** using the schedule array in `src/data/weddingData.js`.
7. **Our Story & Interactive Photo Gallery / Wedding Album:**
   - Short bilingual story milestones section (toggled by `weddingData.story.enabled`).
   - Swipeable / clickable photo gallery displaying all photos in `weddingData.media.gallery` with a fullscreen lightbox viewer.
8. **Interactive Floating Lotus Lantern Canvas ("By Candlelight"):**
   - Lightweight HTML5 canvas section where guests tap midnight-blue water to float glowing champagne-gold lotus lanterns. Keep GPU/CPU usage minimal for mobile devices.
9. **Venue & Directions (`ទីកន្លែងប្រារព្ធពិធី`):**
   - Full Koh Kong venue address (`វិមានជ័យ អៀងអាយ, ភូមិ៣ សង្កាត់ស្មាច់មានជ័យ ក្រុងខេមរភូមិន្ទ ខេត្តកោះកុង`).
   - Clickable/zoomable sketch map (`./images/sketch-map.webp`).
   - Primary buttons: **Open Google Maps** (links to `weddingData.venue.googleMapsUrl`) and **Save to Calendar** (downloads `./invite.ics`).
10. **Wedding Gift (`ចំណងដៃ`) Section:**
    - Enabled via `weddingData.gift.enabled = true`. Clean card displaying the ABA KHQR image (`./images/khqr-aba.png`) with a "Tap to Enlarge" lightbox and a "Save QR" download button so guests can scan or upload it into the ABA Mobile app easily.
11. **Thank You, Apology Note & Host Contacts:**
    - Full Khmer thank-you and apology text from `weddingData.thankYou`.
    - Tap-to-call buttons (`tel:`) for `096 55 77 200`, `097 66 55 166`, and `016 25 27 28`.
    - Quick share buttons (Telegram, Messenger, Facebook, Copy Link) that share the base link cleanly.

## 3. Technical & Deployment Requirements

- **GitHub Pages Safe Paths:** Set `base: './'` in `vite.config.js` so relative asset paths work seamlessly on any GitHub Pages repository URL (`https://<user>.github.io/<repo>/`).
- **Social Share Preview (Open Graph):** Include Open Graph meta tags in `index.html` (`og:title`, `og:description`, `og:image` pointing to `./images/og-preview.jpg`, `twitter:card`) using a general bilingual title so Telegram and Messenger previews look clean for all guests.
- **In-App Browser Compatibility:** Ensure animations, lightbox, audio toggle, Google Maps link, QR save button, and `.ics` download work reliably inside Telegram and Facebook Messenger in-app mobile browsers on both iOS and Android.
- **No Backend Required:** Everything builds to a static `dist/` folder via `npm run build`.
- **Clean Code:** Keep all text and media paths strictly inside `src/data/weddingData.js`.
