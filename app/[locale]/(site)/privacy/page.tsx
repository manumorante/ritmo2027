import { setRequestLocale } from 'next-intl/server'
import { PrivacyEN, PrivacyES } from '@/components'

export default async function Privacy({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  // Enable static rendering
  setRequestLocale(locale)

  return (
    <main className="Page Privacy">
      <div className="header-flat" />

      <div className="container">{locale === 'es' ? <PrivacyES /> : <PrivacyEN />}</div>
    </main>
  )
}
