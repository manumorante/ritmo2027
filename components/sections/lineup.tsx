import { getLocale, getTranslations } from 'next-intl/server'
import { Button, LineupAll } from '@/components'
import { timetables } from '@/lib/data'

export default async function Lineup() {
  const locale = await getLocale()
  const t = await getTranslations({ locale, namespace: 'lineup' })
  const tGeneric = await getTranslations({ locale, namespace: 'generic' })
  const hasTimetables = timetables.friday.mordisco.length > 0

  return (
    <div className="Lineup bg-white relative section -mt-12">
      <div className="text-center">
        <p className="sectionTitle">{t('title')}</p>
        <LineupAll lang={locale} />
        {!hasTimetables && <p className="text-body text-gray-500 mt-8">{t('more')}</p>}
      </div>
      {hasTimetables && (
        <div className="mx-auto mt-24 flex justify-center">
          <Button href={`/${locale}/lineup/friday`}>
            <div>{tGeneric('schedule')}</div>
          </Button>
        </div>
      )}
    </div>
  )
}
