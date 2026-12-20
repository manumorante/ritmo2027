import assert from 'node:assert/strict'
import { test } from 'node:test'
import { compose, elements, interval } from '../src/scene/choreography.js'
import { petalGeometry } from '../src/scene/three-renderer.js'

test('scroll intervals have stable endpoints', () => {
  assert.equal(interval(0.1, 0.9, 0), 0)
  assert.equal(interval(0.1, 0.9, 0.5), 0.5)
  assert.equal(interval(0.1, 0.9, 1), 1)
})

test('the starting landscape dissolves as the new artwork enters', () => {
  const sizes = [
    [1440, 900],
    [390, 844],
    [360, 640],
    [768, 1024],
    [844, 390],
    [1920, 1080],
  ]
  for (const [width, height] of sizes) {
    const viewport = { width, height, portrait: width <= height }
    const start = compose(0, viewport)
    assert.equal(start.woods.opacity, 1)
    assert.equal(start.woods.y - start.woods.width / 2 > 0, true)
    assert.ok(start.woods.y + start.woods.width / 2 < height * 0.9)
    for (const element of elements.slice(1)) assert.equal(start[element.id].opacity, 0)
    const end = compose(1, viewport)
    assert.equal(end.woods.opacity, 0)
    assert.equal(end.pine.opacity, 1)
    assert.equal(end.bloom.opacity, 1)
    assert.ok(end.bloom.x < end.pine.x)
    const forward = Array.from({ length: 101 }, (_, i) => compose(i / 100, viewport))
    for (let i = 100; i >= 0; i--) {
      const current = compose(i / 100, viewport)
      assert.deepEqual(current, forward[i])
      for (const { id } of elements) {
        assert.ok(Object.values(current[id]).every(Number.isFinite))
        assert.ok(current[id].opacity >= 0 && current[id].opacity <= 1)
      }
    }
  }
})

test('each curved petal samples only its own atlas cell', () => {
  for (const cell of [0, 1, 2, 3]) {
    const geometry = petalGeometry(cell)
    const { uv, position } = geometry.attributes
    const z = []
    for (let i = 0; i < uv.count; i++) {
      const u = uv.getX(i) * 2 - (cell % 2)
      const v = uv.getY(i) * 2 - (1 - Math.floor(cell / 2))
      assert.ok(u >= 0 && u <= 1 && v >= 0 && v <= 1)
      z.push(position.getZ(i))
    }
    assert.ok(Math.max(...z) - Math.min(...z) > 0.1)
    geometry.dispose()
  }
})
