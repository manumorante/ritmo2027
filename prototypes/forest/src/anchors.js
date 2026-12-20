import { clamp, interval, mix } from './scene/choreography.js'
import { stops } from './scene/journey.js'

// During pinning the URL targets must be in the scroll track, outside the sticky stage.
export function positionStops(main) {
  const anchors = [...main.querySelectorAll('.stop')].map((node) => ({
    node,
    section: node.nextElementSibling,
  }))
  main.style.setProperty('--travel', `${stops.noche}svh`)
  for (const { node } of anchors) {
    node.style.top = `${stops[node.id]}svh`
    main.append(node)
  }
  return () => {
    main.style.removeProperty('--travel')
    for (const { node, section } of anchors) {
      node.style.removeProperty('top')
      section.before(node)
    }
  }
}

export function mountAnchors(reducedMotion) {
  const events = new AbortController()
  const { signal } = events
  const targets = new Map(
    [...document.querySelectorAll('.stop')].map((node) => [
      `#${node.id}`,
      { node, section: node.nextElementSibling },
    ]),
  )
  targets.set('#inicio', {
    node: document.querySelector('main'),
    section: document.querySelector('.brand'),
  })
  let animation
  function cancel() {
    cancelAnimationFrame(animation)
  }
  for (const name of ['wheel', 'touchstart', 'keydown', 'pointerdown'])
    window.addEventListener(name, cancel, { signal, passive: true })
  reducedMotion.addEventListener('change', cancel, { signal })
  document.addEventListener(
    'click',
    (event) => {
      const link = event.target.closest('a[href^="#"]')
      const target = targets.get(link?.hash)
      if (!target || event.ctrlKey || event.metaKey || event.shiftKey) return
      event.preventDefault()
      cancel()
      const from = window.scrollY
      const to = from + target.node.getBoundingClientRect().top
      const start = performance.now()
      const duration = reducedMotion.matches
        ? 0
        : Math.min(2900, Math.max(350, (Math.abs(to - from) / window.innerHeight) * 1320))
      function step(now) {
        const t = duration ? clamp((now - start) / duration) : 1
        window.scrollTo(0, mix(from, to, interval(0, 1, t)))
        if (t < 1) animation = requestAnimationFrame(step)
        else target.section.focus({ preventScroll: true })
      }
      animation = requestAnimationFrame(step)
    },
    { signal },
  )
  return () => {
    events.abort()
    cancel()
  }
}
