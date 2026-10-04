import type { Metadata } from 'next'
import Image from 'next/image'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Button } from '@/components'
import { links } from '@/config/links'
import { getPricingMessageValues } from '@/config/pricing'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'bus' })

  return {
    title: t('title'),
    description: t('intro'),
    openGraph: {
      title: t('title'),
      description: t('intro'),
      images: [
        {
          url: '/bus.jpg',
          width: 688,
          height: 393,
          alt: 'Bus',
        },
      ],
    },
  }
}

export default async function BusPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  // Enable static rendering
  setRequestLocale(locale)

  const t = await getTranslations({ locale, namespace: 'bus' })
  const tGeneric = await getTranslations({ locale, namespace: 'generic' })

  const richTags = {
    strong: (chunks: React.ReactNode) => <strong>{chunks}</strong>,
  }
  const pricingValues = getPricingMessageValues()

  return (
    <main className="Page Bus">
      <div className="header-flat" />

      <div className="container">
        <div className="subcontainer">
          <Image
            className=" object-cover w-full"
            src="/bus.jpg"
            alt="Bus"
            width={688}
            height={393}
          />
          <h2 className="text-primary text-4xl lg:text-6xl text-center mt-10 mb-6 mx-7">
            {t('title')}
          </h2>

          <p className="text-xl mb-8">{t.rich('introRich', richTags)}</p>

          <div className="space-y-3">
            <p className="text-xl">{t.rich('p1', richTags)}</p>
            <p className="text-xl">
              {t.rich('p2', {
                ...richTags,
                ...pricingValues,
              })}
            </p>
            <p className="text-xl">{t.rich('p3', richTags)}</p>
            <p className="text-xl">{t.rich('p4', richTags)}</p>
            <p className="text-xl">{t.rich('p5', richTags)}</p>
            <p className="text-xl">{t.rich('p6', richTags)}</p>
            <p className="text-xl">{t.rich('p7', richTags)}</p>
            <p className="text-xl">{t.rich('p8', richTags)}</p>
          </div>

          <div className="mx-auto mt-12 flex justify-center">
            <Button href={links.busTickets} target="_blank">
              <div>{tGeneric('buyTickets')}</div>
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
