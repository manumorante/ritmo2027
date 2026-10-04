import cx from 'clsx'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Button, HeroImage } from '@/components'
import { getPricingMessageValues } from '@/config/pricing'
import { fullSiteEnabled } from '@/config/site'

export default async function AccommodationPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  // Enable static rendering
  setRequestLocale(locale)

  if (!fullSiteEnabled) notFound()

  const t = await getTranslations({ locale, namespace: 'accommodation' })
  const tGeneric = await getTranslations({ locale, namespace: 'generic' })

  const optionCx = cx('Option')
  const optionTitleCx = cx('text-primary text-4xl mb-2')
  const textCx = cx('text-xl')
  const noteCx = cx('text-gray')

  const richTags = {
    strong: (chunks: React.ReactNode) => <strong>{chunks}</strong>,
  }
  const pricingValues = getPricingMessageValues()

  return (
    <main className="Page Accommodation">
      <HeroImage src="/granada.jpg" />

      <div className="header-flat" />

      <div className="container">
        <div className="subcontainer">
          <h2 className="text-primary text-4xl lg:text-6xl text-center mb-14 lg:mb-16 mx-7">
            {t('intro')}
          </h2>

          <div className="space-y-20">
            <div className={optionCx}>
              <h3 className={optionTitleCx}>{t('granada.title')}</h3>

              <p className={textCx}>{t.rich('granada.text', richTags)}</p>
            </div>

            <div className={optionCx}>
              <h3 className={optionTitleCx}>{t('pueblos.title')}</h3>

              <p className={textCx}>
                {t.rich('pueblos.text', {
                  ...richTags,
                  ...pricingValues,
                })}
              </p>
              <p className={noteCx}>{t('pueblos.note')}</p>
            </div>

            <div className={optionCx}>
              <h3 className={optionTitleCx}>{t('atarfe.title')}</h3>
              <p className={textCx}>{t.rich('atarfe.text', richTags)}</p>
            </div>
          </div>

          <div className="mx-auto mt-12 flex justify-center">
            <Button href={`/${locale}/tickets`}>
              <div>{tGeneric('buyTickets')}</div>
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
