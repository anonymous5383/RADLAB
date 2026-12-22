# RADLAB — Radiography Study Atlas

An installable phone app for radiography students. It runs in the browser and works offline after the first visit.

**Open the app:** https://anonymous5383.github.io/RADLAB/

## Install it on a phone

**Android (Chrome, Edge, Samsung Internet)**
1. Open the app link in Chrome. Do not use an in-app browser.
2. Tap **Install app** on the home screen.
3. If no install box appears: tap the three-dot menu (⋮) at the top right, tap **Install app** or **Add to Home screen**, then confirm.
4. RADLAB appears on the home screen and opens without the browser bars.

If the menu has no **Install app** or **Add to Home screen** item, the link was opened inside another app. Tap the menu and choose **Open in Chrome**, or copy the link into Chrome, then try again.

**iPhone or iPad (Safari)**
1. Open the app link in Safari.
2. Tap the **Share** button (square with an arrow).
3. Choose **Add to Home Screen**, then tap **Add**.

After the first load, the app keeps its files in the browser cache and works without a network connection.

## What is inside

- Animated X-ray tube diagram and the four production steps
- Beam physics with an interactive kVp / mAs spectrum
- Image quality cards and an EI / DI calculator
- Six positioning guides with region filters
- Radiation safety, dose limits and shielding notes
- Technique adjuster (15% rule, direct square law, grid factors)
- Ten-question quiz with instant feedback
- Searchable glossary with 33 terms

## How it deploys

Every push to `main` runs `.github/workflows/pages.yml`. The workflow:

1. Generates the app icons with `tools/make_icons.py`.
2. Builds the static site into `_site/` with `tools/build_site.py` (which fills the Jekyll-style includes).
3. Uploads `_site/` and deploys it to GitHub Pages.

## Project files

| Path | Purpose |
| --- | --- |
| `index.html` | Page template. The build fills in the section includes. |
| `_includes/` | One HTML file per section (hero, tube, physics, image quality, positioning, safety, maths, quiz, glossary). |
| `css/base.css` | Base styles, header, hero, section layout and tube section. |
| `css/sections.css` | Physics, image quality, positioning atlas and radiation safety. |
| `css/app.css` | Calculator, quiz, glossary, footer, responsive rules and phone app styles. |
| `js/core.js` | Mobile menu, spectrum lab, DI calculator, atlas filters and technique maths. |
| `js/quiz.js` | Quiz questions, scoring and explanations. |
| `js/glossary.js` | Glossary data, search and letter filters. |
| `js/app.js` | Install button and service worker registration. |
| `manifest.webmanifest` | App name, colours, icons and shortcuts. |
| `sw.js` | Service worker for offline use. |
| `tools/build_site.py` | Builds the local copy in `_site/`. |
| `tools/make_icons.py` | Generates the app icons (192, 512, maskable, Apple touch) during each deploy. |
| `.github/workflows/pages.yml` | Builds and deploys to GitHub Pages. |

All paths are relative, so the app works from the GitHub Pages project site at `/RADLAB/`.

## Run locally

```bash
python3 tools/make_icons.py
python3 tools/build_site.py
python3 -m http.server 3000 --directory _site
```

Then open http://localhost:3000/.

## Disclaimer

RADLAB is a study aid. It is not a clinical protocol. Always follow your program, your department protocol and your clinical instructor. Dose limits are simplified from ICRP recommendations; local rules may differ.
