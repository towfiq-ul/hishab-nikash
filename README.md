# Hishab Nikash – public pages

Static pages for the **Hishab Nikash** Android app (package `com.advancedinventorybd.hishabnikash`, coming soon to Google Play),
served by GitHub Pages from the `master` branch root: https://towfiq-ul.github.io/hishab-nikash/

| Page | File | URL |
| --- | --- | --- |
| Home, with a live "Quick text" demo | `index.html` | https://towfiq-ul.github.io/hishab-nikash/ |
| How to use (step-by-step guide with app screenshots) | `how-to-use/index.html` | https://towfiq-ul.github.io/hishab-nikash/how-to-use/ |
| Privacy policy | `privacy-policy/index.html` | https://towfiq-ul.github.io/hishab-nikash/privacy-policy/ |
| Delete your data (Play Data safety "Delete data URL") | `delete-data/index.html` | https://towfiq-ul.github.io/hishab-nikash/delete-data/ |

Top menu on every page: Features · Try it · Screens · How to use · FAQ · Get the app.

## Design

Same layout as the Investment app's site, in this app's own brand:

- **Colours:** palette 09 "Emerald & Onyx" from the app (`ui/theme/Color.kt`), warmed for print-like calm: ivory `#F8F6F1` background, white cards with hairline borders and soft shadows,
  ink `#14201C`, onyx `#0F1A17` for buttons, dark bands and the footer, emerald `#0B7A52` for accents and links, gold `#B8912F` hairlines.
- **Type:** Fraunces (serif, with italic accents) for headings and Inter for text and numbers, from Google Fonts.
- **Shared styles and script:** `assets/site.css` and `assets/site.js` (menu, current-section highlight, reveal on scroll); each page keeps its own styles in its own `<style>` block.
- **Logo:** `assets/logo.svg` is the app icon (`design/logo/hisab-app-icon.svg` in the app repo). `assets/og-image.png` is the
  1200×630 link preview.

## Quick text demo

`assets/quicktext.js` is a JavaScript port of the app's `domain/CauseParser.kt`: it turns shorthand such as
`bazar-1.2K, eggs-240, milk-180/-` into items with amounts and categories. It runs only in the page. Personal keywords from the
app's parser (an employer name, a specific rent label) are left out. Keep the grammar in step when the parser changes.

## Screenshots

`assets/screenshots/` are WebP copies of the app repo's `screens/*.png` (invented demo data, 540×1200). Never use real data.
`06-invest` and `10-profile-data` are not used: they still show "coming in M3/M5" placeholders. `02-home` still shows
"Lent / I owe: Coming in M5". Retake these on the phone with demo data, then convert:

```bash
python3 -c "from PIL import Image; Image.open('in.png').convert('RGB').save('out.webp', 'WEBP', quality=86, method=6)"
```

## Privacy policy

Written from the app's code and `docs/decisions.md` (names the developer, Towfiqul Islam, as on the Play Console account, which Google Play requires; scopes `drive.appdata`, and `drive.file` only for the monthly .xlsx copy;
no ads or analytics). **Update it before ads (milestone M8) ship**, and keep the Play Data safety form in step.

## Run locally

```bash
python3 -m http.server 8090   # then open http://127.0.0.1:8090/
```

## Deploy

Plain HTML, no build step. Push to `master`, and turn on GitHub Pages (Settings › Pages › Deploy from branch `master`, `/ (root)`).

When the app is live on Google Play: replace the "Coming soon" badges (home hero tag, `#download`, how-to-use) with the Play badge and
link, update the FAQ "When can I download it?", and update the `<lastmod>` dates in `sitemap.xml`.
