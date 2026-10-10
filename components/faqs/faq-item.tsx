'use client'

import { PlusIcon } from '@heroicons/react/24/outline'
import cx from 'clsx'
import { useEffect, useId, useState } from 'react'

export default function FaqItem({
  id,
  question,
  children,
}: {
  id: string
  question: string
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  // Deep links (#section-item) open their answer
  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === `#${id}`) setOpen(true)
    }
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [id])

  // Reflect the open question in the URL so it can be shared; replaceState avoids
  // the hash jump and extra history entries
  const toggle = () => {
    const next = !open
    setOpen(next)
    const { pathname, search, hash } = window.location
    if (next) window.history.replaceState(null, '', `#${id}`)
    else if (hash === `#${id}`) window.history.replaceState(null, '', pathname + search)
  }

  return (
    <div
      id={id}
      className="scroll-mt-26 md:scroll-mt-24 xl:scroll-mt-12 border-b border-neutral-200">
      <h4>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={toggle}
          className="flex w-full min-h-14 cursor-pointer items-center justify-between gap-4 py-4 text-left text-2xl font-semibold md:text-lg md:font-medium">
          <span>{question}</span>
          <PlusIcon
            aria-hidden="true"
            className={cx(
              'size-6 shrink-0 text-primary transition-transform duration-250 motion-reduce:transition-none',
              open && 'rotate-45',
            )}
          />
        </button>
      </h4>

      {/* Answer stays in the DOM (SSR, find-in-page); grid rows animate its height */}
      <div
        id={panelId}
        inert={!open}
        className={cx(
          'grid transition-[grid-template-rows,opacity] duration-250 ease-out motion-reduce:transition-none',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}>
        <div className="overflow-hidden">
          <div className="pb-5 text-2xl text-neutral-700 md:text-lg">{children}</div>
        </div>
      </div>
    </div>
  )
}
