import { compose, elements, leaveLineup } from './choreography.js'
import { createFallback } from './fallback.js'

async function loadImages() {
  const files = new Set(elements.map((layer) => layer.image))
  return Object.fromEntries(
    await Promise.all(
      Array.from(files, async (name) => {
        const img = new Image()
        img.src = `./assets/${name}.webp`
        await img.decode()
        return [name, img]
      }),
    ),
  )
}

export function mountStage(root, invalidate) {
  let active = true
  let renderer = createFallback(root)
  let viewport
  function fallback() {
    if (!active) return
    renderer.dispose()
    renderer = createFallback(root)
    invalidate()
  }
  async function upgrade() {
    if (!window.WebGL2RenderingContext || navigator.connection?.saveData) return
    try {
      // Probe the actual context before downloading the optional renderer.
      const gl = document.createElement('canvas').getContext('webgl2', {
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
      })
      if (!gl) return
      const [{ createScene }, images] = await Promise.all([
        import('./three-renderer.js'),
        loadImages(),
      ])
      if (!active) return
      const next = createScene(root, gl, images, fallback)
      renderer.dispose()
      renderer = next
      if (viewport) renderer.resize(viewport)
      invalidate()
    } catch (error) {
      console.warn('Using the lightweight landscape', error)
      fallback()
    }
  }
  upgrade()
  return {
    resize(size) {
      viewport = size
      renderer.resize?.(size)
    },
    hasPerspective: () => Boolean(renderer.resize),
    draw(progress, focus, exit) {
      const poses = compose(progress, viewport)
      if (exit > 0) leaveLineup(poses, exit, viewport)
      renderer.draw(poses, viewport, progress, focus)
      root.classList.add('ready')
    },
    dispose() {
      active = false
      renderer.dispose()
      root.classList.remove('ready')
    },
  }
}
