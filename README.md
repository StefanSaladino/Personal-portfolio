# Stefan Saladino | Portfolio

The site is a static Next.js export for Cloudflare Pages. Run `npm ci` on Node 22.16.0, then `npm run dev` for a local preview. Run `npm test` to build all routes and check the exported site, followed by `npm run typecheck`.

## Release

The `redesign` branch is the preview. Cloudflare builds with `npm run build` and serves `out`. Production uses `main` and is promoted separately. Set `NEXT_PUBLIC_SITE_URL` for a custom canonical origin.

## Filmstrip

The opening bends a single WebGL2 strip around the two turns of an S. The selected photograph travels to the project image’s measured bounds, then a horizontal aperture opens to the actual site capture. Pointer, frame controls, touch and native scroll all share that selection. No automatic carousel or scroll interception. The GPU only draws for changes, including a short entrance highlight. Reduced motion, disabled WebGL and lost contexts get a still rendered from the same scene. The 16-second reel loads on request.

Project names, descriptions and destinations live in `app/projects.ts`. The eight matching photographic crops are in `app/film.ts` in the same order. Client and studio previews can be viewed locally without promoting an unlisted development URL. The four software case studies and the HTML résumé with PDF actions keep their original routes.

## Source material

- Website templates at `bbac73e7e10850a218949c2a151d26be4ae7ee14`. Æther gallery capture, the Æther listening portrait, Oltre Vetta still, Sticazzi espresso photograph, Calibre, Longonot, Oltre and Sticazzi site captures. Boomer frames captured from the editorial studio experience. Original source and license records live alongside the template assets.
- White Forest Homes at `7e2e5a928ee0616853ac9ca9a56e46a69bd3a762`. Homepage and custom home captures, and client-supplied kitchen photography.
- The 1280 × 800 reel opens with the Arancia gallery's original fruit-to-can animation composited into its published opening capture, followed by the existing Sticazzi, Æther and Boomer website recordings. It retains 384 silent frames at 24 fps. The Arancia project capture is `templates/arancia/gallery-opening.webp` (blob `4e6e26115c176336f87099c2896c0f279385f2d8`); the opening film uses `templates/arancia/transform.mp4` (blob `71d25c6debb5bdd2545cdfc7111e9294dcad7942`). Photo credits and the Sticazzi pouch license are on the homepage.
- Existing private product redactions, engagement tracking, résumé and contact handling are preserved.

## Browser checks

Exercise both directions of the scroll transition, reload at the work anchor, step through all eight projects, check keyboard focus and Escape on each dialog, swipe on touch screens and test the still fallback with motion reduction enabled. Check case studies for overflow at 320 px and verify both résumé actions.
