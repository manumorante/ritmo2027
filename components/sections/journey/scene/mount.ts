import { cancelFrame, frame, frameData, type MotionValue } from 'framer-motion'
import { interval, mix, type Viewport } from './choreography.ts'
import { mountFestival } from './festival.ts'
import { query } from './query.ts'
import { mountStage } from './stage.ts'
import { progressAt, travel } from './timeline.ts'

const moveY = (node: HTMLElement, y: number) => {
  node.style.transform = `translate3d(0,${y}px,0)`
}

// Draws every layer from one progress value, from 0 to 1 along the scroll track.
export function mountScene(main: HTMLElement, progress: MotionValue<number>) {
  const events = new AbortController()
  const { signal } = events
  const get = (selector: string) => query(main, selector)
  const stage = get('.stage')
  const hero = get('.hero')
  const lineup = get('.lineup')
  const next = get('.next')
  const ribbon = get('.ribbon')
  const wash = get('.wash')
  const ghost = get('.ghost')
  const sky = get('.sky-details')
  const flora = get('.botanical-details')
  const artLayer = get('.artwork')
  const focus = { x: 0, y: 0 }
  const target = { x: 0, y: 0 }
  let viewport: Viewport
  let lastTime = 0
  let lastProgress = -1
  let lastReveal = -1
  const festival = mountFestival(stage)
  const artwork = mountStage(artLayer, schedule)
  document.documentElement.classList.add('animated')

  function layout() {
    const width = stage.clientWidth
    const height = stage.clientHeight
    viewport = { width, height, portrait: width <= height }
    lastReveal = -1
    lastProgress = -1
    schedule()
  }

  function positionContent(p: number, exit: number) {
    const { height } = viewport
    const leaving = interval(0, 0.41, exit)
    moveY(hero, -height * p)
    moveY(ribbon, -height * p)
    ribbon.style.setProperty('--offset', `${-p * 52}%`)
    moveY(lineup, height * ((1 - p) * 0.91 - exit * 1.93))
    hero.style.opacity = String(1 - interval(0.62, 0.86, p))
    lineup.style.opacity = String(interval(0.035, 0.19, p) * (1 - interval(0.265, 0.395, exit)))
    next.style.opacity = String(1 - interval(0, 0.07, exit))
    hero.inert = p > 0.8
    lineup.inert = p < 0.72 || exit > 0.07
    wash.style.opacity = String(interval(0, 0.92, p) * (1 - interval(0.075, 0.46, exit)))
    sky.style.opacity = String(1 - interval(0.02, 0.59, p))
    moveY(sky, -height * p * 0.43)
    ghost.style.opacity = String(0.28 * interval(0.22, 0.85, p) * (1 - leaving))
    ghost.style.transform = `translate3d(${-8 * (1 - p)}vw,${height * (1 - p) * 0.33}px,0) rotate(10deg)`
    flora.style.opacity = String(interval(0.12, 0.59, p) * (1 - leaving))
    moveY(flora, height * ((1 - p) * 0.67 - 0.72 * leaving))
  }

  function draw() {
    const { intro: p, reveal } = progressAt(progress.get() * travel)
    if (reveal !== lastReveal) festival.draw(reveal, viewport)
    const exit = Math.min(0.45, reveal)
    if (p !== lastProgress || Math.min(0.45, lastReveal) !== exit) {
      positionContent(p, exit)
      lastProgress = p
    }
    if (lastReveal >= 0.45 !== (exit === 0.45) || lastReveal < 0) artLayer.hidden = exit === 0.45
    lastReveal = reveal
    if (artLayer.hidden) return
    const now = frameData.timestamp
    const ease = 1 - Math.exp(-Math.min(65, now - lastTime) / 105)
    lastTime = now
    focus.x = mix(focus.x, target.x, ease)
    focus.y = mix(focus.y, target.y, ease)
    artwork.draw(p, focus, exit, viewport)
    if (Math.max(Math.abs(focus.x - target.x), Math.abs(focus.y - target.y)) > 0.004) schedule()
  }
  function schedule() {
    if (!document.hidden) frame.render(draw)
  }
  function pointer(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || lastReveal > 0 || !artwork.hasPerspective()) return
    target.x = (event.clientX / window.innerWidth) * 2 - 1
    target.y = (event.clientY / window.innerHeight) * 2 - 1
    schedule()
  }

  const observer = new ResizeObserver(layout)
  observer.observe(stage)
  const unsubscribe = progress.on('change', schedule)
  window.addEventListener('pointermove', pointer, { passive: true, signal })
  document.addEventListener('visibilitychange', schedule, { signal })
  layout()
  draw()
  return () => {
    events.abort()
    observer.disconnect()
    unsubscribe()
    cancelFrame(draw)
    artLayer.hidden = false
    artwork.dispose()
    festival.dispose()
    next.style.removeProperty('opacity')
    document.documentElement.classList.remove('animated')
    for (const item of [hero, ribbon, lineup, wash, sky, ghost, flora])
      item.removeAttribute('style')
    hero.inert = false
    lineup.inert = false
  }
}
