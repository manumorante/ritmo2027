import { useEffect, useMemo, useRef, useState } from 'react'

const INTERACTION_EVENTS = ['touchstart', 'click'] as const

function forceAutoplay(video: HTMLVideoElement) {
  // Safari/iOS compatibility: ensure autoplay attributes are present
  video.muted = true
  video.autoplay = true
  video.playsInline = true
  video.setAttribute('muted', '')
  video.setAttribute('autoplay', '')
  video.setAttribute('playsinline', '')
}

type UseHeroVideoResult = {
  videoRef: React.RefObject<HTMLVideoElement | null>
  cover: boolean
  coverButtonProps: {
    onPointerDown: () => void
  }
}

/**
 * Manages hero background video autoplay + "cover" fallback.
 * Keeps all video-specific behavior encapsulated so the Hero component
 * only handles markup, sources and styling.
 */
export function useHeroVideo(): UseHeroVideoResult {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [cover, setCover] = useState(true)

  const play = useMemo(() => {
    return () => {
      const v = videoRef.current
      if (!v) return

      try {
        forceAutoplay(v)
        v.play()
          .then(() => setCover(false))
          .catch(() => setCover(true))
      } catch {
        setCover(true)
      }
    }
  }, [])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return

    const onVis = () => !document.hidden && play()
    const onPause = () => !document.hidden && setCover(true)
    const onPlaying = () => setCover(false)
    const onError = () => setCover(true)

    v.addEventListener('loadeddata', play)
    v.addEventListener('playing', onPlaying)
    v.addEventListener('pause', onPause)
    v.addEventListener('error', onError)
    document.addEventListener('visibilitychange', onVis)
    INTERACTION_EVENTS.forEach((e) => {
      window.addEventListener(e, play, { once: true, passive: true })
    })

    play()

    return () => {
      v.removeEventListener('loadeddata', play)
      v.removeEventListener('playing', onPlaying)
      v.removeEventListener('pause', onPause)
      v.removeEventListener('error', onError)
      document.removeEventListener('visibilitychange', onVis)
      INTERACTION_EVENTS.forEach((e) => {
        window.removeEventListener(e, play)
      })
    }
  }, [play])

  const onPointerDown = () => {
    setCover(false)
    const v = videoRef.current
    if (!v) return
    try {
      forceAutoplay(v)
      v.play().catch(() => setCover(true))
    } catch {
      setCover(true)
    }
  }

  return {
    videoRef,
    cover,
    coverButtonProps: { onPointerDown },
  }
}
