import { compose, elements, leaveLineup, type Poses, type Viewport } from './choreography.ts'
import { createFallback } from './fallback.ts'
import type { Focus, ThreeScene } from './three-renderer.ts'

async function loadImages() {
  const files = new Set(elements.map((layer) => layer.image))
  return Object.fromEntries(
    await Promise.all(
      Array.from(files, async (name) => {
        const img = new Image()
        img.src = `/2027/${name}.webp`
        await img.decode()
        return [name, img] as const
      }),
    ),
  )
}

async function loadScene(onLoss: () => void) {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } }
  if (!window.WebGL2RenderingContext || connection?.saveData) return
  const gl = document.createElement('canvas').getContext('webgl2', {
    alpha: true,
    antialias: false,
    powerPreference: 'low-power',
  })
  if (!gl) return
  const [{ createScene }, images] = await Promise.all([import('./three-renderer.ts'), loadImages()])
  if (!gl.isContextLost()) return createScene(gl, images, onLoss)
}

export function mountStage(root: HTMLElement, invalidate: () => void) {
  let active = true
  let fallback: ReturnType<typeof createFallback> | undefined = createFallback(root)
  let scene: ThreeScene | undefined
  let poses: Poses | undefined

  function restoreFallback() {
    fallback ??= createFallback(root)
    if (poses) fallback.draw(poses)
    scene?.dispose()
    scene = undefined
  }

  async function upgrade() {
    try {
      const next = await loadScene(restoreFallback)
      if (!next) return
      if (!active) return next.dispose()
      scene = next
      invalidate()
    } catch (error) {
      console.warn('Using the lightweight landscape', error)
    }
  }

  function draw(progress: number, focus: Focus, exit: number, viewport: Viewport) {
    poses = compose(progress, viewport)
    if (exit > 0) leaveLineup(poses, exit, viewport)
    if (scene) {
      try {
        scene.draw(poses, viewport, progress, focus)
        // Keep the CSS composition in place until the first WebGL frame exists.
        if (fallback) {
          root.append(scene.canvas)
          fallback.dispose()
          fallback = undefined
        }
      } catch (error) {
        console.warn('Restoring the lightweight landscape', error)
        restoreFallback()
      }
    } else {
      fallback?.draw(poses)
    }
    root.classList.add('ready')
  }

  upgrade()
  return {
    hasPerspective: () => Boolean(scene),
    draw,
    dispose() {
      active = false
      scene?.dispose()
      fallback?.dispose()
      root.classList.remove('ready')
    },
  }
}
