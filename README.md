# Sopheak & SierLik Wedding E-Invitation

Bilingual (Khmer and English) static wedding invitation built for GitHub Pages with personalized per-guest greeting links, ABA KHQR wedding gift section, and background music.

## Folder Overview

- `ANTIGRAVITY_PROMPT.md`: Copy and paste this full prompt into Google Antigravity to scaffold and style the site.
- `src/data/weddingData.js`: All event details, two-day schedule, contacts, theme colors (`#B3C7F9`), ABA KHQR gift config, audio path, and gallery paths.
- `src/utils/guest.js`: Decodes the `?g=` URL-safe Base64 parameter into the guest's name with a clean fallback.
- `scripts/optimize_photos.py`: Resizes and converts your `.jpg` photos in `public/images/` into fast mobile `.webp` files (`hero.webp` and `gallery-01.webp` to `gallery-10.webp`). Preserves `og-preview.jpg` and `khqr-aba.*`.
- `scripts/generate_guest_links.py`: Converts `raw-assets/guests.xlsx` (`No`, `Name`) into `raw-assets/guests_with_links.xlsx` with personalized links and ready-to-send Telegram/Messenger messages.
- `public/invite.ics`: Calendar file for January 18, 2027 at 5:30 PM (Koh Kong).
- `public/images/monogram.png` and `public/images/sketch-map.webp`: Extracted from `raw-assets/sopheakxtansierlik.pdf` and styled to match your blue theme.
- `public/images/khqr-aba.png`: Place your cropped ABA KHQR image here.
- `public/audio/bgm.mp3`: Place your background music track here.
- `raw-assets/`: Private local folder holding `sopheakxtansierlik.pdf`, `guests.xlsx`, and original full-size photos (ignored by Git).
