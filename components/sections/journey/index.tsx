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
  const tTickets = await getTranslations('tickets')
  const artists = getPublishedArtists()
  const ticker = artists.map(({ id, name }) => <span key={id}>{name}</span>)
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
            <h1>
              <Image src="/2027/ritmo.svg" width={310} height={105} alt="RIT/MO" priority />
              <span>2027</span>
            </h1>
            <div className="date-place">
              <span className="date">
                <time dateTime="2027-05-28">28.05</time>—<time dateTime="2027-05-29">29.05</time>
              </span>
              <Link className="location" href="/location">
                Sierra Elvira
                <br />
                Atarfe, Granada
              </Link>
            </div>
            <div className="intro-actions">
              <a href="#lineup" className="primary">
                <span>{t('viewLineup')}</span>
                <Arrow d="M12 1V22M2 12L12 22L22 12" />
              </a>
              <Film closeLabel={t('close')}>Aftermovie</Film>
            </div>
          </div>
          <div className="metadata">
            <span className="sale">{tTickets('generalOnSale')}</span>
            <span className="coords">37°14′11″N &nbsp; 3°41′16″W</span>
          </div>
        </section>

        <div className="ribbon" aria-hidden="true">
          <div>{ticker}</div>
          <div>{ticker}</div>
        </div>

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
