# RIT/MO 2027 · Woodland to night

[Try the new transition](https://ritmo-2027-maquetas.founderz-6886.chatgpt.site/escena/#lineup) · [Start from the hero](https://ritmo-2027-maquetas.founderz-6886.chatgpt.site/escena/) · [Mobile frames 06–09](../../docs/storyboard/mobile/README.md) · [Rebuild the public preview](../review/README.md)

## Owner review

Start at the line-up. Scroll down and back, or follow **El festival** and **De noche**. Check when the audience appears and whether there is time to read the festival copy before the photograph fills the screen. Wheel, touch, pointer and keyboard input can interrupt the automatic movement.

Manu approved the movement of [the first transition](https://github.com/manumorante/ritmo2027/commit/8576108bf6accf276c010f8aa93ec7272f9c3709) on mobile and the visual direction of stills 06–09. The new timing, final framing and desktop treatment are open. Record feedback in the [design review log](../../docs/redesign-2027.md#review-log). The team owns [device profiling](../../docs/engineering.md#mobile-performance).

## Run from the repository root

Use Node.js 24 and npm. The study has its own lockfile.

```sh
cd prototypes/forest
npm ci
npm test
npm run build
python3 -m http.server 4170 --directory dist
```

Open [the line-up](http://localhost:4170/#lineup). Rebuild after edits. The build inserts the first wave from [lineup.json](../../data/lineup.json) and copies a nine-second 2025 video as a labelled placeholder. The video loads on request. Ticket and practical information links lead to external pages.

## Scroll and artwork

Distances use small viewport height units (svh). The same scroll position produces the same crop in either direction. Reduced motion keeps all four sections in normal flow and skips the 3D import.

| Destination | Movement |
| --- | --- |
| `#inicio` · 0 | Woodland rises on cream. A pine enters at the right. The band passes in front of the poppy and petals as the names rise. The original transition ends at 148 svh. |
| `#lineup` · 158 | The line-up holds until 168 svh. The names and poppy then leave at different speeds as the first slice of the crowd enters. |
| `#festival` · 320 | A pine canopy and petals surround a diagonal cut in the shape of the logo slash. The crop holds from 306 to 330 svh for reading. |
| `#noche` · 472 | The same photograph fills the viewport. The header turns light and the title, film control and return link settle over deep plum. |

The six WebP exports in [assets](assets/) come from [five transparent originals](../../docs/storyboard/layers/) and [the festival photograph](../../public/photos/10.jpg). To regenerate after artwork changes, run `node prepare-art.mjs` here with Sharp 0.34.5 installed in the root dependency tree. Review and commit the exports. The normal build uses the tracked files directly.

## Next.js handoff

| Module | Responsibility |
| --- | --- |
| [HTML](src/index.html) and [styles](src/styles/) | Server-render the sections from edition data and next-intl. Keep text, controls and static compositions available without animation. |
| [Navigation](src/navigation.js) | Isolate language, mobile menu and video controls. Use the existing locale routes in the app. |
| [Entry](src/main.js), [anchors](src/anchors.js) and [scroll](src/scroll.js) | Mount one client controller for the section group. Manage preferences, layout, input and focus. Return cleanup on unmount. |
| [Choreography](src/scene/choreography.js) and [journey](src/scene/journey.js) | Keep botanical poses, timing, diagonal geometry and responsive crops independent of React. |
| [Stage](src/scene/stage.js), [Three.js](src/scene/three-renderer.js) and [fallback](src/scene/fallback.js) | Share poses across renderers. Keep the camera, surfaces and lighting behind resize, draw and dispose. |
| [Festival](src/scene/festival.js) | Apply the crop, color, typography and night controls in the DOM. |

## Performance and checks

- CSS starts immediately. The optional Three.js chunk (~133 KiB gzipped) requires a working WebGL2 context and skips Save-Data. Context loss restores the CSS layers. The device pixel ratio cap is 1.65 and the drawing buffer cap is 2.3 million pixels. Rendering stops when settled, hidden or past the last opening petal.
- The four opening WebPs went from 1,897,826 to 806,332 bytes. With the new canopy and crowd, all six total 1,296,946 bytes. This measures file size only.
- [Motion tests](test/motion.test.js) check poses, reversal, curvature and texture coordinates. [Journey tests](test/journey.test.js) cover the reading stops, the slash within one pixel of frames 06–08 at 390 × 844, photo coverage at 501 positions across nine sizes in both directions and the point where drawing stops.
- Seven tests passed for [the published study](../review/README.md#published-versions). Desktop Chrome used the CSS path. Checked wide and narrow layouts, scrolling in both directions, anchors, ES/EN and the film dialog.
- Pending on real phones and WebGL2 hardware are touch response, sustained frame times, memory, camera depth, petal lighting, orientation changes, reduced motion and context loss. Check intermediate contrast, zoom and keyboard focus before integration.
