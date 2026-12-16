# Hishab Nikash website – summary

Static website for the **Hishab Nikash** Android app (`com.advancedinventorybd.hishabnikash`), built on 15 December 2026.
It follows the layout of the Investment app's site (`../investment-web`) in Hishab Nikash's own brand, then was redesigned to look
more elegant and be easier to use, with the wording kept the same.

- **Live URL (once GitHub Pages is on):** https://towfiq-ul.github.io/hishab-nikash/
- **Repo:** `git@github.com:towfiq-ul/hishab-nikash.git`, branch `master`. First published 15 December 2026.
- **Run locally:** `python3 -m http.server 8090`, then open http://127.0.0.1:8090/

## Pages

| Page | File | What's on it |
| --- | --- | --- |
| Home | `index.html` | Hero, facts strip, spreadsheet vs app comparison, net-worth highlight and **features orbit**, **live quick-text demo**, example month, **screens clock** (click to zoom), setup steps, who it's for, privacy panel, FAQ, "Get it on Google Play" (QR + badge) |
| How to use | `how-to-use/index.html` | 8-step guide with a **step dial** that turns with the scroll and shows each step's screen (sign in, accounts, import, add entries, Home & ledger, balance check, wealth & reports, backup & safety) |
| Become a beta user | `beta-user/index.html` | Join the Google Group, accept the testing invite, install (QR + badge), stay 14 days; help tips, feedback |
| Privacy policy | `privacy-policy/index.html` | Written from the app's code and `docs/decisions.md`: data handled, Google scopes, Drive backup, import/export, app lock, Limited Use, deletion |
| Delete your data | `delete-data/index.html` | Steps to remove data from the phone and from Google Drive (the URL Google Play's Data safety form asks for) |
| Not found | `404.html` | Simple page linking back home |

Also: `sitemap.xml`, `.nojekyll`, `README.md` (maintenance notes).

## Assets

| File | Purpose |
| --- | --- |
| `assets/site.css` | Shared design: colours, type, buttons, top menu, footer, subpage layouts |
| `assets/site.js` | Shared behaviour: mobile menu, current-section highlight, reveal on scroll, "On this page" highlight |
| `assets/quicktext.js` | JavaScript port of the app's `CauseParser.kt` for the home page demo (personal keywords left out) |
| `assets/logo.svg` | App icon, from `design/logo/hisab-app-icon.svg` |
| `assets/og-image.png` | 1200×630 link preview, rendered with headless Chrome |
| `assets/screenshots/*.webp` | 10 app screenshots with invented demo data, converted from the app repo's `screens/*.png` |
| `assets/play-qr.svg`, `assets/google-play-badge.png` | QR code for the Play page and Google's official badge |

## Design

- **Type:** the app's fonts: Lora for headings, Inter for text and money figures.
- **Colour:** the app's "Emerald & Onyx" palette on warm ivory `#F8F6F1`; onyx `#0F1A17` for buttons, dark bands and the footer; emerald
  `#0B7A52` for accents; gold `#B8912F` hairlines. White cards with hairline borders and soft shadows; no glass blur or colour blobs.
- **Usability:** full-screen mobile menu, circular views (features orbit, screens clock with zoom, how-to-use step dial) with the old
  grid / strip as no-JavaScript fallbacks, lightbox for screenshots, 44px+ tap targets, visible keyboard focus, reduced-motion support.
- **Tagline:** "All your money, in balance." with "Private ledger · works offline · backed up to your Drive" (same as the Play banner and the app).

## Open items

1. **In closed testing on Google Play.** Download blocks show the QR code and Play badge; until launch the Play page opens only for
   beta users. At launch: change the hero tag ("Now in testing"), the lines under the QR codes and the FAQ "When can I download it?".
2. **Contact email** is `towfiq106@gmail.com`, the same one investment-web uses. Change it if the app gets its own.
3. **Out-of-date screenshots:** all show the app's old look (Emerald & Onyx); `02-home` (used as the hero image) still shows "Lent / I owe:
   Coming in M5". `06-invest` and `10-profile-data` were left out because they show "coming in M3/M5" placeholders. Retake them on the Pixel 7 with demo data.
4. **Design images** in the app repo (`screens/design/`) were not used: they are based on the owner's real accounts with names and amounts swapped.
5. **Privacy policy** says the app has no ads or analytics, which is true today. Update it, and the Play Data safety form, before ads (M8) ship.
6. **Publishing:** pushed to `master`; turn on GitHub Pages if it is not on yet (Settings › Pages › Deploy from branch `master`, `/ (root)`).
7. **Not yet checked in a browser:** the features orbit, screens clock and zoom, and the step dial at phone and desktop widths.
