# Service Discovery

## Component and assets
ServiceDiscovery. Asset IDs: hero-desktop, face, serum, massage-texture, anatomy. Resolve via data/asset-map.json and validate actual files.

## Visual and interaction implementation
Four tabs/interest choices: hair removal → laser/waxing; hydration → MEDER/hydration; gentle care → sensitive; relaxation → classic/trigger. Controlled active ID, stage transitions .35 opacity, unique imagery, matching localized copy and service CTA. Tab semantics and arrow keyboard navigation or simple buttons with aria-pressed. No quizzes, biometric inputs or recommendation claims.

## Cross-device, motion and accessibility
Use the responsive blueprint; reserve media dimensions, preserve aspect ratio and use 44px targets. Initialize GSAP in scoped context/useLayoutEffect and revert on unmount or route change; use matchMedia and honor prefers-reduced-motion. No animation-only content. State changes use React state; animation refs only for transient transforms. All localized labels from content dictionaries. Keep CTA and keyboard focus visible, disable motion and use functional static fallback when WebGL or reduced-motion requires it.

## Acceptance
Every choice changes content AND action target; locale switch preserves selection; touch and keyboard work; no disabled services appear.
