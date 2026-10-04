# RIT/MO Festival 2027

Website for the RIT/MO festival, 2027 edition. Next.js 15 + next-intl (ES/EN) + Tailwind v4.

## Run

- `npm install`, then `npm run dev` → http://localhost:3000/es
- `npm run lint` (Biome) · `npm run check` (Biome + build)

## One repo per edition

- Each edition has its own repo (`ritmo2024`, `ritmo2025`, `ritmo2026`, `ritmo2027`), started as a clean copy of the previous one, without its history.
- `ritmofestival.com` points to the current edition in Vercel; the domain switch is done by hand.
- Content from past editions (bus page, 2026 lineup) can be recovered from `manumorante/ritmo2026`.

## Pre-launch mode (current state)

Only the confirmed facts are live: the dates (28–29 May 2027) and the first early bird passes.

- `config/site.ts` → `fullSiteEnabled = false` hides inner pages (404), menu links except Tickets, home sections and partners. Set it to `true` once 2027 info is ready.
- The hero (`components/sections/hero.tsx`) shows `tickets.earlyBirdSoon` until the sale date, then `tickets.earlyBird` with the buy button.
- Every edition opens with early bird passes: when that period ends, the hero goes back to `about.slogan`.

## Pending for 2027

- New ticket link: `tickets` and `ticketsEmbed` in `config/links.ts` still point to the 2026 event (50743).
- Lineup: `data/lineup.json` is empty, so the lineup and artist routes return 404. Add artists with the `add-artists` skill.
- Still 2026 values, unconfirmed: door times (`config/schedule.ts`), parking price (`config/pricing.ts`), hero video (2025 summary).
- Bus: no info yet. The bus page was removed and its FAQ says it is not confirmed.
