import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Buy } from '@/components'
import { getArtistById, getNextArtistById, getPreviousArtistById } from '@/lib/data'

export default async function Artists({
  params,
}: {
  params: Promise<{ locale: string; id: string }>
}) {
  const { locale, id } = await params

  // Enable static rendering
  setRequestLocale(locale)

  if (!getArtistById(id)) notFound()

  const tArtist = await getTranslations({ locale, namespace: `artists.${id}` })

  const artist = getArtistById(id)
  const nextArtist = getNextArtistById(id)
  const previousArtist = getPreviousArtistById(id)
  const playerOptions =
    'color=%23ff5500&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false&visual=false'

  const intro = tArtist('intro')
  const bio = tArtist.rich('bio', {
    p: (chunks) => <p className="mb-4">{chunks}</p>,
    strong: (chunks) => <strong>{chunks}</strong>,
    a: (chunks) => <span>{chunks}</span>,
  })

  return (
    <main className="Artist pb-16">
      {/* <ArtistImage image={artist?.image} /> */}

      <div className="header-flat" />

      <div className="block sticky top-16 py-3  bg-white/80 backdrop-blur">
        <div className="container">
          <h1 className="text-primary font-light text-5xl sm:text-5xl lg:text-7xl my-0">
            {artist?.name}
          </h1>
        </div>
      </div>

      <div className="container">
        <div className=" mb-6">
          {intro && intro.length > 45 && (
            <p className="text-2xl lg:text-4xl mb-14 lg:mb-24">{intro}</p>
          )}

          <div className="subcontainer">
            {artist?.session_id && (
              <div className="mb-10">
                <iframe
                  title="Music player"
                  width="100%"
                  height={166}
                  style={{ border: '0px' }}
                  allow="autoplay"
                  src={`https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/${artist?.session_id}&${playerOptions}`}
                />
              </div>
            )}

            {bio && <div className="text-xl lg:text-xl px-4">{bio}</div>}

            <div className="mt-16 flex justify-center">
              <Buy />
            </div>

            <div className="mt-16 flex justify-between items-center">
              <Link
                className="text-primary text-2xl no-underline"
                href={`/${locale}/artists/${previousArtist?.id}`}>
                ← {previousArtist?.name}
              </Link>

              <Link
                className="text-primary text-2xl no-underline"
                href={`/${locale}/artists/${nextArtist?.id}`}>
                {nextArtist?.name} →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
