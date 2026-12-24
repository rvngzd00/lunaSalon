# Interaction acceptance tests

- **HeroScene:** Verify text legible, portrait unwarped, no overlap at 320 or 2560; pointer shifts arc independently and reset works. Reduced motion renders same final composition.
- **BodyMap / ZoneList:** Click both views, list and SVG select same state; remove selection, exclusive zones, mobile tap, booking draft receives same IDs. Test bounding boxes at 320/768/1440.
- **FaceExplorer / DetailPane:** Each 5 hotspots changes actual crop and localized topic, keyboard/tab/Escape work, no image pixelation from forced zoom, and reset restores original framing.
- **ComparisonReveal:** At 0/50/100 reveal both accurate; drag and touch update continuously; keyboard accessible; images aligned; notice always visible; no result prediction.
- **AnatomyLab / WebGLFallback:** All labels correct, layer selection changes real visual, reset works, no WebGL fallback blank; if 3D enabled actual camera rotation and raycast tested. If 3D absent explicitly report 2.5D only.
- **LaserStory:** Every step swaps explanatory content and relevant overlay; pause halts timeline, replay resets, no auto motion in reduced mode, no claim of actual device.
- **JourneyStepper:** All steps reachable by scrolling both directions and keyboard; each changes icon and copy; no overflow or scroll trap.
- **FacialCare:** Each topic has unique copy and a matching visible state; booking receives exact id; no medical claims.
- **MassageExperience:** Preference and service selections independent, no false area-specific pricing or pain cure; data transferred to consultation.
- **ConditionalBrowLash:** Current demo must show no brows/lashes services. If enabled after evidence, require real licensed files, drag/tap/keyboard tests and no fabricated results.
- **ServiceDiscovery:** Every choice changes content AND action target; locale switch preserves selection; touch and keyboard work; no disabled services appear.
