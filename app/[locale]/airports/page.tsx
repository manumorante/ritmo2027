import cx from 'clsx'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Button, HeroImage } from '@/components'
import { getPricingMessageValues } from '@/config/pricing'
import { fullSiteEnabled } from '@/config/site'

export default async function AirportsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  // Enable static rendering
  setRequestLocale(locale)

  if (!fullSiteEnabled) notFound()

  const tAirports = await getTranslations({ locale, namespace: 'airports' })
  const tGeneric = await getTranslations({ locale, namespace: 'generic' })

  const pricingValues = getPricingMessageValues()

  const optionTitleCx = cx(' text-3xl lg:text-4xl font-light pt-0 mb-2')
  const boxTitleCx = cx('text-3xl  font-light pt-0 mb-2')
  const idCx = cx(
    'inline-block text-2xl leading-none  font-mono font-normal text-primary  border-2 rounded-lg px-1.5 py-1 mb-3',
  )

  return (
    <main className="Page Airports">
      <HeroImage src="/air.jpg" />

      <div className="header-flat" />

      <div className="subcontainer">
        <div className="">
          <h2 className="text-primary text-4xl lg:text-6xl text-center mb-16 mx-7">
            {tAirports('intro')}
          </h2>

          <div className="">
            <p className={idCx}>GRX</p>

            <h3 className={optionTitleCx}>{tAirports('granada.title')}</h3>
            <p className="text-2xl mb-8">{tAirports('granada.text')}</p>

            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1">
                <p className={boxTitleCx}>{tAirports('taxi')}</p>
                <p>{tAirports('granada.taxi', pricingValues)}</p>
              </div>

              <div className="flex-1">
                <p className={boxTitleCx}>{tAirports('bus')}</p>
                <p>{tAirports('granada.bus', pricingValues)}</p>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <p className={idCx}>AGP</p>
            <h3 className={optionTitleCx}>{tAirports('malaga.title')}</h3>

            <p className="text-2xl mb-8">{tAirports('malaga.text')}</p>

            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1">
                <p className={boxTitleCx}>{tAirports('bus')}</p>
                <p>{tAirports('malaga.bus')}</p>
              </div>

              <div className="flex-1">
                <p className={boxTitleCx}>{tAirports('rent')}</p>
                <p>{tAirports('malaga.rent')}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 flex justify-center">
          <Button href={`/${locale}/tickets`}>
            <div>{tGeneric('buyTickets')}</div>
          </Button>
        </div>
      </div>
    </main>
  )
}
