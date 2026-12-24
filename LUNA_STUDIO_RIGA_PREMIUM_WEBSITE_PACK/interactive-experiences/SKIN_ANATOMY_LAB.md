# Skin Anatomy Lab

## Component and assets
AnatomyLab / WebGLFallback. Asset IDs: anatomy, laser-pulse; source S8/S11. Resolve via data/asset-map.json and validate actual files.

## Visual and interaction implementation
Start with supplied 2.5D SVG cross-section (groups epidermis, dermis, subcutis, follicle, sebaceous). Import as sanitized inline SVG; group highlight and isolate via opacity .25→1, selected outline, text equivalent. Layer buttons and reset; use CSS perspective only for presentation, label as 2.5D. If modeling quality sufficient, create real Three.js scene described in technical/THREE_JS_SPECIFICATION.md. Do not pretend SVG is volumetric. Desktop bounded yaw/pitch; mobile drag handles no scroll hijack; no auto-rotate.

## Cross-device, motion and accessibility
Use the responsive blueprint; reserve media dimensions, preserve aspect ratio and use 44px targets. Initialize GSAP in scoped context/useLayoutEffect and revert on unmount or route change; use matchMedia and honor prefers-reduced-motion. No animation-only content. State changes use React state; animation refs only for transient transforms. All localized labels from content dictionaries. Keep CTA and keyboard focus visible, disable motion and use functional static fallback when WebGL or reduced-motion requires it.

## Acceptance
All labels correct, layer selection changes real visual, reset works, no WebGL fallback blank; if 3D enabled actual camera rotation and raycast tested. If 3D absent explicitly report 2.5D only.
