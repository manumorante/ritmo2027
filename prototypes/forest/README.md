# RIT/MO 2027 · Woodland to line-up

[Open the study](https://ritmo-2027-maquetas.founderz-6886.chatgpt.site/escena/) · [Storyboard](../../docs/storyboard/README.md) · [Design decisions](../../docs/redesign-2027.md) · [Technology choices](../../docs/engineering.md)

Scroll slowly, reverse midway, then try **Ver line-up** and **Volver arriba**. Wheel, touch or keyboard input can interrupt the automatic movement. Compare the moment the branch enters with the moment the names become readable. The timing and crops are proposals.

## Owner review

Manu tried [the first build](https://github.com/manumorante/ritmo2027/commit/8576108bf6accf276c010f8aa93ec7272f9c3709) on mobile only. He approved how the scenes overlap and how individual elements appear and recede. Keep that rhythm when simplifying effects. Desktop feedback, exact timing and final framing remain open.

The phone, browser and rendering path were never recorded. Follow the [mobile performance plan](../../docs/engineering.md#mobile-performance) to compare CSS and WebGL2 on the same phone before adding more moving layers. Record measurements separately from visual feedback.

## Run from the repository root

Tested with Node.js 24 and npm. The study has its own lockfile.

```sh
cd prototypes/forest
npm ci
npm test
npm run build
python3 -m http.server 4170 --directory dist
```

Open [localhost](http://localhost:4170/). Rebuild after edits. The build inserts the first wave from [lineup.json](../../data/lineup.json) and copies a nine-second 2025 video as a labelled placeholder. The video loads on request. Ticket and practical information links lead to external pages. Only the opening and line-up are part of this study.

## Layer handoff

The [source artwork](../../docs/storyboard/README.md#working-artwork) supplies four transparent WebPs. Progress runs from 0 to 1 over 148 small viewport height units. All layers retrace their positions on reverse scroll.

| Layer | Movement and focus |
| --- | --- |
| Woodland | Starts on cream. Rises by 31% of the stage height and fades out by 65% progress. Two small crops remain in the colored strips. Its internal trees still share one texture. |
| Pine | Enters from the right as the woodland fades. A second, enlarged soft silhouette travels behind the names. The sharp branch settles at the top right. |
| Poppy | Rises across the bottom left edge from 8% progress. The artist band passes in front. |
| Petals | Four cells from one texture wrap curved surfaces at different depths. The closest dark petal turns last. A soft crop crosses the lower right. |
| Text | The band slides up and sideways. Names rise into a staggered group. Portrait framing moves the woodland below the heading and pushes petals towards the edges. |

## Module boundaries and Next.js handoff

| Module | Responsibility | Future Next.js boundary |
| --- | --- | --- |
| [HTML](src/index.html) and [styles](src/styles/) | Header, hero, artist band, line-up, dialogs and static artwork | Server-render content from edition data and next-intl. Keep shared tokens in the app. |
| [Navigation](src/navigation.js) | Language switch, mobile menu and film | Use the existing locale routes and separate interactive controls. |
| [Entry point](src/main.js) and [scroll](src/scroll.js) | Motion preference, layout, native input, anchors and cleanup | Mount one client controller on the section group. Bind progress and anchors to that group when adding more sections. Return cleanup on unmount. |
| [Choreography](src/scene/choreography.js) | Pure mapping from viewport and progress to the seven layers | Reuse the data and functions independently of React. |
| [Stage](src/scene/stage.js), [Three.js](src/scene/three-renderer.js) and [fallback](src/scene/fallback.js) | Loading, camera, surfaces, lights and CSS alternative | Keep the renderer behind resize, draw and dispose. Share the canvas across the handoff. |

## Performance and checks

- The stage starts with CSS layers. WebGL2 adds a perspective camera, shared textures, planes and curved petals. Save-Data skips the upgrade. Context loss restores the CSS layers. Reduced motion keeps both sections in normal document flow and skips the 3D import.
- Render on input, resize and while the pointer settles. Cap device pixel ratio at 1.65 and the drawing buffer at 2.3 million pixels. Release listeners, observers, frames, geometries, textures, materials and renderer on teardown.
- The first build has about 133 KiB of gzipped JavaScript in the optional Three.js chunk and 1.8 MiB of WebP artwork. These are file sizes. Measure actual transfer, decode time, frame times and memory on hardware before expanding the scene.
- [Tests](test/motion.test.js) check endpoints, reverse motion across six viewport sizes, petal curvature and texture coordinates. Desktop Chrome used the CSS path during review. Scroll, both anchors, ES/EN and the video dialog worked there.
- Still to verify on a WebGL2 device and a phone: camera depth, petal lighting, touch scrolling, reduced motion, orientation changes, focus, context loss and sustained frame times. Review text overlap at intermediate scroll positions and zoom before integration.
