# leds24 – Herobanner & Kategoriekacheln (test data)

Source: Google Sheet `leds24_Herobanner_Kategoriekacheln.xlsx`, tab **"Bilder & Links"** (16 rows, extracted 2026-12-02).

Use this as the source of truth for the A/B test: new hero banner images (desktop + mobile) and category tile images/links for two category pages on leds24.com.

## Column meanings (German → English)

| Column | Meaning |
|---|---|
| Seite | Page (category slug) |
| Seiten-URL | Page URL where the test runs |
| Element | Which element: `Herobanner Desktop`, `Herobanner Mobile`, or `Kachel <name>` (category tile) |
| Bildlink | Image URL to use |
| Ziel-URL | Link target. `– (nicht verlinkt)` = not linked (hero banners have no link) |

## Page 1: flexible-LED-Streifen — https://www.leds24.com/flexible-LED-Streifen

| Element | Bildlink | Ziel-URL |
|---|---|---|
| Herobanner Desktop | https://www.leds24.com/thumbnail/5d/e8/55/1763723164/Header-LED-Streifen-DESK_1920x1920.webp?ts=1763723165 | – (nicht verlinkt) |
| Herobanner Mobile | https://www.leds24.com/thumbnail/7e/f9/5c/1763723167/Header-LED-Streifen-MOB_1920x1920.webp?ts=1763723168 | – (nicht verlinkt) |
| Kachel 12 V | https://www.leds24.com/thumbnail/1b/b9/fb/1763985615/Kachel-Streifen-12V_800x800.webp?ts=1763992725 | https://www.leds24.com/led-streifen-12v |
| Kachel 24 V | https://www.leds24.com/thumbnail/b5/6c/f5/1763985615/Kachel-Streifen-24V_800x800.webp?ts=1763992725 | https://www.leds24.com/led-streifen-24v |
| Kachel COB | https://www.leds24.com/thumbnail/d6/1c/ce/1763985615/Kachel-Streifen-COB_800x800.webp?ts=1763992725 | https://www.leds24.com/cob-led-streifen |
| Kachel RGBW | https://www.leds24.com/thumbnail/38/e8/0e/1763985615/Kachel-Streifen-RGBW_800x800.webp?ts=1788417140 | https://www.leds24.com/RGBW-RGBWW-LED |
| Kachel Wasserfest | https://www.leds24.com/thumbnail/7e/3a/ed/1763985615/Kachel-Streifen-wasserfest_800x800.webp?ts=1763992725 | https://www.leds24.com/LED-Strips-wasserdicht |
| Kachel Lichtschlauch | https://www.leds24.com/thumbnail/15/25/ed/1763985615/Kachel-Streifen-Lichtschlauch_800x800.webp?ts=1763992725 | https://www.leds24.com/led-lichtschlaeuche |

## Page 2: LED-Leisten — https://www.leds24.com/LED-Leisten

| Element | Bildlink | Ziel-URL |
|---|---|---|
| Herobanner Desktop | https://www.leds24.com/thumbnail/c4/d3/fd/1763723237/Header-LED-Leisten-DESK_1920x1920.webp?ts=1769013976 | – (nicht verlinkt) |
| Herobanner Mobile | https://www.leds24.com/media/fc/a3/5d/1763723238/Header-LED-Leisten-MOB.webp?ts=1763723238 | – (nicht verlinkt) |
| Kachel Aufbau | https://www.leds24.com/thumbnail/0a/c2/ac/1763983266/Kachel-Leiste-Aufbau_800x800.webp?ts=1765784654 | https://www.leds24.com/led-leisten/aufbau-led-leisten |
| Kachel Eck | https://www.leds24.com/thumbnail/50/c6/0c/1763983266/Kachel-Leiste-Ecke_800x800.webp?ts=1765784654 | https://www.leds24.com/led-leisten/eck-led-leisten |
| Kachel Einbau | https://www.leds24.com/thumbnail/15/c9/cb/1763983266/Kachel-Leiste-Einbau_800x800.webp?ts=1765784653 | https://www.leds24.com/led-leisten/einbau-led-leisten |
| Kachel Trockenbau | https://www.leds24.com/thumbnail/cf/4b/cb/1763983266/Kachel-Leiste-Trockenbau_800x800.webp?ts=1765784654 | https://www.leds24.com/led-leisten/trockenbau-led-leisten |
| Kachel Fliese | https://www.leds24.com/thumbnail/c2/4f/48/1763983266/Kachel-Leiste-Fliese_800x800.webp?ts=1765784654 | https://www.leds24.com/fliesen-led-leisten |
| Kachel Treppe | https://www.leds24.com/thumbnail/1b/d2/bf/1763983266/Kachel-Leiste-Treppe_800x800.webp?ts=1765784654 | https://www.leds24.com/led-leisten/treppenstufen-led-leisten |

## Ready-to-paste JS data (for the test CONFIG)

Keyed by page path (lowercased) so the test can match `location.pathname.toLowerCase()`. Tile order matches the sheet.

```js
const PAGE_DATA = {
  '/flexible-led-streifen': {
    hero: {
      desktop: 'https://www.leds24.com/thumbnail/5d/e8/55/1763723164/Header-LED-Streifen-DESK_1920x1920.webp?ts=1763723165',
      mobile: 'https://www.leds24.com/thumbnail/7e/f9/5c/1763723167/Header-LED-Streifen-MOB_1920x1920.webp?ts=1763723168',
    },
    tiles: [
      { label: '12 V', img: 'https://www.leds24.com/thumbnail/1b/b9/fb/1763985615/Kachel-Streifen-12V_800x800.webp?ts=1763992725', href: 'https://www.leds24.com/led-streifen-12v' },
      { label: '24 V', img: 'https://www.leds24.com/thumbnail/b5/6c/f5/1763985615/Kachel-Streifen-24V_800x800.webp?ts=1763992725', href: 'https://www.leds24.com/led-streifen-24v' },
      { label: 'COB', img: 'https://www.leds24.com/thumbnail/d6/1c/ce/1763985615/Kachel-Streifen-COB_800x800.webp?ts=1763992725', href: 'https://www.leds24.com/cob-led-streifen' },
      { label: 'RGBW', img: 'https://www.leds24.com/thumbnail/38/e8/0e/1763985615/Kachel-Streifen-RGBW_800x800.webp?ts=1788417140', href: 'https://www.leds24.com/RGBW-RGBWW-LED' },
      { label: 'Wasserfest', img: 'https://www.leds24.com/thumbnail/7e/3a/ed/1763985615/Kachel-Streifen-wasserfest_800x800.webp?ts=1763992725', href: 'https://www.leds24.com/LED-Strips-wasserdicht' },
      { label: 'Lichtschlauch', img: 'https://www.leds24.com/thumbnail/15/25/ed/1763985615/Kachel-Streifen-Lichtschlauch_800x800.webp?ts=1763992725', href: 'https://www.leds24.com/led-lichtschlaeuche' },
    ],
  },
  '/led-leisten': {
    hero: {
      desktop: 'https://www.leds24.com/thumbnail/c4/d3/fd/1763723237/Header-LED-Leisten-DESK_1920x1920.webp?ts=1769013976',
      mobile: 'https://www.leds24.com/media/fc/a3/5d/1763723238/Header-LED-Leisten-MOB.webp?ts=1763723238',
    },
    tiles: [
      { label: 'Aufbau', img: 'https://www.leds24.com/thumbnail/0a/c2/ac/1763983266/Kachel-Leiste-Aufbau_800x800.webp?ts=1765784654', href: 'https://www.leds24.com/led-leisten/aufbau-led-leisten' },
      { label: 'Eck', img: 'https://www.leds24.com/thumbnail/50/c6/0c/1763983266/Kachel-Leiste-Ecke_800x800.webp?ts=1765784654', href: 'https://www.leds24.com/led-leisten/eck-led-leisten' },
      { label: 'Einbau', img: 'https://www.leds24.com/thumbnail/15/c9/cb/1763983266/Kachel-Leiste-Einbau_800x800.webp?ts=1765784653', href: 'https://www.leds24.com/led-leisten/einbau-led-leisten' },
      { label: 'Trockenbau', img: 'https://www.leds24.com/thumbnail/cf/4b/cb/1763983266/Kachel-Leiste-Trockenbau_800x800.webp?ts=1765784654', href: 'https://www.leds24.com/led-leisten/trockenbau-led-leisten' },
      { label: 'Fliese', img: 'https://www.leds24.com/thumbnail/c2/4f/48/1763983266/Kachel-Leiste-Fliese_800x800.webp?ts=1765784654', href: 'https://www.leds24.com/fliesen-led-leisten' },
      { label: 'Treppe', img: 'https://www.leds24.com/thumbnail/1b/d2/bf/1763983266/Kachel-Leiste-Treppe_800x800.webp?ts=1765784654', href: 'https://www.leds24.com/led-leisten/treppenstufen-led-leisten' },
    ],
  },
};
```

## Notes for implementation

- Hero banners are image-only (no link). Swap desktop/mobile by breakpoint (e.g. `<picture>` with a `media` query, or CSS show/hide).
- The LED-Leisten mobile hero is under `/media/` (original file, not a 1920×1920 thumbnail) — that's correct per the sheet.
- Tile labels above are taken from the sheet's "Kachel …" names; check them against the design for the final on-page text.
- Follow the standard test template (IIFE with CONFIG, utils, test object with init/injectCSS/main/observeMutations/destroy), CSS inside `injectCSS()`.
