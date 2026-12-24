# Brows And Lashes Experience

## Component and assets
ConditionalBrowLash. Asset IDs: none cleared; see asset-production/MISSING_ASSETS.md. Resolve via data/asset-map.json and validate actual files.

## Visual and interaction implementation
Disabled by default (not verified). If owner verifies service, acquire same-angle macro pairs with consent, use ComparisonReveal and LensDetail. Lens maps pointer to normalized image x/y and a separate high-res crop; CSS clip circle 72–110px radius, touch button toggles lens, keyboard arrows move 5%, Escape closes. Add symmetry guide only illustrative, no face score. Do not include disabled routes or navigation.

## Cross-device, motion and accessibility
Use the responsive blueprint; reserve media dimensions, preserve aspect ratio and use 44px targets. Initialize GSAP in scoped context/useLayoutEffect and revert on unmount or route change; use matchMedia and honor prefers-reduced-motion. No animation-only content. State changes use React state; animation refs only for transient transforms. All localized labels from content dictionaries. Keep CTA and keyboard focus visible, disable motion and use functional static fallback when WebGL or reduced-motion requires it.

## Acceptance
Current demo must show no brows/lashes services. If enabled after evidence, require real licensed files, drag/tap/keyboard tests and no fabricated results.
