import { elements, type Poses } from './choreography.ts'

// Preserve the same staging if WebGL is unavailable or the context is lost.
export function createFallback(root: HTMLElement) {
  const container = document.createElement('div')
  container.className = 'fallback'
  const images = elements.map(({ id, image, ratio, cell }) => {
    const node = document.createElement('i')
    node.style.backgroundImage = `url("/2027/${image}.webp")`
    node.style.width = '360px'
    node.style.height = `${360 * ratio}px`
    if (cell !== undefined) {
      node.style.backgroundSize = '200% 200%'
      node.style.backgroundPosition = `${(cell % 2) * 100}% ${Math.floor(cell / 2) * 100}%`
    }
    container.append(node)
    return { id, node }
  })
  root.append(container)
  return {
    draw(poses: Poses) {
      for (const { id, node } of images) {
        const { x, y, width, turn, opacity } = poses[id]
        node.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) rotate(${turn}rad) scale(${width / 360})`
        node.style.opacity = String(opacity)
      }
    },
    dispose() {
      container.remove()
    },
  }
}
