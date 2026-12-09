# R03.02 — Asset register and capture plan

Audit baseline: portfolio redesign cff6e16cc2b729a377fb5f366a7134065869a56e. Read-only inspection of source repositories and existing portfolio files. No private accounts, production data, or product databases accessed. No new visual assets published in this checkpoint.

## Existing asset inspection

| File (under public/) | Actual contents | Decision |
|---|---|---|
| projects/home-run-derby-dashboard.png | 1900 × 951 desktop practice setup, Shohei Ohtani selected, Oracle Park, blurred game behind the modal. | Verified visually; destination screen only, not usable as unobstructed stadium footage. |
| projects/collaborative-pwa-private-blurred.png | 1013 × 2048 mobile Our space screen, visible action list, blurred private heading; initials and counts remain. | Verified visually; useful reference and existing public fallback. Prefer fresh synthetic demo-account captures for both animated devices. |
| projects/top-set-active-workout.jpeg | 1007 × 2047 active bench-press workout, one recorded working set, sync status and finish action. | Verified visually; usable existing fallback and active-workout reference. New matched states required for recording, history, progress and competition. |
| work-media/showreel.mp4, work-media/strip.webp | Existing film assets available; portfolio README documents their provenance. | Preserve bytes and sequence; not software-scene source footage. |
| work-media/stefan-saladino.jpg | Previously identified as homepage screenshot, not portrait. | Excluded from About. Use the genuine user-supplied images later; do not publish them as part of R03.02. |

## Source availability and priority

### CRM — first scene, asset gate outstanding
Portfolio public case study confirms React/TypeScript, Fastify, Prisma, PostgreSQL, scoped organizations, roles, audits and issues. Private source repository not visible in the connected account's accessible repository list or search results. No genuine CRM screen in the portfolio assets inspected. BoomerAutomationWeb is the studio website, not the CRM.

Capture from a sanitized development or demo tenant (no actual client records):
- Clean workspace overview, full viewport; preferred 1920 × 1080 or larger, browser chrome omitted.
- Matching leads/tasks or client-management view.
- Website audit and issue detail (same fictional site/finding).
- Role/organization context or permissions screen if the real product has one.
- Optional contrasting tenant view from a separate demo organization.
- Ideally 10–15 s screen recording of audit finding to associated issue. Keep actual UI and product design unchanged; do not expose keys, IDs, account emails, URLs, client names or confidential data. Label any schematic security-layer geometry illustrative.

### Derby — asset gate outstanding
Existing public case study describes React, Phaser, shared TypeScript/game core and persistence. No Derby source repository found in the available list or search. Capture actual game footage: unobstructed stadium, pitch, contact, ball flight and result, plus practice/profile/records screen. Preferred 1920 × 1080, 30 or 60 fps source, no browser chrome. Original art/stadium files and usage rights if available. Do not present a separately built cinematic ball as an in-game render. Existing practice image remains the destination fallback.

### Collaborative PWA — source found
[Phone-app (Together)](https://github.com/StefanSaladino/Phone-app/tree/8c87ffc13f94c5824312dfbb50cb8b28411994ce), README and docs/ROADMAP.md reviewed. Supports shared date ideas, saved places, notes and realtime note delivery with recipient-specific rules. Plan Buddy is a separate related product; do not substitute its screens.

Create two isolated test accounts in the same demo workspace. Capture aligned portrait screens of both initial states, an actual supported action (prefer shared date idea or note), the first user's saved/sent state, and second user's updated/received state. If showing note privacy, capture the actual supported recipient-only state separately. Never sign into personal accounts for capture. Avoid real names, places, plans, notes, avatars and notification content. Optional paired screen recordings demonstrate the same event. Use same device viewport and UI scale for both.

### Top Set — source found
[fitness-game-pwa](https://github.com/StefanSaladino/fitness-game-pwa/tree/dfddbe3ab8c3db8155855970e4f3f67c233f6287), release v1.2.1, README, CI validation and DOMAIN-RULES reviewed. Project uses React/Vite/Supabase, IndexedDB recovery, Playwright and deterministic test fixtures. Phase 20 is newer than the existing screenshot. The approved R03 story remains active workout, history, progress and competition; do not expand it to new features without approval.

Capture a deterministic demo workout using existing fixture/QA workflow or an isolated test account. Same exercise and same session throughout. Capture before-set, done-set, finished-workout/history, exercise-progress and relevant standings/scoring screens. No invented scores; lifting-v1 awards depend on qualifying workout/date, exercise rules and other limits, not one set alone. Optional actual barbell footage from the user or verified licensed footage; no generated imagery. Original physical footage has not been sourced.

## Delivery and optimization

Store new approved captures under public/software-media/<scene>/ only after privacy/rights review. Keep originals outside deployed public assets where possible. Preserve original screen aspect ratios. Derive cropped plane textures from exact same sanitized capture, record crop bounds and source commit/permission. Export WebP at target 1x/2x resolutions, MP4 H.264 faststart silent plus poster for mobile Safari compatibility, optional WebM only if justified. Short sequences should be split or encoded for reliable seek rather than shipping huge master footage. Budget initial non-film software imagery conservatively; lazy/preload next scene instead of loading all four at entry. Do not use footage with unclear licenses or commit unredacted screenshots. Native direct links and reduced-motion fallbacks must continue working.

## Gate

Asset audit is complete for the accessible sources above; final capture acquisition is not complete. R03.03 can proceed independently with renderer/lifecycle tests and no placeholder project visual. R03.04 CRM visual composition cannot be marked ready until genuine sanitized CRM media is supplied or a safe demo source is made accessible. Derby similarly needs footage/assets. Phone-app and Top Set source access supports a capture workflow but does not itself provide captured matched states or permission to use live private accounts.

No runtime modifications were made during this checkpoint.
