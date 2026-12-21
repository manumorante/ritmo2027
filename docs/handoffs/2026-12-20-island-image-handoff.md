# Handoff · The island image and its scroll movement

**Goal.** First make the island move smoothly, in a single direction, as the page scrolls. Then split it into at least two parts, purple and blue, and play with them.

**State.** Branch `feat/redesign-2027`, pushed up to `8c6aa8a`. The hero at `/es/2027` is simplified and the island bleeds off the right and bottom edges. Manu has not yet approved that crop or tried the result on a phone.

## Read first

- [Design plan](../redesign-2027.md): the "Hero" and "Performance first" decisions, and "Required artwork for motion".
- [Mobile performance](../engineering.md#mobile-performance).
- `git show d8cfaa0 8c6aa8a`: what was removed from the hero and why.

## Step 1 · One smooth direction

Manu sees it go down and then up, or something like that, and wants it simpler. Running the real numbers shows two causes. Neither has been confirmed on a device.

| Cause | Effect | Where |
| --- | --- | --- |
| The phone's browser bar hides as the scroll starts. `--screen` uses `100dvh`, so the stage grows, and the island's size and position depend on that height. | Simulated at 390 px wide with an 84 px bar: the center drops about 55 px and the island grows 15 %, then it rises. | `--screen` in [main.css](../../styles/redesign/main.css), `layout()` in [mount.ts](../../components/sections/journey/scene/mount.ts), `compose()` in [choreography.ts](../../components/sections/journey/scene/choreography.ts) |
| The camera zooms in and out along the scroll. It starts faster than the island's own rise. | The bottom edge drops 1–3 px before rising, on every screen. | `camera.position.z` in [three-renderer.ts](../../components/sections/journey/scene/three-renderer.ts) |

On top of that the island also drifts right, grows 18 % and rotates while it fades. Proposal, not decided: keep only the upward travel and the fade.

- The camera is shared: changing its zoom also affects the pine, the poppy and the petals.
- `svh` ignores the browser bar, but leaves a strip uncovered once the bar hides. Check the bottom edge if the stage or the island switches to it.
- Add a test that the island's on-screen top, center and bottom never reverse along the scroll, camera included, and that a height change at the start does not push it down.
- `compose()` and `.landscape` in [art.css](../../styles/redesign/art.css) hold the same starting position. Change both, or the island jumps when the 3D version loads.

## Step 2 · Split the island

Manu's idea: at least two parts, the purple one and the blue one. How they move is open. Agree on it with Manu before building.

The [master](../storyboard/layers/woodland.png) (1254 px) allows it without new artwork. A vertical line at 45 % of the width separates the colors cleanly:

- **Left, 2–45 %:** purple rock and solitary pine, the violet strip and the small blue square.
- **Right, 45–98 %:** blue trees, teal rock, the green square and the teal strip.

What to know before choosing a movement:

- Nothing exists behind each half. Sliding them apart opens a straight gap that shows the paper. Sliding one vertically shows a clean cut.
- The strips and squares are painted into the image. Moving them separately needs extra cutouts and filling in what they cover.
- The island is already enlarged beyond its resolution on retina screens. New artwork needs more pixels and more forest on the right, like [02 · Full bleed](../storyboard/02-full-bleed.png).
- Each half becomes one more entry in `elements`, with its own pose. [export-art.mjs](../storyboard/export-art.mjs) generates the images. Running it whole also rewrites `woodland.webp` and `petals.webp` with no real change: restore those two.
- `woodland.webp` is also used by the squares inside the line-up strips (`.block::after` in [art.css](../../styles/redesign/art.css)).

## Working with Manu

- Small visual steps. Show the result, then adjust together.
- Remove whatever does not earn its cost. No pointer effects, no live CSS blurs.
- The preview for judging performance is the Vercel one, not the dev server.
- In the Browser pane, the animation pauses while the pane is hidden. Show it before taking screenshots of the scroll.

## When it is settled

Record the outcome in the review log ("1 · Hero") and delete this file.

## Suggested skills

- `systematic-debugging` for step 1: confirm both causes before changing anything.
- `test-driven-development` for the test that the movement never reverses.
- `brainstorming` before step 2, to choose how the two halves play.
- `verification-before-completion` before calling it done. The feel on a phone is Manu's to confirm.
