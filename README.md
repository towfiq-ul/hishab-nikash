# Hishab Nikash – public pages

Static pages for the **Hishab Nikash** Android app (package `com.advancedinventorybd.hishabnikash`, in closed testing on Google Play),
served by GitHub Pages from the `master` branch root: https://towfiq-ul.github.io/hishab-nikash/

| Page | File | URL |
| --- | --- | --- |
| Home, with a live "Quick text" demo | `index.html` | https://towfiq-ul.github.io/hishab-nikash/ |
| How to use (step-by-step guide with app screenshots) | `how-to-use/index.html` | https://towfiq-ul.github.io/hishab-nikash/how-to-use/ |
| Become a beta user (join the Google Play closed test) | `beta-user/index.html` | https://towfiq-ul.github.io/hishab-nikash/beta-user/ |
| Privacy policy | `privacy-policy/index.html` | https://towfiq-ul.github.io/hishab-nikash/privacy-policy/ |
| Delete your data (Play Data safety "Delete data URL") | `delete-data/index.html` | https://towfiq-ul.github.io/hishab-nikash/delete-data/ |

Top menu on every page: Features · Try it · Screens · How to use · FAQ · Become Beta User · Get the app.

## Design

Same layout as the Investment app's site, in this app's own brand:

- **Colours:** palette 09 "Emerald & Onyx" from the app (`ui/theme/Color.kt`), warmed for print-like calm: ivory `#F8F6F1` background, white cards with hairline borders and soft shadows,
  ink `#14201C`, onyx `#0F1A17` for buttons, dark bands and the footer, emerald `#0B7A52` for accents and links, gold `#B8912F` hairlines.
- **Type:** the app's fonts (`ui/theme/Type.kt`): Lora for headings (italic emerald accents), Inter for text and money figures (tabular digits), from Google Fonts.
- **Shared styles and script:** `assets/site.css` and `assets/site.js` (menu, current-section highlight, reveal on scroll); each page keeps its own styles in its own `<style>` block.
  Pages load `site.css?v=3`: raise the number after a change so browsers fetch the new file.
- **"Delete your data"** links are bold red everywhere (`class="danger"`, also `.btn.danger`).
- **Logo:** `assets/logo.svg` is the app icon (`design/logo/hisab-app-icon.svg` in the app repo). `assets/og-image.png` is the
  1200×630 link preview.
- **Google Play:** `assets/play-qr.svg` is a QR code (level M, onyx on white) for the store page
  `https://play.google.com/store/apps/details?id=com.advancedinventorybd.hishabnikash`; `assets/google-play-badge.png` is Google's official badge.

## Circular views (JavaScript)

Three interactive views; each hides its plain fallback (grid, strip, chips) only when JavaScript runs (`.js` class), and all stop moving under *reduce motion*.

- **Home › Features: orbit.** The 11 feature cards are read from `.fgrid` and placed as icons on two rings (5 inner, 6 outer) that turn slowly in opposite directions; the disc in the middle shows the chosen feature. Hover, tap or Tab picks one; it moves on every 5 s while on screen and pauses on hover. Ring layers have `pointer-events:none` so the inner icons stay clickable. Edit the feature text in `.fgrid`, not in the script.
- **Home › Screens: clock.** The screenshots sit as marks around a clock rim; a gold hand sweeps clockwise to the one shown in the middle phone. Auto-advance every 4 s, play/pause, arrow keys, swipe. Click the middle screen to zoom it; moving the mouse shrinks it back (Esc, scroll or a second click close it).
- **How to use: step dial.** A ring of steps 1–8 beside the text, the current step at the top. Scrolling down turns it clockwise, up anticlockwise; the phone in the middle shows that step's screen (second screenshot half-way through a step). Dots are links to the sections. On phones the dial is smaller and pinned at the top.

## Quick text demo

`assets/quicktext.js` is a JavaScript port of the app's `domain/CauseParser.kt`: it turns shorthand such as
`bazar-1.2K, eggs-240, milk-180/-` into items with amounts and categories. It runs only in the page. Personal keywords from the
app's parser (an employer name, a specific rent label) are left out. Keep the grammar in step when the parser changes.

## Screenshots

`assets/screenshots/` are WebP copies of the app repo's `screens/*.png` (invented demo data, 540×1200). Never use real data.
`06-invest` and `10-profile-data` are not used: they still show "coming in M3/M5" placeholders. `02-home` still shows
"Lent / I owe: Coming in M5". All of them show the app's old look (Emerald & Onyx, Space Grotesk; the app is "Sage & Ivory" with
Lora + Inter since 16 Dec 2026). Retake them on the phone with demo data, then convert:

```bash
python3 -c "from PIL import Image; Image.open('in.png').convert('RGB').save('out.webp', 'WEBP', quality=86, method=6)"
```

## Privacy policy

Written from the app's code and `docs/decisions.md` (names the developer, Towfiqul Islam, as on the Play Console account, which Google Play requires; scopes `drive.appdata`, and `drive.file` only for the monthly .xlsx copy;
no ads or analytics). **Update it before ads (milestone M8) ship**, and keep the Play Data safety form in step.

## Run locally

```bash
python3 -m http.server 8090   # then open http://127.0.0.1:8090/
# links are absolute (/hishab-nikash/...): to follow them locally, serve a parent folder with a
# `hishab-nikash` symlink to this repo and open http://127.0.0.1:8090/hishab-nikash/
```

## Deploy

Plain HTML, no build step. Push to `master`, and turn on GitHub Pages (Settings › Pages › Deploy from branch `master`, `/ (root)`).

When the app is live on Google Play: change the home hero tag ("Now in testing") and the "Until launch, the Play page opens only
for beta users" lines under the QR codes (home `#download`, how-to-use), update the FAQ "When can I download it?", and update the `<lastmod>` dates in `sitemap.xml`.
