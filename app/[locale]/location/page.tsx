import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { links } from '@/config/links'
import { fullSiteEnabled } from '@/config/site'

export default async function LocationPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  // Enable static rendering
  setRequestLocale(locale)

  if (!fullSiteEnabled) notFound()

  const t = await getTranslations({ locale, namespace: 'location' })

  const googleMapsEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    links.googleMapsEmbedPlaceQuery,
  )}&output=embed`

  return (
    <main className="Location">
      <div className="container relative z-10">
        <div className="h-[65px]" />

        <h2 className="pageTitle">{t('title')}</h2>

        <p className="mb-4">
          {t.rich('large', {
            br: () => <br />,
          })}
        </p>
      </div>

      <div className="w-screen h-screen">
        <iframe
          title="Google Maps"
          style={{
            height: '100%',
            width: '100%',
            border: 0,
            transform: 'translate(0, 0)',
          }}
          src={googleMapsEmbedSrc}
        />
      </div>
    </main>
  )
}
