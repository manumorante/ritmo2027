'use client'

import Cookies from 'js-cookie'
import { useLocale } from 'next-intl'
import { routing, usePathname, useRouter } from '@/lib/i18n/routing'

const LANGUAGE_NAMES = {
  es: 'Español',
  en: 'English',
} as const

export default function Lang({ lang, className }: { lang?: string; className?: string }) {
  const router = useRouter()
  const pathname = usePathname()
  const currentLocale = useLocale()

  // Use the provided lang prop or fall back to the current locale from context
  const activeLocale = lang || currentLocale

  function switchLanguage(newLocale: string) {
    // Set cookie for locale persistence
    Cookies.set('NEXT_LOCALE', newLocale, { expires: 365 })
    // Use next-intl's router which handles locale-aware navigation
    router.replace(pathname, { locale: newLocale as 'es' | 'en' })
  }

  return (
    <>
      {routing.locales.map((locale) => {
        if (locale === activeLocale) return null

        return (
          <button
            type="button"
            className={className}
            key={locale}
            onClick={() => switchLanguage(locale)}>
            {LANGUAGE_NAMES[locale]}
          </button>
        )
      })}
    </>
  )
}
