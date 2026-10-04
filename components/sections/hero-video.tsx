'use client'

import { useHeroVideo } from './use-hero-video'

type HeroVideoProps = {
  posterUrl: string
  sources: {
    medium: string
    small: string
  }
}

export default function HeroVideo({ posterUrl, sources }: HeroVideoProps) {
  const { videoRef, cover, coverButtonProps } = useHeroVideo()

  return (
    <>
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster={posterUrl}
        preload="metadata">
        <source
          data-size="medium"
          src={sources.medium}
          type="video/mp4"
          media="(min-width: 601px)"
        />
        <source data-size="small" src={sources.small} type="video/mp4" media="(max-width: 600px)" />
      </video>

      {cover ? (
        <button
          type="button"
          aria-label="Play background video"
          className="absolute inset-0 z-1 bg-center bg-cover focus:outline-none"
          style={{ backgroundImage: `url('${posterUrl}')` }}
          {...coverButtonProps}
        />
      ) : null}
    </>
  )
}
