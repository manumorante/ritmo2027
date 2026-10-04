import cx from 'clsx'
import { getTranslations } from 'next-intl/server'
import { getFestivalScheduleMessageValues } from '@/config/schedule'
import DayLink from './day-link'
import DoorTag from './door-tag'

export default async function TimetablesMenu({
  locale,
  active,
}: {
  locale: string
  active?: string
}) {
  const t = await getTranslations({ locale, namespace: 'timetables' })
  const schedule = getFestivalScheduleMessageValues(locale)

  const mainCx = cx(
    'TimetablesMenu',
    'sticky z-30 top-14 lg:top-16',
    'py-4 my-5 sm:my-6',
    'bg-neutral-200/90',
  )
  return (
    <div className={mainCx}>
      <div className="md:container">
        <div className="flex justify-between">
          <div className="flex items-center gap-3 px-3">
            <DayLink title={t('all.day')} href={`/${locale}/lineup`} active={active === 'all'} />
            <DayLink
              title={t('friday.day')}
              href={`/${locale}/lineup/friday`}
              active={active === 'friday'}
            />
            <DayLink
              title={t('saturday.day')}
              href={`/${locale}/lineup/saturday`}
              active={active === 'saturday'}
            />
          </div>
          {(active === 'friday' || active === 'saturday') && (
            <div className="hidden md:block">
              <DoorTag title={t(`${active}.opening`, schedule)} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
