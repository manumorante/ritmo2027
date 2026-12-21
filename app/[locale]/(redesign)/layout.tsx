import '@/styles/redesign/main.css'

import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import Masthead from '@/components/header/masthead'
import { links } from '@/config/links'
import { routing } from '@/lib/i18n/routing'
import type { RootLayoutProps } from '@/types'

export const metadata: Metadata = {
  metadataBase: new URL(links.siteUrl),
  title: 'RIT/MO 2027',
  icons: '/2027/star.svg',
  // Remove when the redesign replaces the current home.
  robots: { index: false, follow: false },
}

export const viewport: Viewport = { themeColor: '#e5e4df', viewportFit: 'cover' }

const font = Archivo({ subsets: ['latin'], display: 'swap', axes: ['wdth'] })

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function RedesignLayout({ children, params }: RootLayoutProps) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()

  // Enable static rendering
  setRequestLocale(locale)

  return (
    <html lang={locale}>
      <body className={font.className}>
        <NextIntlClientProvider>
          <Masthead />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
