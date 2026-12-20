import { interval, type Viewport } from './choreography.ts'
import { query } from './query.ts'
import { aperture } from './timeline.ts'

function move(node: HTMLElement, x: number, y: number, scale = 1, angle = 0) {
  node.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${angle}deg)`
}

export function mountFestival(stage: HTMLElement) {
  const festival = query(stage, '.festival')
  const night = query(stage, '.night')
  const get = (name: string) => query(festival, `.${name}`)
  const opening = get('opening')
  const photo = get('crowd')
  const copy = get('festival-copy')
  const link = get('night-link')
  const canopy = get('canopy')
  const traces = get('traces')
  const front = get('front')
  const rear = get('rear')
  const wash = get('dusk')
  const curl = get('curl')
  const wine = get('wine')
  const rose = get('rose')
  const caption = query(night, '.night-copy')
  const venue = query(caption, '.eyebrow')
  const back = query(night, '.back')

  function draw(p: number, viewport: Viewport) {
    const { width: w, height: h, portrait } = viewport
    const arrive = interval(0.03, 0.46, p)
    const leave = interval(0.54, 0.79, p)
    const finish = interval(0.76, 0.98, p)
    const text = interval(0.25, 0.43, p) * (1 - interval(0.55, 0.69, p))
    const dark = interval(0.48, 0.85, p)
    festival.style.opacity = String(interval(0, 0.1, p))
    festival.inert = text < 0.75
    night.inert = finish < 0.8
    document.documentElement.classList.toggle('at-night', p > 0.825)
    night.style.opacity = String(interval(0.67, 0.84, p))
    if (p === 0) return

    const { left, top, right, bottom, bottomLeft, photoX, photoY, photoWidth } = aperture(
      p,
      viewport,
    )
    opening.style.clipPath = `polygon(${left}px ${top}px,${right}px ${top}px,${bottomLeft + right - left}px ${bottom}px,${bottomLeft}px ${bottom}px)`
    move(photo, photoX, photoY, photoWidth / w)

    wash.style.opacity = String(dark)
    canopy.style.opacity = String(1 - interval(0.7, 0.94, p))
    move(
      canopy,
      w * (0.27 * (1 - arrive) - 0.18 * leave),
      h * (0.63 * (1 - interval(0, 0.38, p)) - 0.15 * leave),
      1 + 0.45 * leave,
    )
    rear.style.transform = `translate3d(${left + w * 0.225}px,${top - h * 0.034}px,0) skewX(-22.74deg)`
    front.style.transform = `translate3d(${bottomLeft + h * 0.19 - w * 0.043}px,${bottom - h * 0.47}px,0) skewX(-22.74deg)`
    traces.style.opacity = String(interval(0.04, 0.34, p))
    move(traces, w * 0.085 * leave, h * (0.42 * (1 - arrive) - 0.29 * leave))
    move(copy, 0, h * ((1 - arrive) * 0.4 - leave * 0.45))
    copy.style.opacity = String(text)
    link.style.opacity = String(text)
    move(link, 0, (1 - text) * 30)

    curl.style.opacity = String(interval(0.15, 0.34, p) * (1 - leave))
    move(curl, -w * 0.17 * (1 - arrive), h * ((1 - arrive) * 0.35 - leave * 0.25), 1, arrive * 30)
    wine.style.opacity = String(interval(0.24, 0.45, p) * (1 - finish))
    move(wine, -w * 0.1 * leave, h * (0.36 * (1 - arrive) - 0.23 * leave), 1, 90 + 38 * leave)
    rose.style.opacity = String(interval(0.78, 0.97, p))
    move(
      rose,
      w * 0.13 * (1 - finish),
      h * 0.21 * (1 - finish),
      1.25 - 0.25 * finish,
      60 + 20 * finish,
    )

    const rise = (1 - finish) * h
    move(caption, 0, rise * 0.46)
    move(venue, 0, -rise * (portrait ? 0.175 : 0.09))
    back.style.opacity = String(finish)
  }
  return {
    draw,
    dispose() {
      document.documentElement.classList.remove('at-night')
      for (const section of [festival, night]) {
        section.inert = false
        section.removeAttribute('style')
        section.querySelectorAll('[style]').forEach((node) => {
          node.removeAttribute('style')
        })
      }
    },
  }
}
