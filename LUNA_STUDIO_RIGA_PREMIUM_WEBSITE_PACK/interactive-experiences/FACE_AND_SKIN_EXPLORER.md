# Face And Skin Explorer

## Component and assets
FaceExplorer / DetailPane. Asset IDs: face, detail-forehead/cheek/nose/chin/eye; data/face-hotspots.json. Resolve via data/asset-map.json and validate actual files.

## Visual and interaction implementation
Render image with intrinsic 530×600 aspect and absolute hotspot buttons anchored by normalized coordinates; no object-fit cover. Click updates active ID, associated educational care link and dedicated crop image; GSAP transform origin x/y, scale 1→1.10 max, duration .42, detail panel fades in .25s. Reset restores view, focus to selected hotspot, Escape supported. Native crops are not high-res independent macros: avoid enlarging beyond native resolution, use inset detail at native size, replace with matching macro when acquired. Mobile uses detail below image; visible textual alternative. No personal skin analysis.

## Cross-device, motion and accessibility
Use the responsive blueprint; reserve media dimensions, preserve aspect ratio and use 44px targets. Initialize GSAP in scoped context/useLayoutEffect and revert on unmount or route change; use matchMedia and honor prefers-reduced-motion. No animation-only content. State changes use React state; animation refs only for transient transforms. All localized labels from content dictionaries. Keep CTA and keyboard focus visible, disable motion and use functional static fallback when WebGL or reduced-motion requires it.

## Acceptance
Each 5 hotspots changes actual crop and localized topic, keyboard/tab/Escape work, no image pixelation from forced zoom, and reset restores original framing.
