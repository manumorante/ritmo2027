# RIT/MO 2027 · Engineering standards

This site is also a developer portfolio. Someone reviewing the repository should be able to trace a scene from content to motion, understand the trade-offs and change one layer without rewriting the rest. The [design plan](redesign-2027.md) governs when implementation can start.

## Framework and dependency maintenance

**Owner requirement.** Keep Next.js and upgrade it to the latest stable release available at migration time. Retain the App Router and ES/EN experience. Review every direct dependency. This work is planned for the authorized development phase.

**Baseline at design review 1.** The lockfile resolves Next.js 15.5.9, React and React DOM 19.2.3, next-intl 4.7.0 and Biome 2.3.11. TypeScript strict mode is enabled. Biome already formats, lints and organizes imports. Keep it as the primary tool unless a specific coverage gap warrants a change.

### Upgrade checklist

- [ ] Establish a reproducible baseline with `npm ci` and `npm run check`. Review existing Dependabot alerts promptly, starting with critical advisories. Track urgent security fixes separately from the redesign.
- [ ] Check `npm view next@latest version` and the [official upgrade guides](https://nextjs.org/docs/app/guides/upgrading). Record the selected release and compatible Node.js, React, TypeScript, next-intl and deployment versions. Use stable releases and review major migrations in sequence.
- [ ] Isolate the framework migration from visual changes. Verify the locale routing in `middleware.ts` against the target version's proxy conventions, `next.config.js`, build tooling, server and client boundaries and static rendering.
- [ ] Review `npm outdated`, `npm ls`, `npm audit` and actual usage, including scripts, configuration, CSS and dynamic imports. Remove confirmed unused packages, consolidate overlapping tools, separate development and runtime dependencies and resolve peer conflicts. Commit the reviewed npm lockfile with the manifest.
- [ ] Check Biome's schema against the installed version and review its Next.js and accessibility coverage. Keep non-writing checks separate from fixes. Currently `npm run lint` writes fixes and `npm run check` runs Biome checks and the Next.js build. Keep explicit type checking and linting in the validation workflow.
- [ ] From a clean checkout, repeat installation, checks and production build. Smoke-test ES/EN navigation, language switching, ticket links and embeds, images, video and production startup. Document the supported Node.js version and updated commands in the README and AGENTS.md.

## Organization and reuse

- Compose sections in the route. Keep each scene's layout, layer definitions and specific behavior together under `components/sections`. Use `components/ui` for shared controls and `lib` for reusable logic independent of a particular scene.
- Give components, hooks and functions one clear responsibility. Use descriptive English names and explicit TypeScript types at module boundaries. Explain non-obvious constraints in comments.
- Reuse existing code first. Extract shared behavior when two scenes need the same rule. Keep scene-specific differences local. Avoid a generic engine for hypothetical scenes.
- Keep text in the ES/EN messages, festival facts in the existing data and configuration modules, and shared visual values in `styles/tokens.css`.
- Keep semantic content server-rendered where possible. Limit client code to interactive elements. Keep motion calculations separate from DOM access, event subscriptions and rendering.

## Mobile performance

**Owner priority.** Keep touch scrolling fluid through the entire journey. Choose the simplest reliable technique that conveys the intended movement. A scene can use different effects on mobile and desktop.

1. **Define the effect.** Identify what the viewer should follow, what must stay readable and which details can be simplified. Check current browser support and established guidance for that effect before implementation. Start with [animation performance](https://web.dev/articles/animations-guide) and [Three.js rendering on demand](https://threejs.org/manual/en/rendering-on-demand.html).
2. **Build the lightest mobile version first.** Prefer native scrolling and CSS transforms or opacity for flat layers. For a color change, compare fading one prepared image over a tinted background with moving many fragments in JavaScript. Check repaint area and memory before choosing. Reserve Three.js for visible spatial effects such as curved surfaces, lighting and camera depth.
3. **Keep work proportional to change.** Share scroll progress across layers, measure layout on resize and avoid duplicate calculations per frame. Stop drawing when settled or hidden. Size textures for the visible crop, reuse assets and defer media until needed. Blur artwork when [exporting it](storyboard/export-art.mjs), never with a live CSS `filter`. Skip `mix-blend-mode` on moving layers. Profile transparency and overlapping layers.
4. **Compare on real phones.** Record the device, browser, refresh rate and rendering path. Compare the same cold load, slow drag, fast swipe, reversal and idle period with and without the effect. Record transferred bytes, image decode time, frame times, dropped frames, long tasks and memory where available. Check input response, legibility, reduced motion and the lightweight path.
5. **Pending on real phones.** Touch response, sustained frame times, memory, orientation changes, reduced motion and WebGL context loss. Check intermediate contrast, zoom and keyboard focus too.
6. **Decide from measurements.** If an effect introduces stutter, simplify it or substitute a change of color, crop or focus. Repeat the same test and record the result with the study. Once mobile works well, adapt scale and travel for desktop and verify again.

## Hero to night

The [journey](../components/sections/journey/index.tsx) defines each botanical fragment once. A pure function maps scroll progress to each layer's position, rotation, scale and opacity. One controller owns subscriptions and cleanup. Both renderers use the same positions. Artist names and ticket links stay in HTML.

The [night transition](../components/sections/journey/scene/festival.ts) uses one archive photo and a CSS `clip-path` polygon following the logo slash. A separate canopy and reused petals move at different speeds. Once the opening layers disappear, the controller skips their draw calls. The [geometry tests](../components/sections/journey/scene/timeline.test.ts) check the crop and reverse motion. Compare the cost of the clip with a simple fade on real phones before production.

## Library decisions

Before adopting or replacing a library, recommend one approach to Manu in Spanish and explain why. Record the decision here in English. Compare the current stack, native browser features and relevant alternatives.

1. State the visual or engineering problem and the skills the solution would demonstrate.
2. Check compatibility, accessibility, mobile performance, loading cost, maintenance, licensing and team familiarity.
3. Give strong weight to established tools recognized in the roles Manu is targeting. Among viable options, prefer the one with stronger professional adoption and transferable skills. Recency alone carries no weight.
4. Support hiring claims with dated examples from relevant job listings when making the choice. Distinguish hiring evidence from package popularity. Mark unknowns explicitly.
5. Record the proposed choice, strongest alternative, trade-off, evidence, status and what would justify revisiting it. Separate a recommendation from an accepted decision.

### Three.js · in use on the redesign route

Manu wants to use a JavaScript library during design and expand the amount of 3D later. Start with standard APIs and components. The team should be able to change a scene, asset or rendering technique independently. Keep the rendering cost proportionate to the visible effect.

- Use [Three.js](https://threejs.org/docs/) 0.187.0 for perspective, textured geometry and lighting. Four curved petals give the camera and lights a job that flat image translation alone cannot do. WebGL adds download, texture memory and GPU costs. Load it independently and keep the lightweight path working.
- It loads as a separate chunk, only on the redesign route and only with WebGL2.
- This demonstrates transferable camera, geometry, texture and resource management skills. Hiring demand remains unverified. Confirm the production choice after design review and device profiling.

### Scroll smoothing · Framer Motion on native scroll

The study felt hard for two reasons: every scrolled pixel moved the scene at once, and the photograph came to a stop at each intermediate pose.

- Native scroll drives the page. `useScroll` and `useSpring`, already installed, make the scene trail it on touch, wheel and trackpad alike. The whole stage is pinned and depends on one value, so every layer stays in step.
- Lenis was the alternative. By default it leaves touch scrolling untouched, so it would not help on phones, and its touch mode is documented as unstable on iOS before 16. It stays on the current site only. Never combine both: the delays add up.
- A monotone cubic joins the photograph's poses. It passes through each approved frame without stopping, except where the copy is read.
- Revisit if a later sequence needs coordinated pinning or playback. The strongest candidate is GSAP ScrollTrigger.

### Options for production

| Need | Initial recommendation | Why and when to reconsider |
| --- | --- | --- |
| Layered 2D parallax | CSS transforms and the installed Framer Motion | The [home image](../components/sections/home-image.tsx) already maps scroll to position and handles reduced motion. |
| Coordinated sequences across scenes | Evaluate GSAP ScrollTrigger if the approved sequence needs it | Compare the readability of a single timeline with the current approach for pinning and reverse scrolling. Avoid two systems driving the same property. |
| Spatial camera movement and geometry | Reuse the [journey's Three.js renderer](../components/sections/journey/scene/three-renderer.ts) where the effect justifies its cost | Compare with the lightweight version on mobile. Check frame times, memory, load cost, context loss and cleanup. Keep static compositions available. |

## Review before merging

- Test motion calculations at start, midpoint, end and on reverse scroll. Verify the reduced-motion path, keyboard use and mobile layout. Clean up subscriptions, timers and graphics resources on unmount.
- Run `npm run check` and relevant behavior tests. For effects, compare loading and frame performance on representative devices before and after the change.
- Keep each change focused. Document the problem, rationale, measured result and a visual example for the portfolio. Keep setup instructions reproducible from a clean checkout.
