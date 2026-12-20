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

## Published versions

| Sites version | GitHub build input | Sites source revision |
| --- | --- | --- |
| 4 · [Scroll from line-up to night](https://ritmo-2027-maquetas.founderz-6886.chatgpt.site/escena/#lineup) | [5a58028](https://github.com/manumorante/ritmo2027/commit/5a580289ba68fb460eff1644907f0c1832bf992a) | `23343f3ddc999a501081db9c5389126375ed542a` |
| 3 · Stills 06–09 and original scroll study | [39c42a7](https://github.com/manumorante/ritmo2027/commit/39c42a72542428fcd1163777453ac18e3603488e) | `28022fe224a6f40ea330b161c8cb997d95dd209b` |

Version 3 was reconstructed from the [archive](../../docs/storyboard/archive/README.md) and tracked source. Its build matched the original static output. Version 4 was built from the pushed GitHub commit. All 30 files fetched without credentials matched the clean build byte for byte.

## Verify the current release

After rebuilding, run these commands from the repository root on Linux. The first checks local files. The second compares the same [release checksums](checksums.sha256) against the public URLs, including the three directory indexes.

```sh
(cd prototypes/review/dist && sha256sum --check ../checksums.sha256)
bash prototypes/review/verify-public.sh
```

For each new publication, regenerate the manifest from the clean build, run both checks and commit the manifest with the new release row. Git history retains older manifests.

```sh
cd prototypes/review
(cd dist && find . -type f -print0 | LC_ALL=C sort -z | xargs -0 sha256sum) > checksums.sha256
```
