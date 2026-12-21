# RIT/MO 2027 · Website redesign

**Phase — design exploration.** Manu approved the first transition's movement pattern after trying an interactive study on mobile. Desktop review, final compositions, timing and performance validation remain open. Work on `feat/redesign-2027` in `manumorante/ritmo2027`. The redesign runs in Next.js at `/es/2027` and `/en/2027`, hidden from search engines, while the current site keeps its routes.

**Visual direction approved — [mobile frames 06–09](storyboard/mobile/README.md).** Manu approved the look of the four stills from the line-up to the night scene. No further owner feedback is needed on this batch.

**Current review — simplified hero, at `/es/2027`.** Review the crop of the island, the size of the text block and whether the merged date reads well. Next, at Manu's request: make the island move smoothly in a single direction, then split it into at least a purple and a blue part. [Handoff](handoffs/2026-12-20-island-image-handoff.md).

**Also open — line-up to night, at `/es/2027#lineup`.** Review when the audience appears and how long the festival text stays readable. The earlier motion approval stands. The team owns [performance measurements](engineering.md#mobile-performance). Identify what changed and what feedback is needed with each new preview.

## Decisions from the design review

| Topic | Decision |
| --- | --- |
| Visual baseline | [01 · Clara, original desktop PNG](storyboard/01-clara.png). Preserve its calm, spacious composition. |
| Rejected direction | 02 · Nocturna. Drop the dark base, full-width purple wordmark, acid accents, orbit and ticket sticker. Keep the logo legible and within the layout. |
| Hero | Clear and very elegant. Nothing repeats: the wordmark lives only in the header, ticket access only in its button and the aftermovie only in the night scene. The island is large and bleeds off the frame. The year, dates, venue and line-up button stay small. No coordinates, registration marks or moving band of artist names. |
| Performance first | Keep only what is needed. An effect stays when what it adds is worth what it costs to run. When in doubt, remove it. Artwork responds to scroll only, never to the mouse position. [How to apply it](engineering.md#mobile-performance). |
| Experimentation | Use animation, video and scrolling for surprise. Keep typography, navigation and reading order clear as the artwork moves. |
| Review format | Begin with inexpensive stills. Evaluate movement on the redesign route. Share previews publicly without a password, separate from the festival site. Vercel previews ask for a login until Deployment Protection is turned off in the project settings. |
| 3D direction | Use established Three.js features from the first study. Plan for more 3D artwork later. Prioritize smooth scrolling, reusable modules and a clear handoff to a Next.js team. |
| Mobile first | Design each scene for touch first. Preserve fluid scrolling even when that means replacing an animation. Adapt framing, scale and movement for desktop. |
| Scope | Start with the homepage. Preserve existing routes and festival information. Inner page redesigns and a separate design system site are outside the current review. |

## Visual reference

![Selected cream visual reference with the RIT/MO wordmark at left and the floating landscape at right](storyboard/01-clara.png)

- Follow [@ritmo_festival](https://www.instagram.com/ritmo_festival/), especially the [first artist announcement](https://www.instagram.com/ritmo_festival/p/DfUFgsZBkkH/). Use the image to guide the mood and hierarchy. Test the composition. Social posts inform the artwork.
- Warm, flat cream paper, black type, generous margins. Use lavender for emphasis. Reserve violet, pink, blue and turquoise for the photographic collage. Keep the fine dot grid sparse.
- For the opening frame only, keep a small logo and navigation above. An abstract mass of recolored nature photography with translucent vertical strips bleeds off the right and bottom edges. Keep ticket access visible in the header. The artists wait for their own scene.
- Proposed hero text: one block holding the date with its year, the venue and the line-up button. Bottom left on desktop, under the header on mobile.
- Reference values sampled from the mockup layout: paper `#e5e4df`, ink `#18171a`, lavender `#c9b0ee`, Archivo Variable. Validate on mobile before committing design tokens. The mockup is a visual reference, not a source of production copy or executable UI.

## Scenes and movement

A scene is a full-width composition occupying roughly one visible viewport. Allow extra height when text, zoom or a small screen requires it. One landscape can span multiple scenes. Keep text and controls inside readable margins while artwork can extend beyond either edge.

### Evolving nature collage

The owner wants one strong opening mass that gradually dissolves. Introduce other unexpected natural forms, crops and color combinations throughout the page. A rocky outline is one possible texture. Avoid treating a rock as a permanent object or repeating the same silhouette in every scene. Tie scenes together through color, scale, translucent planes and fragments of the outgoing image. The choice of motifs remains open.

### Composition across scenes

**Owner decision.** Each scene has its own visual identity. Introduce new imagery while carrying recognizable pieces across the boundary. Recompose the entire viewport. The opening text-left, image-right arrangement is specific to Clara. Avoid a repeating split layout, including one that just alternates sides.

- For each handoff, name what stays, what dissolves and what arrives. Allow the incoming image to appear before the old one leaves. The same fragment can change scale, crop or focus.
- Vary the reading position, negative space and visual weight. Combine large edge crops with smaller floating details at different heights and depths. Use a field of color or an oversized, barely recognizable blurred image behind the content when it helps establish the scene.
- Give layers distinct scroll travel. Protect the text and navigation throughout the transition, including between frames. Recompose for mobile. Avoid imposing the centered line-up treatment on the next scene.

### Color and contrast

**Owner decision.** Keep most scenes light and introduce a darker scene for contrast. Combine a deep color field with background photography, natural textures and translucent layers. Let some areas show the color clearly and others reveal the image. Keep the cream opening and the black logo. Maintain readable text, navigation and ticket controls throughout the change.

### Motion direction

**Approved on mobile.** Keep the gradual overlap between scenes. New elements arrive while earlier ones recede, and a recognizable fragment connects the two compositions. Vary depth, speed, focus and color from scene to scene. A broad color shift can carry a transition when moving many individual pieces costs too much on a phone.

**Design goal.** Make the landscape feel expansive and the movement feel effortless. Build visual impact through depth, scale and continuity across scenes. Keep individual gestures subtle, with smooth changes of speed and quiet moments for reading.

- Use scroll-linked parallax. Let the distant woodland travel slowly while a closer branch or petal moves farther over the same scroll distance. Keep the main subject easy to follow as the layers separate.
- Use selective soft focus to suggest depth. For example, a nearby branch can pass slightly out of focus while the tree behind it stays sharp. Keep type, dates, artist names, navigation and ticket controls sharp throughout.
- Review each transition at slow and fast scroll speeds and in reverse. Check whether the eye reaches the next focal point naturally. Simplify competing effects and preserve the same hierarchy in the reduced-motion version.

### Motion references

Draw on existing work as each scene is explored. Add verified examples here over time, separate from the Instagram references for still artwork. For each, record the source link, exact section or timestamp, observed behavior and the RIT/MO scene where it could help. Mark the adaptation as proposed until reviewed.

| Existing pattern | Evidence | Proposed application |
| --- | --- | --- |
| Multiplane parallax | [Firewatch landing page](https://www.firewatchgame.com/) · opening landscape. The page markup separates nine layers with different speed values and includes a static alternative. | Keep the distant woodland slow and move the nearer cutouts farther. Keep a composed still for reduced motion. |
| Independent scroll rates | [GSAP ScrollSmoother](https://gsap.com/docs/v3/Plugins/ScrollSmoother/) · effects examples. The documented speed settings allow some elements to travel less than the page and others more. | Vary petal travel around the names. Keep the names in normal reading order. This reference leaves library selection open. |

These patterns were checked against the source markup and documentation. Assess focus changes, relative speeds and reverse scroll in the motion studies.

**Scene ideas to test**

- Separate distant texture, woodland, foreground cutouts and transparent color planes. Move layers at different speeds and let them enter, crop, overlap and leave the frame.
- Let a recognizable fragment cross a section boundary. Preserve its position and scale at the handoff so the visitor can follow it in either scroll direction.
- Explore color filters and blending where natural images overlap. Keep effects off text and controls. Use short festival footage within the landscape. A brief hold can let the background change while the foreground stays readable.

### Required artwork for motion

The [source PNGs](storyboard/README.md#working-artwork) separate the woodland, pine, poppy and petals. The [new canopy](storyboard/layers/canopy.png) sits behind a separate archive photograph. The opening woodland still moves as one image. Prepare only the additional layers needed for the next preview.

- Use the selected frame to match grain, light, perspective, scale and palette. Generate a continuous background, distant woodland, individual foreground trees (especially the solitary pine), flowers and other vegetation separately. Keep translucent color planes, masks, dot grid and type independent.
- Give moving cutouts clean transparency. Complete any parts hidden behind neighboring layers. Extend the background and every moving edge beyond the viewport by the full planned travel distance, including mobile crops.
- Keep a shared alignment reference and document each layer’s source, prompt or reference, resting position, depth, movement range and reuse across scenes. Preserve neutral masters so filters and blending remain adjustable.
- Reassemble the chosen composition, then test extreme offsets and reverse scroll for gaps, seams and unwanted overlaps. Reuse the same objects between frames to avoid flicker or changes in shape.

## Design reviews

Proposed scope — eight reviews with stills and two motion studies. One slide shows one viewport at a specific scroll position. Several slides may describe one scene. The night transition now uses four frames. Numbers from 10 onward are provisional.

| Review | Slides or clips | What to show | Decision to record |
| --- | --- | --- | --- |
| 1 · Hero | 01–02 | Clara and an alternative with the landscape entering from the right edge. Keep the logo inside the margins. | Which composition, crop and text hierarchy should start the scroll? |
| 2 · Hero to line-up | 03–05 | First movement, overlap and resting line-up. Fade the opening mass as a pine branch passes and an oversized poppy enters. | Does the change in scale feel connected while the names stay readable? |
| 3 · Festival and night | 06–09 | Exit the line-up, reveal the festival through the slash, expand the photo and hold on the night scene. | Does the shift to dark feel continuous? When should the visitor see the video control? |
| 4 · Location and closing | 10–12 | Return to daylight at Sierra Elvira. Explore directions, practical information, a gallery and the closing view with newsletter, partners and footer. | Where does the parallax end and ordinary reading resume? |
| 5 · Navigation and tickets | 13–14 | Open navigation over a scene and the ticket entry point with real sale information. | Are the routes, language switch and purchase action clear? |
| 6 · Mobile continuity | 15–18 | Review the mobile compositions from earlier rounds together. Check the hero, full artist list, video poster and location on short screens. | Which layers stay, which simplify and where can content exceed one screen? |
| 7 · Motion | A–B | Two short rendered previews using independent layers aligned to the reviewed stills. A explores a change of focus into the line-up. B explores a reveal of festival footage through the artwork. | Review relative speeds, pauses, selective focus, blending and reverse scroll. Compare with the reduced-motion stills. |
| 8 · Whole journey | Selected frames and clips | Replay the sequence in order on desktop and mobile. Include revisions and remaining gaps. | Ask the owner to approve the complete design and explicitly authorize implementation. |

### Review rules

- Lead with a concrete visual proposal. Invite feedback in plain language without deadlines, forced choices or asking the owner to specify a timeline. Send one small batch at a time. Reuse existing images. Get feedback before spending time on the next batch. Add intermediate frames or alternatives wherever a decision remains unclear.
- Start with stills. Review timing on the redesign route or with a short clip. Use the existing 2025 footage only as a labelled placeholder.
- For each handoff, capture the moving layer, direction, relative speed, focus, overlap, resting position and reduced-motion behavior. Follow the layer in both scroll directions.
- Record each review below with the asset links, owner feedback, requested changes and open questions. An accepted frame resolves only that frame. Keep the next review at the top current.

### Review log

| Item | Status | Outcome |
| --- | --- | --- |
| Visual reference | Selected | Clara sets the mood. Nocturna rejected. Composition remains open. |
| 1 · Hero | Awaiting feedback | Manu found the first version overloaded and repetitive, and asked for a larger island cut by the frame, close to [02 · Full bleed](storyboard/02-full-bleed.png). The simplified version runs at `/es/2027`. The island is enlarged from the current 1254 px master, so new artwork needs more resolution and a longer right side. |
| 2 · Hero to line-up | Composition open | Distinct connected scenes confirmed. The fixed split is rejected. [03B–05B](storyboard/README.md#current-proposal) propose staggered names, drifting petals, a color field and shifts of focus. |
| 2 · Interactive study | Movement pattern approved on mobile | Manu endorsed the way elements enter and leave across the transition. He requested more scenes and elements, a darker photographic scene and mobile-first performance. |
| 3 · Festival and night | Visual direction approved | Manu approved the aesthetic of [06–09](storyboard/mobile/README.md), including the photographic reveal and the darker scene. The [working scenes](../components/sections/journey/index.tsx) are ready for motion review. |
| 3 · Scroll feel | Settled | Manu tuned how far the scene trails the native scroll: a [short delay without overshoot](../components/sections/journey/journey-motion.tsx). [Rationale](engineering.md#scroll-smoothing--framer-motion-on-native-scroll). |
| Reviews 4–8 | Pending | Reuse the first transition for motion A. Review B, the full sequence and production scope separately. |

## Development after design approval

The repository doubles as a developer portfolio. Follow the [engineering standards and library decisions](engineering.md). Use the approved motion studies to identify the simplest maintainable approach and explain its professional value before selecting dependencies.

- [ ] Keep Next.js. Complete the [stable framework upgrade and dependency cleanup](engineering.md#upgrade-checklist) separately from scene implementation. Verify the existing Biome setup.
- [ ] Confirm production layers, footage, usage rights and mobile crops. Check every scene on physical devices.
- [ ] Integrate approved scenes incrementally. Review the existing Lenis, Framer Motion and native scrolling behavior before adding dependencies. Keep tokens in `styles/tokens.css` and move the redesign's hand-written `font-size` values to its type scale.
- [ ] Read festival facts from the edition data. The hero hard-codes the date, `journey.dates` repeats it in ES and EN, and `journey.firstWave` still reads "first wave" now that the second is announced.
- [ ] Check desktop and touch devices, ES/EN, keyboard focus, anchor navigation, back scroll, zoom, short viewports and reduced motion. Provide a readable static flow without pinning or parallax, prevent horizontal overflow and avoid scroll traps. Check image loading and video playback on mobile.
- [ ] Run `npm run check` for implementation changes. Review the branch in a pull request against `main` when ready. Merge after owner approval. Domain changes and production release are separate decisions.

## Content and handoff

- Verify dates, ticket availability, artists and practical information against current repository data before each review. Use `data/es.json`, `data/en.json`, `data/lineup.json`, `config/links.ts` and the edition notes in [AGENTS.md](../AGENTS.md). Keep both locales and Tickbox access. Avoid unconfirmed schedules, prices and empty artist pages. The existing summary video is from 2025.
- Before working, read this file and check the branch and outstanding changes. Keep the current phase and next review at the top. After each decision, update the affected section and review log in the same branch. Record what was accepted, rejected or left open and link the selected image. Use Git history for prior states.
- If a new proposal conflicts with an accepted decision, keep it marked as a proposal until the owner confirms the change. Never infer approval from a generated mockup.
