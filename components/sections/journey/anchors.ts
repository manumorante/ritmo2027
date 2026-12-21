import { animate } from 'framer-motion'
import { query } from './scene/query'

// In-page links travel through the scenes instead of jumping over them.
export function mountAnchors(main: HTMLElement, reducedMotion: MediaQueryList) {
  const events = new AbortController()
  const { signal } = events
  const brand = document.querySelector<HTMLElement>('.brand')
  let animation: ReturnType<typeof animate> | undefined
  const cancel = () => animation?.stop()

  for (const name of ['wheel', 'touchstart', 'keydown', 'pointerdown'])
    window.addEventListener(name, cancel, { signal, passive: true })
  reducedMotion.addEventListener('change', cancel, { signal })

  document.addEventListener(
    'click',
    (event) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return
      const id = link.hash.slice(1)
      const stop = document.getElementById(id)
      if (!stop) return
      event.preventDefault()
      cancel()
      const section =
        stop === main ? brand : query(main, `section.${id === 'noche' ? 'night' : id}`)
      const from = window.scrollY
      const to = from + stop.getBoundingClientRect().top
      const duration = Math.min(
        2.9,
        Math.max(0.35, (Math.abs(to - from) / window.innerHeight) * 1.32),
      )
      animation = animate(from, to, {
        duration: reducedMotion.matches ? 0 : duration,
        ease: 'easeInOut',
        onUpdate: (y) => window.scrollTo(0, y),
        onComplete: () => section?.focus({ preventScroll: true }),
      })
    },
    { signal },
  )
  return () => {
    events.abort()
    cancel()
  }
}
