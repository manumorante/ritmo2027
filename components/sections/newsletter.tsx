import { getTranslations } from 'next-intl/server'

const FORM_IDS = {
  es: 'qcWPXv',
  en: 'yT3TRe',
} as const

export default async function Newsletter({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'newsletter' })
  const formId = locale === 'es' ? FORM_IDS.es : FORM_IDS.en

  return (
    <div className="py-16 bg-neutral-50">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-12 lg:items-center justify-between">
          <div>
            <h3 className="text-2xl font-semibold mb-2">{t('title')}</h3>
            <p className="text-xl mb-4 ">{t('text')}</p>
          </div>
          <div
            key={formId}
            className="ml-embedded w-full md:w-[460px] shrink-0"
            data-form={formId}
          />
        </div>
      </div>
    </div>
  )
}
