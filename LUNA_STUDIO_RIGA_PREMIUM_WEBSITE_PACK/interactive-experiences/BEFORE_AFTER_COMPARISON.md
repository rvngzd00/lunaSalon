# Before After Comparison

## Component and assets
ComparisonReveal. Asset IDs: shaved, waxed; assets/before-after/. Resolve via data/asset-map.json and validate actual files.

## Visual and interaction implementation
Use two equal 800×560 SVGs on same stage; bottom waxing, top shaving clipped inset(0 calc(100% - var(--p)) 0 0). HTML input type=range min0 max100 value50 spans accessible control; custom divider and pointer capture on stage; p=clamp(0,100,(clientX-rect.left)/rect.width*100). Set touch-action:pan-y on drag surface, none only active handle; release/cancel cleanup. Keyboard arrows ±1, Home/End native. Labels Shaving/Waxing and permanent educational notice. This is NOT a treatment before/after result; enable actual before/after only with owner-approved paired consented images and metadata.

## Cross-device, motion and accessibility
Use the responsive blueprint; reserve media dimensions, preserve aspect ratio and use 44px targets. Initialize GSAP in scoped context/useLayoutEffect and revert on unmount or route change; use matchMedia and honor prefers-reduced-motion. No animation-only content. State changes use React state; animation refs only for transient transforms. All localized labels from content dictionaries. Keep CTA and keyboard focus visible, disable motion and use functional static fallback when WebGL or reduced-motion requires it.

## Acceptance
At 0/50/100 reveal both accurate; drag and touch update continuously; keyboard accessible; images aligned; notice always visible; no result prediction.
