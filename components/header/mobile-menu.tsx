'use client'

import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { useCallback, useEffect, useId, useState } from 'react'
import { FestivalDate, Logo } from '@/components'
import Lang from '../ui/lang'
import MenuItems from './menu-items'

export default function MobileMenu({ lang }: { lang: string }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  const closeMenu = useCallback(() => setOpen(false), [])
  const toggleMenu = () => setOpen((v) => !v)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, closeMenu])

  return (
    <>
      {/* Top bar (keeps mix-blend-difference) */}
      <div className="BurgerMenu mix-blend-difference lg:hidden flex items-center justify-between gap-2 fixed top-0 left-0 right-0 z-40 px-gutter h-(--header-height)">
        <Link href="/" className="no-underline grow-0 shrink-0 w-24" onClick={closeMenu}>
          <Logo />
        </Link>

        <div className="flex items-center gap-x-4">
          <FestivalDate lang={lang} />

          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={toggleMenu}
            className="grow-0 shrink-0">
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            {open ? (
              <XMarkIcon className="w-9 h-9 text-white" />
            ) : (
              <Bars3Icon className="w-9 h-9 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Off-canvas layer (outside mix-blend-difference) */}
      <div
        className={[
          'lg:hidden fixed inset-0 z-50',
          'transition-opacity duration-300',
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        ].join(' ')}
        aria-hidden={!open}>
        {/* Fullscreen panel */}
        <div id={panelId} role="dialog" aria-modal="true" className="absolute inset-0 bg-white">
          {/* Header (align close button with burger position) */}
          <div className="lg:hidden flex items-center justify-between gap-2 fixed top-0 left-0 right-0 z-50 px-gutter h-(--header-height)">
            <Link href="/" className="no-underline grow-0 shrink-0 w-24" onClick={closeMenu}>
              <Logo />
            </Link>

            <div className="flex items-center gap-x-4">
              <FestivalDate lang={lang} />

              <button
                type="button"
                onClick={closeMenu}
                className="grow-0 shrink-0 text-neutral-900">
                <span className="sr-only">Close menu</span>
                <XMarkIcon className="w-9 h-9" />
              </button>
            </div>
          </div>

          {/* Centered menu */}
          <div className="h-full w-full pt-(--header-height) flex items-center justify-center">
            <div className="w-full px-6 flex flex-col items-center gap-10">
              <nav className="flex flex-col items-center justify-center gap-6 text-center [&_a]:text-title [&_a]:text-neutral-900 [&_a]:uppercase [&_a]:no-underline">
                <Link href={`/${lang}`} className="no-underline" onClick={closeMenu}>
                  Home
                </Link>
                <MenuItems locale={lang} onNavigate={closeMenu} />
              </nav>

              <div className="flex justify-center">
                <Lang
                  lang={lang}
                  className="text-neutral-900 uppercase text-label font-light px-4 py-2 border border-neutral-900"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
