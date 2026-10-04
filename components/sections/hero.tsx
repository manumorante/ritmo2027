'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Buy } from '@/components'
import { currentVideos } from '@/config/videos'
import HeroVideo from './hero-video'

const POSTER_URL = '/2025/ritmo2025-summary-poster.webp'

export default function Hero() {
  const locale = useLocale()
  const t = useTranslations('about')
  const tGeneric = useTranslations('generic')

  const showLastPassesNotice = new Date() < new Date('2026-02-03T09:00:00')

  return (
    <section
      className="relative flex min-h-svh flex-col justify-center overflow-hidden"
      lang={locale}>
      <HeroVideo posterUrl={POSTER_URL} sources={currentVideos} />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0" />

      <div className="HeroContent container relative z-10 flex flex-col items-center text-center">
        <p className="text-2xl text-white font-light mb-4">{t('slogan')}</p>

        {showLastPassesNotice && (
          <span className="inline-block px-3 py-1 mb-4 text-sm font-medium text-[#2a1a08] bg-[#d4a854]/90 border border-[#c49644] rounded-full shadow-[0_0_16px_rgba(212,168,84,0.25)]">
            {tGeneric('lastPassesNotice')}
          </span>
        )}

        <Buy />
      </div>

      <div className="absolute bottom-0 hidden w-full justify-center p-5 text-center z-10">
        <svg
          aria-hidden="true"
          className="motion-safe:animate-bounce w-8 h-8 text-white"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          viewBox="0 0 24 24"
          stroke="currentColor">
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
