# P03 — Beyond the Surface
Supersedes P02 portrait concept. Only opening, its immediate handoff, and scoped navigation changed. Main remains untouched.

## Creative and technical direction
Real OLTRE capture occupies the opening viewport, with a readable HTML headline and navigation. Native scroll pulls the scene back, reveals a single physical screen, separates its actual captured pixels into three depth-offset bands, then brings them together. The layers are a visual interpretation of interface composition, not a claim to expose OLTRE's underlying code. The following content remains conventional and accessible. Removed the old tech ticker at the handoff.

The template references are Boomer editorial-cinema-b10a.js (single measured reversible track, fragments), lion-experience.js (time-based pointer easing, lifecycle) and Argilla journey.mjs (native scroll, reduced motion). Implemented CSS 3D perspective and a pure camera track module with RAF/IntersectionObserver. No new npm dependencies for this first geometry pass; a WebGL/Three.js extension is reasonable when actual lighting, occlusion, or geometry requires it.

## Asset provenance
public/projects/oltre-opening.webp: byte-identical to website-templates/templates/_drafts/boomer-automation/media/about-oltre-opening-b20r2.webp (Git blob 137629a6dcc24ed8645d0609652c4daaa36989f1). Existing actual OLTRE template capture, as documented in about-media.json. No new AI imagery. Previous face crop removed from current tree (historical commit remains).

## Gates
Run npm test and verify direct Cloudflare preview, desktop and mobile scroll, reduced motion, keyboard navigation, no overflow, and layer composition. No visual or browser certification until rendered review.
