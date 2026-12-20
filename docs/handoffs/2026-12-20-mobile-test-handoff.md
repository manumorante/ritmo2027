# Handoff · Test the redesign on a phone

**Goal.** Manu tries `/es/2027` on a real phone and settles how the scroll feels. Nothing has been checked on a physical device yet.

**State.** Branch `feat/redesign-2027`, pushed up to `7dc2f8b`. The redesign runs in Next.js beside the current site. The earlier prototype and its GitHub Pages site are gone.

## Read first

- [Design plan](../redesign-2027.md): current review at the top, review log below.
- [Engineering standards](../engineering.md): "Mobile performance" lists what is pending on real phones. "Scroll smoothing" explains why there is no Lenis here.

## Set up the test

1. `npm run dev` at the repository root.
2. Phone on the same Wi-Fi: open the "Network" address from the terminal, plus `/es/2027`.

The dev server is fine for judging feel, but not performance. For that, use `npm run build && npm start`, or the Vercel preview of the branch, which asks for a login.

## What Manu decides

`follow` in [journey-motion.tsx](../../components/sections/journey/journey-motion.tsx), marked `TODO(human)`. He tunes it himself:

- `visualDuration`, now 0.35 s: the delay. Around 0.2 feels more direct, around 0.6 floats.
- `bounce`, now 0: above 0 the scene overshoots and comes back.
- Leave `restDelta` and `restSpeed` small. Larger values end each glide with a visible snap.

Try a slow drag, a fast swipe and a sudden reversal. Then check when the audience appears and whether the festival text stays readable long enough.

## If something feels wrong

| Symptom | Where to look |
| --- | --- |
| Too stiff or too floaty | `follow`, above |
| The photograph stalls or rushes | Pose times in [timeline.ts](../../components/sections/journey/scene/timeline.ts). `npm test` guards against stalls. |
| Dropped frames | [three-renderer.ts](../../components/sections/journey/scene/three-renderer.ts) (pixel caps), the blurs in [art.css](../../styles/redesign/art.css) and the `clip-path` in [festival.ts](../../components/sections/journey/scene/festival.ts). Measure before simplifying. |
| Jump or flicker when the browser bar hides | `layout()` in [mount.ts](../../components/sections/journey/scene/mount.ts). The automated check for this went away with the prototype. |

Layer positions were compared with the prototype at 390 × 844 and 1440 × 900 and matched, except the photograph between poses, which changed on purpose. Reduced motion was only simulated.

## When it is settled

Remove the `TODO(human)` comment, record the outcome in the review log ("3 · Scroll feel") and delete this file.

## Suggested skills

- `systematic-debugging` for any stutter, jump or flicker seen on the phone.
- `verification-before-completion` before calling a fix done. Feel and fluidity are Manu's to confirm.
- `tutor` only if Manu asks to learn how the spring or the scene works.
