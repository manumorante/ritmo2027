import { setRequestLocale } from 'next-intl/server'
import Journey from '@/components/sections/journey'

export default async function RedesignHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  // Enable static rendering
  setRequestLocale(locale)

  return <Journey />
}
