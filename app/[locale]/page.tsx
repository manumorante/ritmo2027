import { setRequestLocale } from 'next-intl/server'
import { Hero, HomeImageLazy, Location, PhotosLazy } from '@/components'
import { fullSiteEnabled } from '@/config/site'

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  // Enable static rendering
  setRequestLocale(locale)

  return (
    <main>
      <Hero />
      {fullSiteEnabled && (
        <>
          <div className="header-flat" />
          <HomeImageLazy />
          <Location />
          <PhotosLazy />
        </>
      )}
    </main>
  )
}
