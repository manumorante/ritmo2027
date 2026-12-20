# RIT/MO 2027 · Public design review

The source of record is [the GitHub design branch](https://github.com/manumorante/ritmo2027/tree/feat/redesign-2027). [GitHub Pages](https://manumorante.github.io/ritmo2027/) serves a static build of it. A fresh checkout contains the review pages, study source, pinned dependencies, edition data, media, artwork and decisions. No installer for the Next.js app is needed to reproduce the preview.

## Rebuild from the repository root

Use Node.js 24 and npm with a clean checkout.

```sh
npm --prefix prototypes/forest ci
npm --prefix prototypes/forest test
npm --prefix prototypes/forest run build:review
```

Serve `prototypes/review/dist` with a static server. The bundle runs under any host that serves the following relative paths.

| Route | Edit here |
| --- | --- |
| [Review index](public/index.html) | The index links to both studies and uses [Clara](../../docs/storyboard/01-clara.png) and the [archived alternative](../../docs/storyboard/archive/nocturna.png). |
| [/movil/](public/movil/) | The gallery includes lightweight WebP previews. Full-size links reuse [the original mobile frames](../../docs/storyboard/mobile/README.md). |
| [/escena/](../forest/README.md) | The standalone scroll study builds from its own modules. Its build also reads the artist list and placeholder video from the edition repository. |

## Publication

[The review workflow](../../.github/workflows/review-pages.yml) runs the tests, builds and publishes to GitHub Pages on every push to the design branch. Read [the current design plan](../../docs/redesign-2027.md) and [engineering decisions](../../docs/engineering.md) first. Link the reviewed commit and the public preview in the handoff. To restore a previous version, run the workflow from that commit.
