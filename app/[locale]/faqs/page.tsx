import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { contact } from '@/config/contact'
import { links } from '@/config/links'
import { getPricingMessageValues } from '@/config/pricing'
import { getFestivalScheduleMessageValues } from '@/config/schedule'
import { fullSiteEnabled } from '@/config/site'

type FAQSection = {
  title: string
  items: Record<string, { q: string; a: string }>
}

export default async function FaqsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  // Enable static rendering
  setRequestLocale(locale)

  if (!fullSiteEnabled) notFound()

  const tFaqs = await getTranslations({ locale, namespace: 'faqs' })

  const richTags = {
    strong: (chunks: React.ReactNode) => <strong>{chunks}</strong>,
    br: () => <br />,
    tickboxLink: (chunks: React.ReactNode) => (
      <a href={links.tickets} target="_blank" rel="noreferrer">
        {chunks}
      </a>
    ),
    minorsFormLink: (chunks: React.ReactNode) => (
      <a href="/docs/autorizacion-menores.pdf" target="_blank" rel="noreferrer">
        {chunks}
      </a>
    ),
    airportsLink: (chunks: React.ReactNode) => <Link href={`/${locale}/airports`}>{chunks}</Link>,
    accommodationLink: (chunks: React.ReactNode) => (
      <Link href={`/${locale}/accommodation`}>{chunks}</Link>
    ),
  }
  const pricingValues = getPricingMessageValues()
  const schedule = getFestivalScheduleMessageValues(locale)

  // Get sections structure from translations using raw()
  const sectionsData = tFaqs.raw('sections') as Record<string, FAQSection> | undefined

  if (!sectionsData || typeof sectionsData !== 'object') {
    return (
      <main className="Page FAQs">
        <div className="container">
          <div className="subcontainer">
            <h2 className="pageTitle">FAQs</h2>
            <p>No FAQs available at this moment.</p>
          </div>
        </div>
      </main>
    )
  }

  const sections = Object.keys(sectionsData)

  return (
    <main className="Page FAQs">
      <div className="header-flat" />

      <div className="container">
        <div className="subcontainer">
          <h2 className="pageTitle">{tFaqs('title')}</h2>

          <p className="mb-6">
            {tFaqs('intro')}{' '}
            {sections.map((key) => {
              const section = sectionsData[key]
              return (
                <span key={key}>
                  <Link href={`#${key}`}>{section.title}</Link>,{' '}
                </span>
              )
            })}
            {'...'}
          </p>
          <div className="Sections space-y-10">
            {sections.map((key) => {
              const section = sectionsData[key]
              const items = Object.keys(section.items)
              return (
                <div key={key} id={key}>
                  <Link className="sectionTitle" href={`#${key}`}>
                    {section.title}
                  </Link>

                  <div className="FAQs space-y-10 subcontainer">
                    {items.map((itemKey) => (
                      <div key={itemKey} id={`${key}-${itemKey}`} className="group">
                        <Link
                          className="cursor-pointer font-medium text-[1.2em] block mb-1 no-underline"
                          href={`#${key}-${itemKey}`}>
                          {section.items[itemKey].q}
                        </Link>

                        <div>
                          {tFaqs.rich(`sections.${key}.items.${itemKey}.a`, {
                            ...richTags,
                            ...pricingValues,
                            ...schedule,
                            festivalEmail: contact.festivalEmail,
                            ticketingSupportEmail: contact.ticketingSupportEmail,
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </main>
  )
}
