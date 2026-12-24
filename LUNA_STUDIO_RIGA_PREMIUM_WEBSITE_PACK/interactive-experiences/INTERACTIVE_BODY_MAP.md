# Interactive Body Map

## Component and assets
BodyMap / ZoneList. Asset IDs: body-front, body-back, mask-front, mask-back; data/body-zones.json. Resolve via data/asset-map.json and validate actual files.

## Visual and interaction implementation
Use one inline SVG viewBox 0 0 400 660 with background image same bounds, clip to silhouettePath and render each path from data. Keep selected Set across front/back; explicit buttons and accessible list for overlapping full/lower legs. If full-legs selected remove lower-legs and vice versa. Select toggles highlight fill opacity .35→.7, shows service label and price inquiry; zoom via SVG group transform translate around hotspot with clamp 1–1.28, .45s, reset control. Do not zoom out of hit bounds; on mobile zoom optional and controls below; label current view and selection via live region. Massage zones are preference areas only.

## Cross-device, motion and accessibility
Use the responsive blueprint; reserve media dimensions, preserve aspect ratio and use 44px targets. Initialize GSAP in scoped context/useLayoutEffect and revert on unmount or route change; use matchMedia and honor prefers-reduced-motion. No animation-only content. State changes use React state; animation refs only for transient transforms. All localized labels from content dictionaries. Keep CTA and keyboard focus visible, disable motion and use functional static fallback when WebGL or reduced-motion requires it.

## Acceptance
Click both views, list and SVG select same state; remove selection, exclusive zones, mobile tap, booking draft receives same IDs. Test bounding boxes at 320/768/1440.
