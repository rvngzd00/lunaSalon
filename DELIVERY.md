# LUNA Studio Riga private demo

**Ready for private review. Public release requires owner approval.** The preview stays on localhost. No messages, bookings or uploads were sent. The demo uses an in-memory consultation draft, no analytics and explicit outbound links. No current prices, opening times, durations, staff, reviews, results or unverified services are advertised.

[Run instructions](README.md) · [Screenshot index](qa/INDEX.md) · [QA summary](qa/summary.json) · [Production build](qa/build.log)

## Implementation checklist

All rows below were exercised in a browser. Paths in the implementation column are relative to src. The automated checks are in [site.spec.js](tests/e2e/site.spec.js), [matrix.js](tests/matrix.js) and [details.js](tests/details.js). The review index includes the additional screenshots for each state.

| Feature | Implementation | Acceptance checked | Selected evidence |
|---|---|---|---|
| Navigation | app/App.jsx | LV redirect, localization, anchored links, focus restoration, skip link and HTTP 404 for unknown or disabled services | [Menu](qa/screenshots/states/menu.png) · [404](qa/screenshots/full/ru-missing-390.webp) |
| Portrait | experiences/Home.jsx | Layered portrait and window light, manual service reel, touch gestures, reduced motion and responsive sources | [Desktop](qa/screenshots/matrix/lv-home-1440.webp) · [Mobile](qa/screenshots/matrix/lv-home-390.webp) |
| Discovery | experiences/Home.jsx | Four interest buttons change photography and service links, retain state across locale switch | [Hydration](qa/screenshots/states/discovery-hydration.png) · [Relaxation](qa/screenshots/states/discovery-classic-massage.png) |
| Laser areas | experiences/BodyMap.jsx, data/model.js | SVG and list agree, front and back selections persist, calf and full leg choices exclude each other, one camera transforms the photograph and masks together | [Front](qa/screenshots/states/map-front.png) · [Back](qa/screenshots/states/map-back.png) |
| Facial areas | experiences/Face.jsx | Five hotspots, localized detail, correct linked service, Escape and reset focus, missing image fallback | [Eye](qa/screenshots/states/face-eye.png) · [Mobile](qa/screenshots/states/mobile-face.png) |
| MEDER | experiences/Face.jsx, routes/Services.jsx | Five topics switch the close-up and draft ID, individual pages return to the explorer | [Care](qa/screenshots/states/care-cheek.png) · [Topic](qa/screenshots/full/lv-services-hydration-390.webp) |
| Waxing | experiences/Comparison.jsx | Aligned diagrams, drag with capture, touch and range keys, permanent labels and educational notice | [0](qa/screenshots/states/compare-0.png) · [50](qa/screenshots/states/compare-50.png) · [100](qa/screenshots/states/compare-100.png) |
| Skin lab | experiences/Lab.jsx, routes/Services.jsx | Five named inline SVG groups, isolate, reset, no-WebGL operation and text plus static art after chunk failure | [Dermis](qa/screenshots/states/lab-dermis.png) · [Gland](qa/screenshots/states/mobile-lab.png) |
| Laser sequence | experiences/Lab.jsx | Follicle control, four stages, aligned light overlay, pause, replay, stop at end and reduced-motion stepping | [Beam](qa/screenshots/states/laser-1.png) · [Target](qa/screenshots/states/laser-2.png) |
| Massage | experiences/BodyMap.jsx | Back preference areas retained independently of the classic or trigger option | [Desktop](qa/screenshots/states/massage.png) · [Mobile](qa/screenshots/states/mobile-massage.png) |
| Visit journey | experiences/Journey.jsx | Desktop scroll both ways and keyboard, mobile buttons and five distinct photographs | [Consultation](qa/screenshots/states/journey-consult.png) · [Aftercare](qa/screenshots/states/journey-aftercare.png) |
| Consultation | routes/Booking.jsx, data/model.js | Localized service and zones, clear incompatible choices, copy without sending, manual selection fallback and reset on reload | [Draft](qa/screenshots/states/draft.png) · [Mobile](qa/screenshots/states/mobile-draft.png) |
| Service index, prices, studio, contact, privacy and FAQ | routes/Info.jsx, routes/Services.jsx, components/Common.jsx | All layouts load, price links carry an ID, phone and Instagram match the handoff, links remain user initiated | [Prices](qa/screenshots/full/lv-prices-1440.webp) · [Contact](qa/screenshots/full/en-contact-390.webp) |

## Campaign and visual system

The provisional crescent wordmark pairs a tracked serif with a compact studio descriptor. [Playfair](https://fontsource.org/fonts/playfair/about) uses a fixed optical size and variable weights from 300 to 500. [Onest](https://fontsource.org/fonts/onest/about) carries navigation, body copy and controls. Both ship locally under the SIL Open Font License. Espresso (#291911), ivory (#FAF6EF), champagne (#F4D0AB) and copper (#8A5032) connect the low-light campaign to the brighter consultation and treatment pages.

### Campaign captures

| Subject | Desktop | Mobile |
|---|---|---|
| MEDER | [1440](qa/campaign/desktop-home.png) | [390](qa/campaign/mobile-home.png) |
| Laser hair removal | [1440](qa/campaign/desktop-precision.png) | [390](qa/campaign/mobile-precision.png) |
| Waxing | [1440](qa/campaign/desktop-wax.png) | [390](qa/campaign/mobile-wax.png) |
| Massage | [1440](qa/campaign/desktop-release.png) | [390](qa/campaign/mobile-release.png) |

The hero uses a photograph with an independent masked background and light layer, a finite entrance and a user-controlled crossfade. The body selector uses two clothed views, hand-fitted SVG masks, a soft highlight, 1.25× selection focus and optional 1.85× close-up. The handoff includes no reviewed 3D model or video. Both experiences use photographic 2.5D. The comparison and skin lab retain the educational diagrams, which illustrate processes without claiming outcomes.

### Artwork

[Source files](artwork/campaign) · [Final prompts](artwork/campaign/prompts.json) · [WebP sizes and public URLs](artwork/campaign/media.json) · [Earlier macro assets](artwork/ASSET_MANIFEST.json)

- The workspace already contained the ritual.png portrait, handoff face, facial close-ups, linen and serum.
- Built-in ImageGen produced precision.png, wax.png and release.png for the other three campaign scenes. Each of the four images has desktop, square and thumbnail versions.
- ImageGen also produced figure.png for the matching front and rear body views, still.png for the orchid contact composition, consult.png for the notebook and texture.png for aftercare. The site describes the imagery as illustrative. The images establish no facts about clients, staff, rooms, equipment, products or results.
- The original handoff remains checksum-verified. Its body sketches, original hero and journey symbols are excluded from the application.

### Implementation files

- src/app/App.jsx, src/components/Common.jsx, src/main.jsx, src/i18n/index.js, index.html and public/moon.svg cover menus, wordmark, language support, links, fonts and resource priorities.
- src/experiences/Home.jsx, BodyMap.jsx, Journey.jsx, Face.jsx, Lab.jsx and src/hooks/useEditorialMotion.js cover the campaign and interactions. The comparison retains its drag logic with refreshed styles.
- src/routes/Services.jsx, Info.jsx and Booking.jsx cover the service index, detail pages, studio, contacts, pricing and consultation.
- src/styles/site.css, experiences.css and type.css contain design tokens, layouts, interaction states and motion rules.
- package.json, package-lock.json, scripts/prepare.js, campaign.js and type.py cover dependencies and asset preparation. tests/e2e/site.spec.js, tests/matrix.js and tests/campaign.js cover browser verification.

## Verification

- [Unit tests](qa/unit.tap) passed all four cases. The [production build](qa/build.log) passed. There is no configured lint script. The project directory has no Git metadata.
- [Browser tests](qa/e2e.json) recorded 39 passes, zero failures and six skips. Chromium, WebKit and Firefox ran shared tests. The CDP touch drag, accessibility scan and width sweep ran once each in Chromium. Tests checked the phone URL and intercepted Instagram and Waze navigation to verify browser destinations without contacting the third-party sites.
- [Layout matrix](qa/results.json) recorded 798 successful checks across 19 routes including the missing page, three languages and 14 viewport sizes. There were no unexpected failed requests, console errors, measured text overflows or horizontal page overflows. Widths include 320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920 and 2560, plus 640×450 and 844×390. The matrix uses reduced motion. The final change to page entrance opacity and anchored scroll behavior was tested separately in the browser suite.
- [Campaign checks](qa/campaign.log) covered all four scenes, every available marker on both views and 30 localized drafts at each of two sizes. The [review index](qa/INDEX.md) lists 114 full pages, 330 sections, 294 viewport captures and 47 interaction states. Earlier unindexed screenshots and baseline logs predate the redesign.
- [Axe](qa/axe.json) reported zero violations on 12 representative Latvian routes after the page transition contrast fix. Tests used browser emulation. No physical phone, live screen reader or real-user performance study was used.
- [Lighthouse](qa/lighthouse.json) simulated a mobile visit to the Latvian homepage. Three-run medians were 96 performance, 100 accessibility, 2.78 s LCP, 0.007 CLS, 0 ms TBT and 860,232 transferred bytes. Initial load defers the three secondary campaign images until interaction.

## Before publication

1. Obtain owner confirmation of the service list, current fees and durations, hours, address, contact channels and scheduling provider. The package uses dated mirrored posts. October 2026 promotional prices are expired and excluded. Brows and lashes remain disabled.
2. Approve the provisional wordmark, concept artwork, translations and educational copy. Arrange native LV and RU review. Secure rights and consent for any actual photographs, credentials, packaging, staff stories or outcome pairs. No real studio interior, staff or equipment imagery was supplied.
3. Review any future medical model with an appropriate specialist before enabling a 3D experience. Keep the existing SVG available as an accessible fallback.
4. Confirm the legal operator, privacy notice, hosting and booking policy. Test any approved provider separately. Repeat browser, assistive technology and performance checks on the target environment. Retain private access and indexing restrictions until launch is explicitly authorized.
