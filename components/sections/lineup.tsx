import { getLocale, getTranslations } from 'next-intl/server'
import { Button, LineupAll } from '@/components'

export default async function Lineup() {
  const locale = await getLocale()
  const t = await getTranslations({ locale, namespace: 'lineup' })
  const tGeneric = await getTranslations({ locale, namespace: 'generic' })

  return (
    <div className="Lineup bg-white relative section -mt-12">
      <div className="text-center">
        <p className="sectionTitle">{t('title')}</p>
        {/* <p className="text-lg text-gray-500">{t('more')}</p> */}
        <LineupAll lang={locale} />
      </div>
      <div className="mx-auto mt-24 flex justify-center">
        <Button href={`/${locale}/lineup/friday`}>
          <div>{tGeneric('schedule')}</div>
        </Button>
      </div>
    </div>
  )
}
