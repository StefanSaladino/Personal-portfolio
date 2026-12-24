# Stefan Saladino — Developer Portfolio

A static Next.js portfolio featuring an interactive WebGL2 filmstrip, a project gallery, four software engineering case studies and a downloadable résumé.

[View the portfolio](https://stefansaladino.pages.dev) · [Architecture](docs/ARCHITECTURE.md) · [Documentation](docs/README.md)

## Engineering highlights

- A single GPU-rendered filmstrip registers photographic frames to measured destination bounds without intercepting native scroll.
- Pointer, keyboard, touch and restored scroll share selection state; reduced-motion and unavailable WebGL use a static fallback.
- Case studies use redacted evidence and source-derived illustrations, not live private product connections.
- The static export targets Cloudflare Pages without a server runtime.

## Local development

Use Node.js 22.16.0 (see [`.node-version`](.node-version)) and npm. From a complete checkout:

```sh
npm ci
npm run dev
```

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` when the canonical origin differs from the default ([environment example](.env.example)).

## Validation

```sh
npm run typecheck
npm test
```

`npm test` builds the static export and runs Node's test suite; `npm run test:cinema` checks motion math. See [browser acceptance](docs/ARCHITECTURE.md#browser-acceptance) for manual interaction checks.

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
