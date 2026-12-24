# Laser Procedure Visualization

## Component and assets
LaserStory. Asset IDs: anatomy, laser-pulse; source S7. Resolve via data/asset-map.json and validate actual files.

## Visual and interaction implementation
Four steps: follicle, light absorption, follicle targeting, consult. Stage static base and overlay pulse. GSAP paused timeline 0.6s fade beam, 0.45s soft target highlight, 0.6s fade; no change in hair appearance, no parameters or guarantees. Step buttons set state; optional scrub via ScrollTrigger at desktop only; Play/Pause/Replay accessible. Reduced-motion static diagram.

## Cross-device, motion and accessibility
Use the responsive blueprint; reserve media dimensions, preserve aspect ratio and use 44px targets. Initialize GSAP in scoped context/useLayoutEffect and revert on unmount or route change; use matchMedia and honor prefers-reduced-motion. No animation-only content. State changes use React state; animation refs only for transient transforms. All localized labels from content dictionaries. Keep CTA and keyboard focus visible, disable motion and use functional static fallback when WebGL or reduced-motion requires it.

## Acceptance
Every step swaps explanatory content and relevant overlay; pause halts timeline, replay resets, no auto motion in reduced mode, no claim of actual device.
