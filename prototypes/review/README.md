# RIT/MO 2027 · Public design review

The source of record is [the GitHub design branch](https://github.com/manumorante/ritmo2027/tree/feat/redesign-2027). [Sites](https://ritmo-2027-maquetas.founderz-6886.chatgpt.site/) serves a static build. A fresh checkout contains the review pages, study source, pinned dependencies, edition data, media, artwork, hosting manifest and decisions. No running chat, Sites checkout or installer for the Next.js app is needed to reproduce the preview.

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

## Publication handoff

1. Read [the current design plan](../../docs/redesign-2027.md) and [engineering decisions](../../docs/engineering.md). Commit and push source changes on the design branch before publishing.
2. Build from the pushed commit in a clean checkout. Use the existing Sites project in [the manifest](.openai/hosting.json). Publish only the manifest and generated `dist` directory. Keep hosting credentials outside Git. Hosting requires a separate authorized session.
3. Compare the deployed files with that build. Link the reviewed GitHub revision and the public preview in the handoff. To restore a previous version, rebuild its GitHub commit.

The initial capture of this directory reproduces Sites version 3, source revision `28022fe224a6f40ea330b161c8cb997d95dd209b`. Earlier design materials are in the [archive](../../docs/storyboard/archive/README.md).
