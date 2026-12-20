# RIT/MO 2027 · Website redesign

**Phase — static storyboard.** The visual direction is approved. Scene layouts, transitions and implementation are pending. Work on `feat/redesign-2027` in `manumorante/ritmo2027`.

**Next review — hero to line-up.** Show the approved starting frame, one new frame halfway through the scroll and one new frame at rest on the line-up. Reuse the hero. Deliver images directly in chat, with a short note on what moves. Ask whether the overlap and reading order work before designing more scenes.

## Decisions from the design review

| Topic | Decision |
| --- | --- |
| Visual baseline | [01 · Clara, original desktop PNG](https://ritmo-2027-maquetas.founderz-6886.chatgpt.site/RITMO-2027.png). Preserve its calm, spacious composition. |
| Rejected direction | 02 · Nocturna. Drop the dark base, full-width purple wordmark, acid accents, orbit and ticket sticker. Keep the logo legible and within the layout. |
| Experimentation | Use animation, video and scrolling for surprise. Keep typography, navigation and reading order clear as the artwork moves. |
| Review format | Low-cost static images first. No additional HTML mockups, interactive prototypes or production changes during this phase. Use direct PNG links if sharing is requested. |
| Scope | Start with the homepage. Preserve existing routes and festival information. Inner page redesigns and a separate design system site are outside the current review. |

## Visual reference

![Approved cream desktop mockup with the RIT/MO wordmark at left and the floating landscape at right](https://ritmo-2027-maquetas.founderz-6886.chatgpt.site/RITMO-2027.png)

- Follow [@ritmo_festival](https://www.instagram.com/ritmo_festival/), especially the [first artist announcement](https://www.instagram.com/ritmo_festival/p/DfUFgsZBkkH/). The approved image governs the web composition. Social posts inform the artwork.
- Warm cream paper, subtle grain, black type, generous margins. Use lavender for emphasis. Reserve violet, pink, blue and turquoise for the photographic collage. Keep the fine dot grid and registration marks sparse.
- Small logo and navigation above. Left column with the black wordmark, raised year, dates, venue, line-up and aftermovie controls. Right column with floating rock, trees and translucent vertical strips. Keep ticket access visible and the first artists in a contrasting band below.
- Reference values sampled from the mockup layout: paper `#e5e4df`, ink `#18171a`, lavender `#c9b0ee`, Archivo Variable. Validate on mobile before committing design tokens. The mockup is a visual reference, not a source of production copy or executable UI.

## Scenes and movement

A scene is a full-width composition occupying roughly one visible viewport. Allow extra height when text, zoom or a small screen requires it. One landscape can span multiple scenes. Keep text and controls inside readable margins while artwork can extend beyond either edge.

**Approved motion direction**

- Separate distant texture, woodland, foreground rock and transparent color planes. Move layers at different speeds and let them enter, crop, overlap and leave the frame.
- Let a recognizable fragment cross a section boundary. Preserve its position and scale at the handoff so the visitor can follow it in either scroll direction.
- Explore color filters and blending where natural images overlap. Keep effects off text and controls. Use short festival footage within the landscape. A brief hold can let the background change while the foreground stays readable.

**Proposed storyboard — subject to review**

| Frame | What stays readable | What changes |
| --- | --- | --- |
| 01 · Hero | RIT/MO 2027, 28–29 May, Sierra Elvira, Atarfe, Granada. Ticket access, line-up and aftermovie. | Use Clara as the starting composition. Identify separable layers. |
| 01 → 02 · Mid-scroll | The artist band rises into view. Navigation and purchase remain usable. | The rock lingers across the boundary while trees drift sideways faster. A transparent strip changes the color of the overlap. |
| 02 · Line-up | All announced names and the pending announcements message. | A cropped piece of the same rock frames the names from the edge. Keep names clear of filters. |
| 03 · Festival | A short introduction and access to festival information. | Explore a reveal from the trees into footage, with a still alternative. |
| 04 · Location and gallery | Venue, directions, photos, newsletter, partners and footer. | Return to the wider landscape. Release any pinned elements before the closing content. |

Only the visual direction and motion principles are settled. Scene count, video placement, exact crops, motion timing and mobile composition remain open.

## Delivery sequence

- [x] Select Clara and record the rejected alternative.
- [ ] Review the first transition as stills. Then check the narrow-screen composition and complete the remaining storyboard. For each transition record the outgoing layer, direction, relative speed, overlap and resting position.
- [ ] After storyboard approval, prepare separate artwork layers and confirm footage, usage rights and mobile crops. Prototype the first transition in isolation before extending it across the page.
- [ ] Integrate approved scenes incrementally. Review the existing Lenis, Framer Motion and native scrolling behavior before adding dependencies. Keep tokens in `styles/tokens.css`.
- [ ] Check desktop and touch devices, ES/EN, keyboard focus, anchor navigation, back scroll, zoom, short viewports and reduced motion. Provide a readable static flow without pinning or parallax, prevent horizontal overflow and avoid scroll traps. Check image loading and video playback on mobile.
- [ ] Run `npm run check` for implementation changes. Review the branch in a pull request against `main` when ready. Merge after owner approval. Domain changes and production release are separate decisions.

## Content and handoff

- Verify dates, ticket availability, artists and practical information against current repository data before each review. Use `data/es.json`, `data/en.json`, `data/lineup.json`, `config/links.ts` and the edition notes in [AGENTS.md](../AGENTS.md). Keep both locales and Tickbox access. Avoid unconfirmed schedules, prices and empty artist pages. The existing summary video is from 2025.
- Before working, read this file and check the branch and outstanding changes. Keep the current phase and next review at the top. After each decision, update the affected section and checklist in the same branch. Record what was accepted, rejected or left open and link the selected image. Use Git history for prior states.
- If a new proposal conflicts with an accepted decision, keep it marked as a proposal until the owner confirms the change. Never infer approval from a generated mockup.
