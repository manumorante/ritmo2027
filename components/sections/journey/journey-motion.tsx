'use client'

import { useScroll, useSpring } from 'framer-motion'
import { type CSSProperties, type ReactNode, useLayoutEffect, useRef } from 'react'
import { mountAnchors } from './anchors'
import { clamp } from './scene/choreography'
import { mountScene } from './scene/mount'
import { travel } from './scene/timeline'

// The page scrolls natively. Only the scene trails behind it, on touch, wheel and trackpad alike.
// TODO(human): tune visualDuration (seconds of delay) and bounce on a real phone.
// The rest thresholds are in track units: Framer's defaults would end each glide with a visible snap.
const follow = { visualDuration: 0.35, bounce: 0, restDelta: 0.00005, restSpeed: 0.0005 }

export default function JourneyMotion({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end start'] })
  const progress = useSpring(scrollYProgress, follow)

  // Before paint, so a language change keeps its place in the scroll track.
  useLayoutEffect(() => {
    const root = main.current
    if (!root) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const removeAnchors = mountAnchors(root, reduced)
    let removeScene: (() => void) | undefined
    // The browser follows a deep link before the scroll track exists. Follow it again once it does.
    const linked = document.getElementById(window.location.hash.slice(1))
    const arrived = linked && Math.abs(linked.getBoundingClientRect().top) < 1
    function syncMotion() {
      removeScene?.()
      removeScene = root && !reduced.matches ? mountScene(root, progress) : undefined
    }
    reduced.addEventListener('change', syncMotion)
    syncMotion()
    if (arrived) linked.scrollIntoView()
    // Start in place instead of replaying the journey up to the current position.
    if (track.current) progress.jump(clamp(window.scrollY / track.current.offsetHeight))
    return () => {
      reduced.removeEventListener('change', syncMotion)
      removeAnchors()
      removeScene?.()
    }
  }, [progress])

  return (
    <main id="inicio" ref={main} style={{ '--travel': travel } as CSSProperties}>
      <div className="track" ref={track} aria-hidden="true" />
      {children}
    </main>
  )
}
