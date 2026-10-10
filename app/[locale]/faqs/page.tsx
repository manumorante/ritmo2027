import Link from 'next/link'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { FaqCategoryNav, FaqItem, HeroImage } from '@/components'
import { contact } from '@/config/contact'
import { links } from '@/config/links'
import { getPricingMessageValues } from '@/config/pricing'
import { getFestivalScheduleMessageValues } from '@/config/schedule'

type FAQSection = {
  title: string
  items: Record<string, { q: string; a: string }>
}

export default async function FaqsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  // Enable static rendering
  setRequestLocale(locale)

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
      <HeroImage src="/photos/1.jpg" />

      <div className="header-flat" />

      <div className="subcontainer">
        <h2 className="pageTitle text-large-title">{tFaqs('title')}</h2>
      </div>

      <FaqCategoryNav
        categories={sections.map((key) => ({ id: key, title: sectionsData[key].title }))}
      />

      <div className="subcontainer">
        {sections.map((key, index) => {
          const section = sectionsData[key]
          const items = Object.keys(section.items)
          return (
            <section
              key={key}
              id={key}
              className="mt-10 scroll-mt-34 md:scroll-mt-32 lg:scroll-mt-24 xl:scroll-mt-12">
              <h3 className="mb-4 text-title font-extralight text-primary">
                <Link className="flex items-baseline gap-3 no-underline" href={`#${key}`}>
                  <span className="text-footnote font-medium tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {section.title}
                </Link>
              </h3>

              <div className="border-t border-neutral-200">
                {items.map((itemKey) => (
                  <FaqItem
                    key={itemKey}
                    id={`${key}-${itemKey}`}
                    question={section.items[itemKey].q}>
                    {tFaqs.rich(`sections.${key}.items.${itemKey}.a`, {
                      ...richTags,
                      ...pricingValues,
                      ...schedule,
                      festivalEmail: contact.festivalEmail,
                      ticketingSupportEmail: contact.ticketingSupportEmail,
                    })}
                  </FaqItem>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </main>
  )
}
