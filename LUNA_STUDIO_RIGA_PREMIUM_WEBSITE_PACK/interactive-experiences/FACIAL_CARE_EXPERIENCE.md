# Facial Care Experience

## Component and assets
FacialCare. Asset IDs: face, serum, detail crops. Resolve via data/asset-map.json and validate actual files.

## Visual and interaction implementation
Asymmetric editorial layout, five care topics from confirmed MEDER announcement. Select changes heading/description, associated detail crop and CTA service ID. Use restrained opacity fade .28 and serum detail mask; no false MEDER product image, no personal treatment recommendation. At mobile stage and accordion fit content.

## Cross-device, motion and accessibility
Use the responsive blueprint; reserve media dimensions, preserve aspect ratio and use 44px targets. Initialize GSAP in scoped context/useLayoutEffect and revert on unmount or route change; use matchMedia and honor prefers-reduced-motion. No animation-only content. State changes use React state; animation refs only for transient transforms. All localized labels from content dictionaries. Keep CTA and keyboard focus visible, disable motion and use functional static fallback when WebGL or reduced-motion requires it.

## Acceptance
Each topic has unique copy and a matching visible state; booking receives exact id; no medical claims.
