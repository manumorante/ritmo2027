import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { DoorTag, TimetablesMenu, TimetablesPage, Title } from '@/components'
import { getFestivalScheduleMessageValues } from '@/config/schedule'
import { getPublishedArtists, timetables } from '@/lib/data'

export default async function Timetables({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  // Enable static rendering
  setRequestLocale(locale)

  // No lineup announced yet
  if (!getPublishedArtists().length) notFound()

  const t = await getTranslations({ locale, namespace: 'timetables' })
  const schedule = getFestivalScheduleMessageValues(locale)

  return (
    <main className="Page Timetables Friday ">
      <div className="header-flat" />
      <div className="container">
        <Title title={t('friday.day')} subtitle={t('title')} />
      </div>

      <div className="bg-gray/10">
        <TimetablesMenu locale={locale} active="friday" />

        <div className="md:hidden ml-3 mb-4">
          <DoorTag title={t('friday.opening', schedule)} />
        </div>

        <TimetablesPage locale={locale} day={timetables.friday} />
      </div>
    </main>
  )
}
