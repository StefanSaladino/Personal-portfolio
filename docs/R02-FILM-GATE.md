# R02 — Film gate to software

The dark film gallery now leads directly into a short, reversible film-gate transition. Two perforated matte plates slide apart as the reader scrolls, revealing the paper-toned software chapter. The existing heading is the reveal itself rather than an additional interstitial. The stage uses native scrolling; no input hijack, duplicated heading, new images or changes to the original film engine.

Mobile, short landscape screens, reduced motion and no-JS use the complete static heading and project list. Desktop animation is scoped to the handoff and uses requestAnimationFrame only when visible. The About section and supplied portrait options are reserved for a later pass.

Verification: source and export regression checks added; test execution and deployed browser review are separate gates.

## R02.1 — mobile parity
The original compact fallback intentionally disabled the gate on phones. Compact layouts now animate the same two plates while the chapter enters the viewport, without sticky positioning or additional scrolling distance. Reduced-motion remains static. The plates cover the whole stage at the beginning. Live deployment and device testing still require verification.
