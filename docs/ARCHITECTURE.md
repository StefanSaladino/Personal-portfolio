# Portfolio architecture

Next.js App Router emits static documents (`output: "export"`). Cloudflare Pages serves the export; dynamic effects execute in the browser.

| Boundary | Source | Contract |
| --- | --- | --- |
| Catalogue | [projects.ts](../app/projects.ts), [film.ts](../app/film.ts) | Keep project entries and photographic registration in the same order. |
| Motion orchestration | [Showcase.tsx](../app/Showcase.tsx), [cinema/](../app/cinema/) | Native scrolling owns document position; timeline helpers map progress to visual state. |
| Projection | [film.ts](../app/film.ts) | Retain fallback imagery until a valid projection exists; handle lost contexts. |
| Case studies | [work/](../app/work/) | Published evidence is redacted or explicitly illustrative. |
| Media | [tools/](../tools/) | Preserve source rights; failed preparation must not replace valid originals. |

## Interaction and performance

Keep expensive rendering scoped to active scenes. Reserve media dimensions to avoid layout shift; camera easing must not block wheel, touch, anchor navigation, or restored scroll. Reduced motion must preserve content. Native dialogs support keyboard focus, Escape and focus restoration.

## Browser acceptance

- Travel through the film handoff in both scroll directions and reload at the work anchor.
- Exercise every project with pointer, touch and keyboard; verify dialog focus and Escape.
- Test reduced motion and unavailable/lost WebGL.
- Check case studies at 320 px, representative desktop/mobile sizes and short landscape.
- Verify the résumé route and both PDF actions.

Record browser, viewport, revision and actual result. Do not claim unexecuted checks passed.

See [asset provenance](ASSET-PROVENANCE.md) and [historical records](README.md).
