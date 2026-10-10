import { setRequestLocale } from 'next-intl/server'
import { Hero, HomeImageLazy, Location, PhotosLazy } from '@/components'

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  // Enable static rendering
  setRequestLocale(locale)

  return (
    <main>
      <Hero />
      <div className="header-flat" />
      <HomeImageLazy />
      <Location />
      <PhotosLazy />
    </main>
  )
}
