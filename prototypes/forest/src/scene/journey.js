import { clamp, interval, mix } from './choreography.js'

// Scroll distances are in svh. Keep a short reading pause around each anchor.
export const stops = { lineup: 158, festival: 320, noche: 472 }
export function progressAt(units) {
  return {
    intro: clamp(units / 148),
    reveal: clamp((units - 168) / 300),
  }
}

// The angle of the slash comes from the wordmark's 44 × 105 path.
const slope = 44 / 105
function cut({ width, height }, x, y, span, length) {
  const left = width * x
  const top = height * y
  const w = width * span
  const h = height * length
  return { left, top, w, h }
}

// One moving crop of a 3:2 photo. Keep its edges outside the visible aperture.
export function aperture(p, viewport) {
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

  const [a, b, t] =
    p < 0.2
      ? [start, sliver, interval(0, 0.2, p)]
      : p < 0.54
        ? [sliver, festival, interval(0.2, 0.46, p)]
        : p < 0.76
          ? [festival, dusk, interval(0.54, 0.76, p)]
          : [dusk, full, interval(0.76, 0.98, p)]
  const left = mix(a.left, b.left, t)
  const top = mix(a.top, b.top, t)
  const w = mix(a.w, b.w, t)
  const h = mix(a.h, b.h, t)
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
