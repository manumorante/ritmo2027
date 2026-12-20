import { clamp, interval, mix } from './scene/choreography.js'
import { mountStage } from './scene/stage.js'

const moveY = (node, y) => {
  node.style.transform = `translate3d(0,${y}px,0)`
}

export function mountScroll(main) {
  const events = new AbortController()
  const { signal } = events
  const get = (selector) => main.querySelector(selector)
  const stage = get('.stage')
  const hero = get('.hero')
  const lineup = get('.lineup')
  const ribbon = get('.ribbon')
  const wash = get('.wash')
  const ghost = get('.ghost')
  const sky = get('.sky-details')
  const flora = get('.botanical-details')
  const focus = { x: 0, y: 0 }
  const target = { x: 0, y: 0 }
  let frame = 0,
    height,
    distance,
    lastTime = 0
  let lastProgress = -1
  const artwork = mountStage(get('.artwork'), schedule)
  document.documentElement.classList.add('animated')

  function layout() {
    const width = stage.clientWidth
    height = stage.clientHeight
    distance = Math.max(1, main.offsetHeight - height)
    artwork.resize({ width, height, portrait: width <= height })
    lastProgress = -1
    schedule()
  }

  function positionContent(p) {
    moveY(hero, -height * p)
    moveY(ribbon, -height * p)
    ribbon.style.setProperty('--offset', `${-p * 52}%`)
    moveY(lineup, height * (1 - p) * 0.91)
    hero.style.opacity = 1 - interval(0.62, 0.86, p)
    lineup.style.opacity = interval(0.035, 0.19, p)
    hero.inert = p > 0.8
    lineup.inert = p < 0.72
    wash.style.opacity = interval(0, 0.92, p)
    sky.style.opacity = 1 - interval(0.02, 0.59, p)
    moveY(sky, -height * p * 0.43)
    ghost.style.opacity = 0.28 * interval(0.22, 0.85, p)
    ghost.style.transform = `translate3d(${-8 * (1 - p)}vw,${height * (1 - p) * 0.33}px,0) rotate(10deg)`
    flora.style.opacity = interval(0.12, 0.59, p)
    moveY(flora, height * (1 - p) * 0.67)
  }

  function draw(now) {
    frame = 0
    const p = clamp(window.scrollY / distance)
    const ease = 1 - Math.exp(-Math.min(65, now - lastTime) / 105)
    lastTime = now
    focus.x = mix(focus.x, target.x, ease)
    focus.y = mix(focus.y, target.y, ease)
    if (p !== lastProgress) {
      positionContent(p)
      lastProgress = p
    }
    artwork.draw(p, focus)
    if (Math.max(Math.abs(focus.x - target.x), Math.abs(focus.y - target.y)) > 0.004) schedule()
  }
  function schedule() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(draw)
  }
  function pointer(event) {
    if (event.pointerType !== 'mouse') return
    target.x = (event.clientX / window.innerWidth) * 2 - 1
    target.y = (event.clientY / window.innerHeight) * 2 - 1
    schedule()
  }
  const observer = new ResizeObserver(layout)
  observer.observe(stage)
  observer.observe(main)
  window.addEventListener('scroll', schedule, { passive: true, signal })
  window.addEventListener('pointermove', pointer, { passive: true, signal })
  document.addEventListener('visibilitychange', schedule, { signal })
  layout()
  cancelAnimationFrame(frame)
  draw(performance.now())
  return () => {
    events.abort()
    observer.disconnect()
    cancelAnimationFrame(frame)
    artwork.dispose()
    document.documentElement.classList.remove('animated')
    for (const item of [hero, ribbon, lineup, wash, sky, ghost, flora])
      item.removeAttribute('style')
    hero.inert = false
    lineup.inert = false
  }
}

// A deliberate, interruptible ride for the CTA. Wheel, touch and keyboard stay native.
export function mountAnchors(reducedMotion) {
  const events = new AbortController()
  const { signal } = events
  let animation
  function cancel() {
    cancelAnimationFrame(animation)
  }
  for (const name of ['wheel', 'touchstart', 'keydown', 'pointerdown'])
    window.addEventListener(name, cancel, { signal, passive: true })
  document.addEventListener(
    'click',
    (event) => {
      const link = event.target.closest('a[href^="#"]')
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return
      event.preventDefault()
      cancel()
      const forward = link.hash === '#lineup'
      const from = window.scrollY
      const to = forward ? document.documentElement.scrollHeight - window.innerHeight : 0
      const start = performance.now()
      const duration = reducedMotion.matches
        ? 0
        : Math.max(350, (Math.abs(to - from) / window.innerHeight) * 1320)
      function step(now) {
        const t = duration ? clamp((now - start) / duration) : 1
        window.scrollTo(0, mix(from, to, interval(0, 1, t)))
        if (t < 1) animation = requestAnimationFrame(step)
        else
          (forward ? document.querySelector('.lineup') : document.querySelector('.brand')).focus({
            preventScroll: true,
          })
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
