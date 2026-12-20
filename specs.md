# RIT/MO Redesign Specs

> Historical design notes. The [2027 redesign plan](docs/redesign-2027.md) supersedes this visual direction and task list. The status and routes below describe the earlier design work.

## Product Direction
- Redesign the site with a strict visual split:
  - **Home**: bold Brutalist Poster direction.
  - **Inner pages**: clean Contemporary Editorial direction.

## Design System Principles
- Keep one source of truth through Tailwind v4 CSS-first tokens (`@theme`).
- Use semantic and reusable component patterns; avoid per-page styling drift.
- Keep the DS documentation shell neutral and portable (white/gray, no brand styling in layout).
- Keep implementation practical and incremental; validate each phase before scaling.

## DS Route and Isolation
- Public DS route: `/{locale}/ds`.
- DS runs in an isolated route group: `app/(ds)/...`.
- DS must not depend on main site layout/styling (`app/[locale]/globals.css`).
- DS can import shared token definitions needed for rendering previews.

## Tailwind v4 Rules (Confirmed)
- Use `@theme` for tokens (no duplicate parallel token systems).
- Use standard namespaces (`--color-*`, `--radius-*`, `--spacing`, etc.).
- DS currently loads Tailwind core layers needed for documentation previews:
  - `tailwindcss/theme.css`
  - `tailwindcss/utilities.css`
- Keep DS neutral and avoid unnecessary global side effects.

## Current Status
- Completed:
  1. Isolated DS shell and public route.
  2. Color token showcase.
  3. Typography scale showcase.
  4. Spacing showcase (utility-driven preview).
  5. Foundation compact sections:
     - Radius
     - Border
     - Elevation
  6. Initial button foundation showcase (core variants/sizes/disabled).

## Confirmed Decisions (Pending Implementation)
- Do not reuse the current visual design for the new experience.
- Keep `poster-v1` as the visual lab baseline before full home integration.
- Home must remain visually stronger than inner pages (hero-first manifesto behavior).
- Inner pages must stay clean but distinctive (Contemporary Editorial, not generic).
- Integrate redesign incrementally to avoid production regressions.
- Keep DS as a long-term reference page (not a temporary sandbox).
- Avoid adding complex DS navigation until foundations and first components are stable.
- Use branch + PR workflow for redesign changes before merging into `main`.

## Visual Documentation Rules for `/ds`
- Keep page compact; avoid tall, verbose docs blocks.
- Keep typography as readable rows.
- Show non-typography foundations in compact card grids when possible.
- No complex side navigation for now.

## Next Steps
1. Add foundation previews for Inputs/Labels.
2. Add foundation previews for Cards/Surfaces.
3. Define first production-ready component API from current DS samples (Button, Input, Card).
4. Start extracting reusable UI primitives from DS into production components.
5. Migrate pages in order:
   - Home composition from poster lab
   - Inner pages in batches (`about`, `location`, `tickets` first)

## Constraints
- All code/docs/files in English.
- Keep accessibility defaults in every component (focus-visible, contrast, semantics).
- Avoid hardcoded visual values inside feature pages; consume tokens and component variants.
