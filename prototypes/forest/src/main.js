import { mountAnchors } from './anchors.js'
import { mountNavigation } from './navigation.js'
import { mountScroll } from './scroll.js'

function mountStudy() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const removeNavigation = mountNavigation()
  const removeAnchors = mountAnchors(reduced)
  let removeScroll
  function syncMotion() {
    removeScroll?.()
    removeScroll = reduced.matches ? null : mountScroll(document.querySelector('main'))
  }
  reduced.addEventListener('change', syncMotion)
  syncMotion()
  return () => {
    reduced.removeEventListener('change', syncMotion)
    removeNavigation()
    removeAnchors()
    removeScroll?.()
  }
}
let cleanup = mountStudy()
window.addEventListener('pagehide', () => cleanup())
window.addEventListener('pageshow', (event) => {
  if (event.persisted) cleanup = mountStudy()
})
