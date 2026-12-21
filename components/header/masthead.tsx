'use client'

import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { type MouseEvent, useEffect, useRef } from 'react'
import { links } from '@/config/links'
import { Link, routing, usePathname } from '@/lib/i18n'
import type { MenuItem } from '@/types'
import { Arrow, out } from '../sections/journey/icons'

const info = ['accommodation', 'airports', 'faqs']

function Languages() {
  const active = useLocale()
  const pathname = usePathname()
  const [first, second] = routing.locales.map((locale) => (
    <Link
      key={locale}
      href={pathname}
      locale={locale}
      lang={locale}
      scroll={false}
      aria-current={locale === active ? 'true' : undefined}>
      {locale.toUpperCase()}
    </Link>
  ))
  return (
    <div className="languages">
      {first}
      <span>/</span>
      {second}
    </div>
  )
}

export default function Masthead() {
  const t = useTranslations()
  const items = t.raw('menu') as MenuItem[]
  const page = (href: string) => (
    <Link key={href} href={`/${href}`}>
      {items.find((item) => item.href === href)?.title}
    </Link>
  )
  const menu = useRef<HTMLDialogElement>(null)
  const details = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const flyout = details.current
    if (!flyout) return
    const onClick = (event: globalThis.MouseEvent) => {
      if (!flyout.contains(event.target as Node)) flyout.open = false
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !flyout.open) return
      flyout.open = false
      flyout.querySelector('summary')?.focus()
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  function closeOnLink(event: MouseEvent<HTMLDialogElement>) {
    if ((event.target as Element).closest('a')) event.currentTarget.close()
  }

  const main = (
    <>
      <a href="#festival">Festival</a>
      <a href="#lineup">Line-up</a>
      {page('location')}
    </>
  )
  const more = (
    <>
      {info.map(page)}
      <a href={links.instagram}>Instagram</a>
    </>
  )

  return (
    <>
      <header className="masthead">
        <a className="brand" href="#inicio">
          <Image src="/2027/ritmo.svg" width={310} height={105} alt="RIT/MO" priority />
        </a>
        <nav className="desktop-nav">
          {main}
          <details ref={details}>
            <summary>
              Info
              <svg width="12" height="9" viewBox="0 0 12 9" aria-hidden="true">
                <path d="M1 2l5 5 5-5" />
              </svg>
            </summary>
            <div className="flyout">{more}</div>
          </details>
        </nav>
        <div className="actions">
          <Languages />
          <a className="ticket" href={links.tickets} target="_blank" rel="noopener noreferrer">
            <span>{t('journey.tickets')}</span>
            <Arrow d={out} />
          </a>
          <button
            className="burger"
            type="button"
            aria-label={t('journey.menu')}
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}>
            <svg viewBox="0 0 28 24" aria-hidden="true">
              <path d="M1 8H27M1 16H27" />
            </svg>
          </button>
        </div>
      </header>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: closes after following a link, by mouse or keyboard. */}
      <dialog className="menu" ref={menu} aria-label={t('journey.menu')} onClick={closeOnLink}>
        <form method="dialog">
          <button className="close" type="submit" aria-label={t('journey.close')}>
            ×
          </button>
        </form>
        <nav>
          {main}
          {more}
        </nav>
        <Languages />
      </dialog>
    </>
  )
}
