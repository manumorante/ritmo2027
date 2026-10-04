import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { LineupAll, TimetablesMenu, Title } from '@/components'
import { getPublishedArtists } from '@/lib/data'

export default async function Timetables({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  // Enable static rendering
  setRequestLocale(locale)

  // No lineup announced yet
  if (!getPublishedArtists().length) notFound()

  const t = await getTranslations({ locale, namespace: 'lineup' })

  return (
    <main className="Page Timetables">
      <div className="header-flat" />

      <div className="container">
        <Title title={t('title')} />
      </div>

      <TimetablesMenu locale={locale} active="all" />

      <div className="container text-center">
        <LineupAll lang={locale} />
      </div>
    </main>
  )
}
