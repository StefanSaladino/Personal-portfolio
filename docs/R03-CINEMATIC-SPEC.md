# R03 — Cinematic software exhibition: approved creative direction

Approved in conversation after rollback of the CRM and Derby prototypes. Do not restore the discarded widgets. This is a design and engineering contract, not evidence of completed scene implementation.

## Creative contract

A continuous cinematic exhibition, not a collection of app cards. Primary action unfolds on native scroll without clicking a start button. One viewport per active scene, with scroll distance tuned by real device review. Strong visual environments, controlled directional light, sharp DOM text, and actual product imagery. Optional interactions come after the main reveal; no arbitrary statistics, arrows, generated images, green focus rectangles, or generic settings-panel UI. Preserve the opening filmstrip, template-library link, four case-study routes, navigation, contact privacy, and original assets. Only redesign may be changed.

## Scene choreography (normalized progress, preliminary timing)

| Scene | Shots |
|---|---|
| CRM | 0–15% complete sanitized workspace emerges from darkness; 15–30% oblique camera approach; 30–55% actual interface regions separate along depth; 55–75% camera travels through authorization, intelligence and data layers with short accurate annotations; 75–90% reassemble exactly; 90–100% screen fills view, edge light becomes stadium lighting. |
| Home Run Derby | 0–15% stadium appears; 15–30% approach home plate; 30–45% track pitch; 45–55% brief cinematic slowdown at contact; 55–75% follow hit into stadium; 75–90% ball moves toward camera and fills the viewport; 90–100% ball becomes mask revealing actual product interface. Do not substitute a timing minigame or fake stadium SVG. |
| Collaborative PWA | 0–15% two illuminated device edges; 15–35% rotate to show genuine app screens; 35–50% supported action on device A; 50–65% restrained synchronization pulse; 65–80% same state appears on device B; 80–90% shared composition; 90–100% one phone becomes the bridge to Top Set. Privacy/ownership demonstrated only through accurate, sanitized states. |
| Top Set | 0–15% carry over phone into gym atmosphere; 15–30% real active workout UI; 30–45% physical repetition; 45–60% record completed set; 60–75% workout history and exercise progress; 75–90% legitimate competition/scoring result after qualifying session; 90–100% dissolve into warm personal chapter. |
| About and closing (later) | Slow pace, actual user-supplied sunset photograph, concise personal story. Film strip returns as a visual bookend; contact and résumé links integrated without arrows. |

CRM: graphite/silver with restrained amber light. Real UI planes, not invented dashboard or fake API layers. If an authorization/database relationship has no actual visual UI, use explicitly conceptual minimal light/geometry and accurate DOM annotations; never pretend there is a database screenshot.

Derby: night-stadium cinematic atmosphere, warm floodlights and deep navy/green. Real game footage/assets define the gameplay look; a separately modeled baseball may provide the cinematic match cut without representing itself as actual in-game rendering. No mandatory input or gameplay failure state.

Collaborative: two real device displays, warm/cool light framing. Mobile staging uses diagonally staggered depth and camera shifts, not unrelated screenshots stacked vertically. Prefer a simple supported shared action, e.g. create a date idea or deliver a note. Do not fabricate product features.

Top Set: carbon black, steel, orange accent. The physical exercise and actual app UI are distinct but connected. Use real footage or appropriately licensed photography; capture completed workout history, progress and competition states. No fake XP counter or claim that one completed set alone awards XP.

## Renderer and quality gate

Keep existing opening WebGL2 renderer untouched. Shared independent software-scene lifecycle: normalized native scroll; deterministic keyframes and camera pose interpolation; responsive independently authored poses; on-demand rendering, capped DPR, resize/context-loss/reduced-motion handling, resource disposal, next-scene preloading. Avoid installing a heavy runtime until a renderer comparison and build verification. DOM fallback contains full project content and direct case-study links, without hiding content before successful scene readiness. One active GPU scene at a time when feasible. Test 320px through widescreen, real iOS Safari and desktop, reverse scroll, deep links, background/foreground, reduced motion, GPU loss and failed asset loads. No new scene is accepted on source alone.

## Checkpoints

- R03.00 rollback: complete (cff6e16).
- R03.01 creative direction: approved.
- R03.02 asset audit and capture plan: see R03-ASSET-REGISTER.md; existing assets inspected, new captures pending.
- R03.03 shared rendering infrastructure; no fake project scene required.
- R03.04 CRM environment and camera composition.
- R03.05 CRM layer separation and reconstruction.
- R03.06 CRM-to-Derby match cut.
- R03.07 Derby stadium and ball flight.
- R03.08 Derby interface reveal.
- R03.09 Collaborative device staging.
- R03.10 Realtime synchronization.
- R03.11 Top Set physical environment.
- R03.12 Workout-to-progress.
- R03.13 Continuous transitions and mobile composition.
- R03.14 regression and software acceptance.

For each scene: approve the rendered composition first, then animate it, then refine the transition. Commit/publish a branch preview per checkpoint, report build/deployment status separately from visual approval. Do not mark an unobserved render as approved.
