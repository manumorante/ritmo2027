import { getTranslations, setRequestLocale } from 'next-intl/server'
import { links } from '@/config/links'

export default async function TicketsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  // Enable static rendering
  setRequestLocale(locale)

  const t = await getTranslations({ locale })

  return (
    <main className="Tickets ">
      <div className="header-flat" />

      <div className="container">
        <h2 className="pageTitle">{t('generic.tickets')}</h2>
      </div>
      <div className="md:container">
        <iframe
          title="Tickets"
          src={links.ticketsEmbed}
          id="etktfrm31225"
          width="100%"
          style={{ height: '1000px' }}></iframe>
      </div>
    </main>
  )
}
