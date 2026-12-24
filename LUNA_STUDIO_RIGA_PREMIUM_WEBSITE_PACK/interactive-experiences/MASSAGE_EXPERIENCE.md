# Massage Experience

## Component and assets
MassageExperience. Asset IDs: massage-texture, body-back, mask-back. Resolve via data/asset-map.json and validate actual files.

## Visual and interaction implementation
Deep warm background; relief map on left and text on right; neck/shoulder/back preference buttons highlight back SVG. Classic/trigger are the only confirmed options; user chooses service independently, no algorithm recommending treatment. Gentle ambient static gradient; optional slow fade when selected, not continuous animation. Mobile uses back map and selection list.

## Cross-device, motion and accessibility
Use the responsive blueprint; reserve media dimensions, preserve aspect ratio and use 44px targets. Initialize GSAP in scoped context/useLayoutEffect and revert on unmount or route change; use matchMedia and honor prefers-reduced-motion. No animation-only content. State changes use React state; animation refs only for transient transforms. All localized labels from content dictionaries. Keep CTA and keyboard focus visible, disable motion and use functional static fallback when WebGL or reduced-motion requires it.

## Acceptance
Preference and service selections independent, no false area-specific pricing or pain cure; data transferred to consultation.
