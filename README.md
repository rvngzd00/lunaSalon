# LUNA Studio Riga

A private sales demo in Latvian, English and Russian. The React app runs locally with Vite. Start at [the Latvian homepage](http://localhost:4174/lv), [English](http://localhost:4174/en) or [Russian](http://localhost:4174/ru). The site never sends a consultation or collects contact details. All routes have noindex and nofollow. Keep this on localhost or behind access controls. Search directives do not provide access control.

## Local setup

Use Node 22.23 or a compatible newer release, npm and the supplied handoff directory at the project root. Keep the original directory name and files intact.

```sh
npm ci
npm run dev
```

For the production preview, run the following in a terminal and leave the preview running. If port 4174 is already serving this build, reuse it.

```sh
npm test
npm run build
npm run preview
```

The build produces `dist/`. The project has no environment variables, backend, database or credentials. Vite preview includes a local SPA handler that returns HTTP 404 with the localized app for unknown page requests. The dev server provides its usual SPA fallback.

## Verification

Run the following from a second terminal against the preview. Playwright can also start the preview for its own tests.

```sh
npx playwright install chromium webkit firefox
npm run e2e
npm run matrix
npm run details
node tests/campaign.js
npm run performance
npm run evidence
```

The matrix measures Chromium layout with reduced motion, loads lazy media for full-page captures and records network and console problems. The interaction suite runs separately with motion, keyboard, touch emulation and degraded conditions. Lighthouse launches a fresh Chrome for Testing for each of three simulated mobile runs. Use [the review index](qa/INDEX.md), [delivery report](DELIVERY.md) and [machine-readable summary](qa/summary.json). Use the indexed screenshots for this revision. The additional [desktop](qa/campaign/desktop-home.png) and [mobile](qa/campaign/mobile-home.png) views capture the campaign with motion enabled.

## Where to make changes

- `scripts/prepare.js` validates the handoff, filters disabled entries, checks source IDs and copies allowed data, media and OFL licenses. It runs before dev, build and unit tests. The original source documents stay outside dist.
- `scripts/art.js` optimizes the concept artwork, writes [the supplemental manifest](artwork/ASSET_MANIFEST.json) and records fallback IDs. Keep the original PNGs under artwork.
- `src/data/model.js` exposes the service adapter and reducer. Draft service and zone IDs live in React memory and reset on reload. Connect a future approved CMS through this adapter. No provider or API is simulated.
- `src/app/App.jsx` handles routes, locale links, metadata and page navigation. The root redirects to LV. Language changes keep the current route and valid selections.
- `src/i18n/index.js` adds UI copy to the supplied dictionaries. `src/styles` applies the handoff tokens and locally hosted variable fonts.
- `src/experiences` contains the interactive components. The photographic body selector and face explorer use synchronized DOM and SVG controls. The educational skin lab and ScrollTrigger load separately.

## Campaign assets

- Keep the original PNGs and [generation prompts](artwork/campaign/prompts.json) in artwork/campaign. Run `node scripts/campaign.js` after replacing any source image. The asset preparation step runs this automatically if the WebPs are missing. Recheck all coordinates in src/experiences/BodyMap.jsx if the pose or crop changes.
- The [Playfair](https://fontsource.org/fonts/playfair/about) and [Onest](https://fontsource.org/fonts/onest/about) licenses are in public/fonts. Playfair uses locally optimized Latin, extended Latin and Cyrillic files. The generated display fonts and stylesheet are included, so Python is optional. To regenerate after changing Playfair, install fonttools and brotli in an isolated Python environment and run `python scripts/type.py`.
- The original handoff stays intact. The visual system in src/styles/site.css overrides its proposal. The site uses the existing draft reducer and contact data. The campaign adds no analytics, storage, scheduling service or third-party fonts.

## Review sequence

Use the campaign thumbnails, arrows or a horizontal swipe. The service caption opens its detail page. Switch an interest and select laser areas. Change language and open the consultation to see the translated draft. Explore the five facial areas under MEDER, drag the waxing divider, then open the treatment guide to isolate a layer and play the laser sequence. The copy button writes to the clipboard only. Phone, Instagram and Waze links open external destinations on deliberate clicks.

See the [launch checks](DELIVERY.md#before-publication) before any public use.
