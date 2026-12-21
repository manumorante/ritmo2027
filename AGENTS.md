# RIT/MO Festival 2027

Website for the RIT/MO festival, 2027 edition. Next.js 15 + next-intl (ES/EN) + Tailwind v4. Next.js is required. Follow the [upgrade checklist](docs/engineering.md#upgrade-checklist) to move to the latest stable release once development is authorized. Biome is already configured.

## 2027 redesign

GitHub is the source of truth. Save every design decision, source file, reusable asset and test on `feat/redesign-2027`. Each push to that branch builds a Vercel preview. Keep credentials and temporary build output out of source control. Never leave unique work only in chat or local scratch space.

Read [the current design plan](docs/redesign-2027.md) before redesign work. Follow its current phase. Record each new design requirement, preference, reference or open question in the relevant Markdown section on the design branch, even between reviews. Distinguish owner decisions from proposed treatments. It supersedes the older visual direction and backlog in `specs.md`.

## Engineering and portfolio

Follow the [engineering standards](docs/engineering.md) for code organization, reuse, testing and technical decisions. Before introducing or replacing a library, explain the recommendation and alternatives to the owner, including professional relevance. Record the rationale and status.

Design and test each scene on mobile first. Smooth touch scrolling takes priority over any individual effect. Follow the [mobile performance plan](docs/engineering.md#mobile-performance) and simplify costly effects while preserving the approved transition. Then adapt and verify the desktop composition.

The redesign lives at `/es/2027` and `/en/2027`, next to the current site. Each has its own root layout: `app/[locale]/(redesign)` and `app/[locale]/(site)`. Add new scenes to the [journey](components/sections/journey/index.tsx). The framework upgrade and replacing the current home await approval. Keep the plan and handoff notes in English.

## Skills

- Project skills live in `.claude/skills/`, prefixed `ritmo-`. Check them before doing a task by hand: `ritmo-add-artists` covers the lineup, bios and timetables.
- When a process repeats (same steps a second time), propose turning it into a `ritmo-` skill.

## Run

- `npm install`, then `npm run dev` → http://localhost:3000/es
- Redesign → http://localhost:3000/es/2027
- `npm test` (motion calculations, Node.js 24) · `npm run lint` (Biome) · `npm run check` (Biome + build)

## Typography

Use the type scale in `styles/tokens.css`, never raw Tailwind sizes (`text-2xl md:text-lg`). Each style already switches from mobile to desktop (md+).

- `text-display`: lead statement at the top of a page
- `text-large-title`: page title
- `text-title`: section heading; links of the full-screen mobile menu
- `text-headline`: title of an item (question, card); includes its weight
- `text-body`: reading text
- `text-subhead`: inline navigation, labels
- `text-label`: text of every button (CTA, chips, toggles)
- `text-footnote`: numbers, secondary data

Mobile sizes start from Apple Dynamic Type xxLarge rounded up to the next Tailwind step; when in doubt, the larger size wins. Use as few styles as possible. Not migrated yet: legal/privacy (`.html-content`) and the lineup pages.

## One repo per edition

- Each edition has its own repo (`ritmo2024`, `ritmo2025`, `ritmo2026`, `ritmo2027`), started as a clean copy of the previous one, without its history.
- `ritmofestival.com` points to the current edition in Vercel; the domain switch is done by hand.
- Content from past editions (bus page, 2026 lineup) can be recovered from `manumorante/ritmo2026`.

## Tickets

- The hero (`components/sections/hero.tsx`) shows `tickets.generalOnSale`. The buy button is always shown: Tickbox handles the sale opening.
- Every edition opens with early bird passes, then moves on to general tickets.

## Pending for 2027

- Lineup: first two waves announced, names only (no bio or image, so no artist page link). Add bios and later waves with the `ritmo-add-artists` skill. The home shows "more to be announced" and hides the schedule button until `timetables` has artists.
- Prices not known yet: parking and bus show "por confirmar". Taxi and ALSA prices in `config/pricing.ts` are estimates and stay.
- Bus: confirmed, price and schedule TBC. The bus page was removed; only the FAQ and the accommodation text mention it.
- Still 2026 values, unconfirmed: door times (`config/schedule.ts`), hero video (2025 summary).
