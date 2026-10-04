import cx from 'clsx'
import { getTranslations } from 'next-intl/server'
import { HourList, Stage, type StageArtist } from '@/components'

type TimetableDay = {
  start: number
  totalHours: number
  mordisco: StageArtist[]
  latido: StageArtist[]
}

export default async function TimetablesPage({
  locale,
  day,
}: {
  locale: string
  day: TimetableDay
}) {
  const t = await getTranslations({ locale, namespace: 'stages' })
  const dayCx = cx('w-[calc(140vw+4rem)] sm:w-auto flex mb-8')

  return (
    <div className="md:container overflow-x-scroll">
      <div className={dayCx}>
        <HourList startHour={day.start} totalHours={day.totalHours} />
        <Stage title={t('main')} artists={day.mordisco} startHour={day.start} />
        <Stage title={t('second')} artists={day.latido} startHour={day.start} />
      </div>
    </div>
  )
}
