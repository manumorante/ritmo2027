import './globals.css'

import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata } from 'next'
import { Signika } from 'next/font/google'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { FBPixel, Footer, Header, MailerLiteUniversal, Newsletter, Partners } from '@/components'
import { links } from '@/config/links'
import { fullSiteEnabled } from '@/config/site'
import { routing } from '@/lib/i18n/routing'
import { ReactLenis } from '@/lib/lenis'
import type { RootLayoutProps } from '@/types'

export const metadata: Metadata = {
  metadataBase: new URL(links.siteUrl),
  title: 'RITMO Festival',
  description: 'Festival de música electrónica en plena naturaleza para un aforo muy reducido.',
  openGraph: {
    url: links.siteUrl,
    type: 'website',
    title: 'RITMO Festival',
    description: 'Festival de música electrónica en plena naturaleza para un aforo muy reducido.',
    images: [{ url: '/og-ritmo-festival.jpg', width: 800, height: 600, alt: 'RITMO Festival' }],
  },
}

const font = Signika({
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '600'],
})

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { locale } = await params

  // Avoid loading tracking scripts in local/dev (and in non-Vercel environments),
  // otherwise Lighthouse will report console errors like:
  // - /_vercel/insights/script.js 404
  // - connect.facebook.net blocked by client (ad blockers)
  const isProd = process.env.NODE_ENV === 'production'
  const isVercel = Boolean(process.env.VERCEL)
  const enableTracking = isProd && isVercel

  // Validate that the incoming locale is valid
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  // Enable static rendering
  setRequestLocale(locale)

  // Get messages for the current locale
  const messages = await getMessages()

  // Get translations for the generic namespace
  const t = await getTranslations({ locale, namespace: 'generic' })

  return (
    <html lang={locale}>
      <body className={font.className}>
        <ReactLenis root>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <Header lang={locale} />
            {children}

            <Newsletter locale={locale} />
            {fullSiteEnabled && (
              <Partners
                organizer={t('organizer')}
                partners={t('partners')}
                ticketing={t('ticketing')}
              />
            )}
            <Footer />

            <MailerLiteUniversal />
            {enableTracking ? (
              <>
                <FBPixel />
                <SpeedInsights />
                <Analytics />
              </>
            ) : null}
          </NextIntlClientProvider>
        </ReactLenis>
      </body>
    </html>
  )
}
