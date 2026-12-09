# P04 — Real-time cinema
Same opening concept and actual OLTRE capture. Replaces CSS perspective with a local Three.js WebGL scene on supported devices. Camera dolly and changing FOV, physical screen frame and backing, directional/hemisphere/point lighting, perspective floor, texture-mapped plates, real depth/occlusion. The existing screenshot bands are intentionally retained for this geometry pass; semantic layers are P05. No sound, AI imagery or decorative particles.

## Architecture
The approved P03 scroll track remains the single source of truth for native-scroll reversal. React owns accessibility, content, scroll input and fallback. The renderer is loaded via browser-native dynamic import after hydration, not during static export; no npm/lockfile changes. CSS stays visible until a successful GPU frame. Reduced motion uses the existing still, and WebGL initialization failure/context loss falls back to CSS. Capped DPR; no rendering offscreen or in a hidden tab; resources disposed when leaving. Mobile camera begins with viewport-cover crop then widens.

## Vendored engine provenance
Copied byte-identically from StefanSaladino/website-templates/templates/_drafts/rot67/vendor (three.module.js 477ca4dafa7af919a2b9818e01b5ae25198d4aa4, three.core.js 7dcd0fbcbc04b8d9a20ecb96c1ce344cb55150d5, LICENSE cf781430404b0ae0ba7d8dea3457a3515dd7c9b9). MIT license retained; ~2 MB uncompressed, cached browser modules; no remote CDN. No new version assumption.

## Verification
Static-export checks cover local files, engine declarations and fallback. Visual and performance acceptance requires desktop/mobile browser review, context loss, reduced motion, forward/back scroll, and successful Cloudflare build. P05 remains separate.
