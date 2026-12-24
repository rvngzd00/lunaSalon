# Treatment Journey

## Component and assets
JourneyStepper. Asset IDs: journey-discover/consult/prepare/treatment/aftercare; data/treatment-steps.json. Resolve via data/asset-map.json and validate actual files.

## Visual and interaction implementation
Use 5 separate ordered sections, desktop sticky 420px visual panel within container; ScrollTrigger on each step start top 65%, onEnter/onEnterBack set active step; GSAP crossfade and y 10→0 .35s. Native scrolling, no pin duration beyond content, no blank filler. Mobile use compact stepper with buttons, visual changes and text remains visible. Supplied glyphs are symbolic, replace with approved distinct photos when available.

## Cross-device, motion and accessibility
Use the responsive blueprint; reserve media dimensions, preserve aspect ratio and use 44px targets. Initialize GSAP in scoped context/useLayoutEffect and revert on unmount or route change; use matchMedia and honor prefers-reduced-motion. No animation-only content. State changes use React state; animation refs only for transient transforms. All localized labels from content dictionaries. Keep CTA and keyboard focus visible, disable motion and use functional static fallback when WebGL or reduced-motion requires it.

## Acceptance
All steps reachable by scrolling both directions and keyboard; each changes icon and copy; no overflow or scroll trap.
