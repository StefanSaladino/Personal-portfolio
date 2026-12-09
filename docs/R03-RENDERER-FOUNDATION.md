# R03.03 — Shared cinematic foundation

Existing opening film, handoff, homepage and case-study files are deliberately unchanged. No visual placeholder, generated imagery or new runtime dependency. Mount this foundation when the first real composition is approved for integration.

- motion.mjs: native sticky-track progress, independently authored compact/wide camera keyframes, deterministic reversible interpolation, viewport-overlap ownership, bounded DPR and pixel budget.
- lifecycle.mjs: mount once for the software exhibition with scenes in document order; cleanup on unmount. Adapters own their renderer, canvas, textures and disposal. Keep DOM fallback until a successful synchronous render sets data-cinema-ready. Do not hide text or links. Invalidate on asset changes; no unconditional RAF. Preloads are abortable and CPU/network-only. Factories must honor abort signals and dispose partial resources on rejection.
- Each scene supplies a track/stage, camera tracks and optional sticky inset. Use CSS dimensions for camera aspect, bounded buffer dimensions for rendering. No programmatic scroll or input interception.
- Reduced motion, background tabs, offscreen ownership changes, failures, WebGL loss/restoration and stale asynchronous results preserve fallback. Exclusive active software adapters; coordination with the independent opening renderer needs real device verification.
- No Three.js installation yet; choose the backend and integrate in R03.04. Tests use mock browser events, not an actual GPU.

## R03.02 approved workaround addendum

CRM: procedural graphite/metal/smoked-glass monolith, amber studio lighting, actual 3D layer separation and travel; explicitly conceptual architecture rather than fabricated CRM UI. Preserve future ability to add genuine sanitized textures. Derby: procedural macro baseball and bat, restrained atmospheric floodlights, contact/flight and ball-surface match cut to the verified practice screenshot; cinematic sequence must not be represented as actual gameplay. No fake stadium screenshot or timing minigame. PWA and Top Set retain original concepts and privacy/asset gates.

R03.04 composition/materials/lighting and camera framing; R03.05 separation; R03.06 lighting match cut; R03.07 Derby macro/contact/flight; R03.08 genuine interface reveal. Remaining numbering unchanged.

Run npm run test:cinema for isolated math and mocked lifecycle tests. npm test also includes existing static-export regression tests. Neither a source commit nor mock tests verify a real WebGL scene or Netlify preview.
