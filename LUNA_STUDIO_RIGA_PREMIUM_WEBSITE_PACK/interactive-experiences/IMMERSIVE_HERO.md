# Immersive Hero

## Component and assets
HeroScene. Asset IDs: hero-desktop, hero-mobile, hero-bg, pearl-arc. Resolve via data/asset-map.json and validate actual files.

## Visual and interaction implementation
Premium first impression and immediate discovery. Use 3 layers: full portrait, restrained arc, text; background as independent fallback. Portrait is NOT a cutout; no fake depth on face. Desktop pointer normalized [-1,1], GSAP quickTo arc x±18 y±12, portrait x±5 y±4 with 1.025 scale only where crop safe; text fixed. On leave return in .6s. Intro opacity and y 18→0, stagger .08, .7s; no loading screen. Mobile disables pointer and uses art-directed crop. Add four service tabs below, not over face.

## Cross-device, motion and accessibility
Use the responsive blueprint; reserve media dimensions, preserve aspect ratio and use 44px targets. Initialize GSAP in scoped context/useLayoutEffect and revert on unmount or route change; use matchMedia and honor prefers-reduced-motion. No animation-only content. State changes use React state; animation refs only for transient transforms. All localized labels from content dictionaries. Keep CTA and keyboard focus visible, disable motion and use functional static fallback when WebGL or reduced-motion requires it.

## Acceptance
Verify text legible, portrait unwarped, no overlap at 320 or 2560; pointer shifts arc independently and reset works. Reduced motion renders same final composition.
