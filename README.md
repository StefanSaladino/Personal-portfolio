# Stefan Saladino — Developer Portfolio

My portfolio site: a project gallery led by an interactive WebGL2 filmstrip, four software case studies and an HTML résumé with PDF actions. It's a static Next.js export served by Cloudflare Pages.

[Visit the site](https://stefansaladino.pages.dev) · [Architecture](docs/ARCHITECTURE.md) · [Documentation](docs/README.md)

## What's on the site

- **Filmstrip gallery:** eight projects, from client websites to brand concepts, on one GPU-rendered strip that bends around the turns of an S.
- **Case studies:** [Top Set](https://stefansaladino.pages.dev/work/top-set/), [Collaborative PWA](https://stefansaladino.pages.dev/work/collaborative-pwa/), Home Run Derby and the Boomer Automation CRM, each with interactive, source-based illustrations.
- **Résumé:** an HTML page with PDF actions at [/resume](https://stefansaladino.pages.dev/resume).

## How it's built

Next.js (App Router, static export) · React · TypeScript · WebGL2 · CSS Modules · Node test runner · Cloudflare Pages

There's no server runtime: Next.js emits static documents and every effect runs in the browser. Project names, descriptions and destinations live in [`app/projects.ts`](app/projects.ts), and the matching photographic crops in [`app/film.ts`](app/film.ts), in the same order.

## Engineering challenges

- **Motion that never takes over the page.** The filmstrip follows pointer, touch, keyboard and native scroll, which all share one selection state. There's no autoplaying carousel and no scroll hijacking, so anchors, wheel and restored scroll keep working.
- **A handoff from photo to live site.** The selected photograph travels to the measured bounds of the project image, then an aperture opens onto the real site capture.
- **Rendering only when something changes.** The GPU draws on change, plus a short entrance highlight. The 16-second reel loads only on request.
- **Graceful fallback.** Reduced motion, disabled WebGL and lost WebGL contexts all get a still image rendered from the same scene.
- **Case studies without exposing private products.** Screens are redacted and demos are illustrative, so no case study connects to a live private product.

## Testing and accessibility

- `npm test` builds every route and runs Node's test suite against the static export, including motion, performance-budget, accessibility and case-study checks in [`tests/`](tests/).
- `npm run test:cinema` checks the motion math on its own, and `npm run typecheck` runs TypeScript.
- Dialogs support keyboard focus, Escape and focus restoration. Manual browser checks are listed under [browser acceptance](docs/ARCHITECTURE.md#browser-acceptance).

## Run it locally

Use Node.js 22.16.0 (see [`.node-version`](.node-version)) and npm. From a complete checkout:

```sh
npm ci
npm run dev
```

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` when the canonical origin differs from the default ([environment example](.env.example)).

## Repository map

| Path | Responsibility |
| --- | --- |
| [`app/projects.ts`](app/projects.ts) | Project metadata and destinations |
| [`app/film.ts`](app/film.ts) | Filmstrip projection and artwork registration |
| [`app/Showcase.tsx`](app/Showcase.tsx) | Scroll, selection, dialogs and fallback |
| [`app/cinema/`](app/cinema/) | Motion and rendering-lifecycle helpers |
| [`app/work/`](app/work/) | Case-study compositions |
| [`tests/`](tests/), [`tools/`](tools/) | Regression tests and build-time media preparation |

## Release

Cloudflare Pages builds with `npm run build` and serves `out/`. The `redesign` branch is the existing review lane; `main` is promoted separately. Do not expose private product information or promote an unlisted preview without review.

[Contributing](CONTRIBUTING.md) · [Asset provenance](docs/ASSET-PROVENANCE.md)
