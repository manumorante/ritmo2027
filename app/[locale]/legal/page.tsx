import { setRequestLocale } from 'next-intl/server'
import { LegalEN, LegalES } from '@/components'

export default async function Legal({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  // Enable static rendering
  setRequestLocale(locale)

  return (
    <main className="Page Legal">
      <div className="header-flat" />

      <div className="container">{locale === 'es' ? <LegalES /> : <LegalEN />}</div>
    </main>
  )
}
