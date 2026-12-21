import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import type { CSSProperties } from 'react'
import { preload } from 'react-dom'
import { getPublishedArtists } from '@/lib/data'
import { Link } from '@/lib/i18n'
import Film from './film'
import { Arrow, down, up } from './icons'
import JourneyMotion from './journey-motion'
import { stops } from './scene/timeline'

// Document order of the sections that follow the hero.
const anchors = Object.entries(stops).map(([id, at], i) => ({
  id,
  style: { '--section': i + 1, '--at': at } as CSSProperties,
}))

export default async function Journey() {
  const t = await getTranslations('journey')
  const artists = getPublishedArtists()
  preload('/2027/woodland.webp', { as: 'image' })

  return (
    <JourneyMotion>
      {anchors.map(({ id, style }) => (
        <span key={id} id={id} className="stop" style={style} aria-hidden="true" />
      ))}
      <div className="stage">
        <div className="wash" aria-hidden="true" />
        <div className="artwork" aria-hidden="true">
          <div className="ghost" />
          <div className="landscape" />
          <div className="sky-details">
            <i />
            <i />
          </div>
          <div className="botanical-details">
            <div className="block left" />
            <div className="block right" />
            <div className="grid left" />
            <div className="grid right" />
            <div className="haze" />
          </div>
        </div>

        <section className="hero" aria-label="RIT/MO 2027">
          <div className="intro">
            <h1>RIT/MO 2027</h1>
            <p className="date">
              <time dateTime="2027-05-28">28</time>—<time dateTime="2027-05-29">29.05.2027</time>
            </p>
            <Link className="place" href="/location">
              Sierra Elvira
              <br />
              Atarfe, Granada
            </Link>
            <a href="#lineup" className="primary">
              <span>{t('viewLineup')}</span>
              <Arrow d={down} />
            </a>
          </div>
        </section>

        <section className="lineup" aria-label="Line-up" tabIndex={-1}>
          <h2>
            Line-up <span>{t('firstWave')}</span>
          </h2>
          <ul>
            {artists.map(({ id, name }) => (
              <li key={id}>{name}</li>
            ))}
          </ul>
          <p>{t('moreArtists')}</p>
          <a className="back next" href="#festival">
            <span>{t('festival')}</span>
            <Arrow d={down} />
          </a>
        </section>

        <section className="festival" aria-label={t('festival')} tabIndex={-1}>
          <div className="reveal" aria-hidden="true">
            <div className="dusk" />
            <div className="shard rear" />
            <Image
              className="canopy"
              src="/2027/canopy.webp"
              width={1280}
              height={853}
              alt=""
              unoptimized
              loading="eager"
              fetchPriority="low"
            />
            <div className="shard front" />
            <div className="opening">
              <Image
                className="crowd"
                src="/2027/crowd.webp"
                width={1500}
                height={1000}
                alt=""
                unoptimized
                loading="eager"
                fetchPriority="low"
              />
            </div>
            <div className="traces" />
            <i className="petal curl" />
            <i className="petal wine" />
            <i className="petal rose" />
          </div>
          <div className="festival-copy">
            <p className="eyebrow">{t('dates')}</p>
            <h2>{t('festival')}</h2>
            <p className="statement">{t('statement')}</p>
          </div>
          <a href="#noche" className="night-link">
            <span>{t('atNight')}</span>
            <Arrow d={down} />
          </a>
        </section>

        <section className="night" aria-label={t('atNight')} tabIndex={-1}>
          <div className="night-copy">
            <p className="eyebrow">Sierra Elvira</p>
            <h2>{t.rich('nightTitle', { br: () => <br /> })}</h2>
            <Film closeLabel={t('close')}>
              <span>
                {t('watchFilm')}
                <small>RIT/MO 2025</small>
              </span>
            </Film>
          </div>
          <a className="back" href="#inicio">
            <Arrow d={up} />
            <span>{t('backToTop')}</span>
          </a>
        </section>
      </div>
    </JourneyMotion>
  )
}
