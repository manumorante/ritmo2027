import assert from 'node:assert/strict'
import { test } from 'node:test'
import { compose, leaveLineup } from './choreography.ts'
import { aperture, progressAt, stops, trace, travel } from './timeline.ts'

const sizes = [
  [320, 568],
  [360, 640],
  [390, 844],
  [430, 932],
  [768, 1024],
  [844, 390],
  [1440, 900],
  [1920, 1080],
  [2560, 1080],
]
const mobile = { width: 390, height: 844, portrait: true }
test('each anchor stops with time to read, including the original line-up', () => {
  assert.deepEqual(progressAt(0), { intro: 0, reveal: 0 })
  assert.deepEqual(progressAt(148), { intro: 1, reveal: 0 })
  assert.equal(progressAt(74).intro, 0.5)
  for (const delta of [-5, 0, 5]) {
    assert.deepEqual(progressAt(stops.lineup + delta), { intro: 1, reveal: 0 })
    const t = progressAt(stops.festival + delta).reveal
    assert.deepEqual(aperture(t, mobile), aperture(0.5, mobile))
    assert.deepEqual(aperture(progressAt(stops.noche + delta).reveal, mobile), aperture(1, mobile))
  }
})

test('the mobile slash follows storyboard 06, 07 and 08 within one pixel', () => {
  for (const [p, x, y, w, h] of [
    [0.2, 299, 523, 51, 443],
    [0.5, 221, 344, 141, 445],
    [0.76, 183, 139, 337, 622],
  ]) {
    const frame = aperture(p, mobile)
    for (const [actual, expected] of [
      [frame.left, x],
      [frame.top, y],
      [frame.right - frame.left, w],
      [frame.bottom - frame.top, h],
    ]) {
      assert.ok(Math.abs(actual - expected) < 1)
    }
  }
})

test('no jumps or uncovered pixels in the moving photograph, forward and reverse', () => {
  for (const [width, height] of sizes) {
    const viewport = { width, height, portrait: width <= height }
    const frames = Array.from({ length: 501 }, (_, i) => aperture(i / 500, viewport))
    const last = frames[500]
    assert.ok(last.left <= 0 && last.right + last.bottomLeft - last.left >= width)
    assert.ok(last.top <= 0 && last.bottom >= height)
    for (let i = 500; i >= 0; i--) {
      const frame = aperture(i / 500, viewport)
      assert.deepEqual(frame, frames[i])
      const { top, right, bottom, bottomLeft, photoX, photoY, photoWidth } = frame
      const epsilon = 1e-6
      assert.ok(photoX <= Math.max(0, bottomLeft) + epsilon)
      assert.ok(photoX + photoWidth + epsilon >= Math.min(right, width))
      assert.ok(photoY <= top && photoY + photoWidth / 1.5 + epsilon >= bottom)
      if (i)
        for (const key of Object.keys(frame) as (keyof typeof frame)[]) {
          assert.ok(Math.abs(frame[key] - frames[i - 1][key]) < 0.03 * Math.max(width, height), key)
        }
    }
  }
})
test('the old scene is invisible before suspending Three.js', () => {
  for (const [width, height] of sizes) {
    const viewport = { width, height, portrait: width <= height }
    const layers = compose(1, viewport)
    leaveLineup(layers, 0, viewport)
    assert.deepEqual(layers, compose(1, viewport))
    leaveLineup(layers, 0.45, viewport)
    for (const layer of Object.values(layers)) assert.equal(layer.opacity, 0)
  }
})

test('the photograph only rests at the line-up, the festival copy and the night', () => {
  for (const [width, height] of sizes) {
    const viewport = { width, height, portrait: width <= height }
    const at = (units: number) => aperture(progressAt(units).reveal, viewport)
    for (let units = 174; units < travel - 12; units++) {
      const reading = units > stops.festival - 20 && units < stops.festival + 14
      if (reading) continue
      const a = at(units)
      const b = at(units + 1)
      const moved = Math.max(
        Math.abs(b.left - a.left) / width,
        Math.abs(b.top - a.top) / height,
        Math.abs(b.right - a.right) / width,
        Math.abs(b.bottom - a.bottom) / height,
      )
      assert.ok(moved > 0.0005, `${width}x${height} stalls at ${units}svh (${moved})`)
    }
  }
})

test('a traced value reaches every keyframe, holds between equal ones and never overshoots', () => {
  const times = [0, 1, 2, 3, 4]
  const values = [0, 4, 5, 5, 20]
  times.forEach((time, i) => {
    assert.equal(trace(times, values, time), values[i])
  })
  for (let t = 0, previous = 0; t <= 4; t += 0.01) {
    const value = trace(times, values, t)
    assert.ok(value >= previous - 1e-9 && value <= 20)
    if (t >= 2 && t <= 3) assert.equal(value, 5)
    previous = value
  }
})
