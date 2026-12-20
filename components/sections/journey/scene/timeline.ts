import { clamp, interval, mix, type Viewport } from './choreography.ts'

// Scroll distances are in svh. Keep a short reading pause around each anchor.
export const stops = { lineup: 158, festival: 320, noche: 472 }
export const travel = stops.noche

export function progressAt(units: number) {
  return {
    intro: clamp(units / 148),
    reveal: clamp((units - 168) / 300),
  }
}

// A monotone cubic passes through every value without stopping at it, and never overshoots.
// Equal neighbours produce a hold. Both ends are at rest.
export function trace(times: number[], values: number[], p: number) {
  const last = times.length - 1
  if (p <= times[0]) return values[0]
  if (p >= times[last]) return values[last]
  const secant = (i: number) => (values[i + 1] - values[i]) / (times[i + 1] - times[i])
  const slope = (i: number) => {
    if (i === 0 || i === last) return 0
    const before = secant(i - 1)
    const after = secant(i)
    return before * after <= 0 ? 0 : (2 * before * after) / (before + after)
  }
  const i = times.findIndex((time) => p < time) - 1
  const span = times[i + 1] - times[i]
  const t = (p - times[i]) / span
  const eased = t * t * (3 - 2 * t)
  return (
    mix(values[i], values[i + 1], eased) +
    span * t * (1 - t) * ((1 - t) * slope(i) - t * slope(i + 1))
  )
}

// The angle of the slash comes from the wordmark's 44 × 105 path.
const slope = 44 / 105
type Cut = { left: number; top: number; w: number; h: number }
function cut({ width, height }: Viewport, x: number, y: number, span: number, length: number): Cut {
  return { left: width * x, top: height * y, w: width * span, h: height * length }
}

// The festival cut appears twice: the photograph holds there while the copy is read.
const times = [0, 0.2, 0.46, 0.54, 0.76, 0.98]

// One moving crop of a 3:2 photo. Keep its edges outside the visible aperture.
export function aperture(p: number, viewport: Viewport) {
  const { width, height, portrait } = viewport
  const start = cut(viewport, 0.86, 1.02, 0.075, 0.42)
  const sliver = portrait
    ? cut(viewport, 0.765, 0.62, 0.13, 0.525)
    : cut(viewport, 0.71, 0.65, 0.078, 0.65)
  const festival = portrait
    ? cut(viewport, 0.567, 0.408, 0.362, 0.527)
    : cut(viewport, 0.685, 0.155, 0.213, 0.77)
  const dusk = portrait
    ? cut(viewport, 0.47, 0.165, 0.865, 0.737)
    : cut(viewport, 0.322, 0.094, 0.73, 0.865)
  const full = { left: -1, top: -1, w: width + slope * (height + 2) + 2, h: height + 2 }

  const cuts = [start, sliver, festival, festival, dusk, full]
  const at = (key: keyof Cut) =>
    trace(
      times,
      cuts.map((frame) => frame[key]),
      p,
    )
  const left = at('left')
  const top = at('top')
  const w = at('w')
  const h = at('h')
  const bottomLeft = left - slope * h
  const right = left + w
  const bottom = top + h

  const open = interval(0.53, 0.98, p)
  const photoHeight = Math.max(
    h * 1.14,
    Math.min(width, w + slope * h) / 1.5,
    portrait ? 0 : width * 0.68,
  )
  const photoWidth = photoHeight * 1.5
  const targetX = mix(left + w / 2 - slope * h * 0.72, width * (portrait ? 0.48 : 0.59), open)
  const photoX = Math.min(
    Math.max(0, bottomLeft),
    Math.max(Math.min(width, right) - photoWidth, targetX - photoWidth * 0.413),
  )
  const photoY = top - (photoHeight - h) * mix(0.52, 0.98, open)
  return { left, top, right, bottom, bottomLeft, photoX, photoY, photoWidth }
}
