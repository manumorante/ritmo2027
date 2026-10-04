import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Button, HeroImage } from '@/components'
import { links } from '@/config/links'
import { fullSiteEnabled } from '@/config/site'

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  // Enable static rendering
  setRequestLocale(locale)

  if (!fullSiteEnabled) notFound()

  const t = await getTranslations({ locale })
  const textCx = 'text-xl mx-10'
  const imageCx = 'w-full h-[40vh] sm:h-[500px] object-cover my-12'

  return (
    <main className="Page About">
      <HeroImage src="/about.jpg" />

      <div className="header-flat" />

      <div className="subcontainer">
        <p className="text-primary text-4xl lg:text-6xl text-center mb-12 mx-7">
          {t('about.text')}
        </p>

        <p className={textCx}>{t('about.text2')}</p>

        <Image className={imageCx} src="/photos/12.jpg" width={1120} height={721} alt="Img" />

        <p className={textCx}>{t('about.text3')}</p>

        <Image className={imageCx} src="/photos/14.jpg" width={1120} height={721} alt="Img" />

        <p className={textCx}>{t('about.text4')}</p>

        <p className={textCx}>{t('about.text5')}</p>

        <div className="container mt-12 flex justify-center">
          <Button target="_blank" href={links.tickets}>
            {t('tickets.buy')}
          </Button>
        </div>
      </div>
    </main>
  )
}
