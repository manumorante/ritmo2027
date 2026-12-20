# RIT/MO 2027 · Engineering standards

This site is also a developer portfolio. Someone reviewing the repository should be able to trace a scene from content to motion, understand the trade-offs and change one layer without rewriting the rest. The [design plan](redesign-2027.md) governs when implementation can start.

## Organization and reuse

- Compose sections in the route. Keep each scene's layout, layer definitions and specific behavior together under `components/sections`. Use `components/ui` for shared controls and `lib` for reusable logic independent of a particular scene.
- Give components, hooks and functions one clear responsibility. Use descriptive English names and explicit TypeScript types at module boundaries. Explain non-obvious constraints in comments.
- Reuse existing code first. Extract shared behavior when two scenes need the same rule. Keep scene-specific differences local. Avoid a generic engine for hypothetical scenes.
- Keep text in the ES/EN messages, festival facts in the existing data and configuration modules, and shared visual values in `styles/tokens.css`.
- Keep semantic content server-rendered where possible. Limit client code to interactive elements. Keep motion calculations separate from DOM access, event subscriptions and rendering.

## Example: hero to line-up

Define the rock once across the transition. A scene specifies its artwork, travel range and depth. A pure function maps scroll progress to the layer's position. A hook owns the scroll subscription and cleanup. The renderer applies the result. Reuse that mapping for the trees with their own ranges. Leave artist names and ticket links usable without animation.

## Library decisions

Before adopting or replacing a library, recommend one approach to Manu in Spanish and explain why. Record the decision here in English. Compare the current stack, native browser features and relevant alternatives.

1. State the visual or engineering problem and the skills the solution would demonstrate.
2. Check compatibility, accessibility, mobile performance, loading cost, maintenance, licensing and team familiarity.
3. Give strong weight to established tools recognized in the roles Manu is targeting. Among viable options, prefer the one with stronger professional adoption and transferable skills. Recency alone carries no weight.
4. Support hiring claims with dated examples from relevant job listings when making the choice. Distinguish hiring evidence from package popularity. Mark unknowns explicitly.
5. Record the proposed choice, strongest alternative, trade-off, evidence, status and what would justify revisiting it. Separate a recommendation from an accepted decision.

### Motion candidates · pending design review

| Need | Initial recommendation | Why and when to reconsider |
| --- | --- | --- |
| Layered 2D parallax | CSS transforms and the installed Framer Motion | The [home image](../components/sections/home-image.tsx) already maps scroll to position and handles reduced motion. Check the existing Lenis integration against native scrolling on touch devices. |
| Coordinated sequences across scenes | Evaluate GSAP ScrollTrigger if the approved sequence needs it | Compare the readability of a single timeline with the current approach for pinning and reverse scrolling. Avoid two systems driving the same property. |
| Spatial camera movement, geometry or custom shaders | Evaluate Three.js for a scene that benefits from real 3D or GPU effects | Demonstrate a specific graphics skill. Compare the effect with flat layers, measure mobile cost and provide a still fallback. |

No new dependency has been selected. Hiring demand has not been evaluated yet.

## Review before merging

- Test motion calculations at start, midpoint, end and on reverse scroll. Verify the reduced-motion path, keyboard use and mobile layout. Clean up subscriptions, timers and graphics resources on unmount.
- Run `npm run check` and relevant behavior tests. For effects, compare loading and frame performance on representative devices before and after the change.
- Keep each change focused. Document the problem, rationale, measured result and a visual example for the portfolio. Keep setup instructions reproducible from a clean checkout.
