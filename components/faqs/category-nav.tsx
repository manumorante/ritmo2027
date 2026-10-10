'use client'

import cx from 'clsx'
import { useEffect, useRef, useState } from 'react'

type Category = { id: string; title: string }

export default function FaqCategoryNav({ categories }: { categories: Category[] }) {
  const [active, setActive] = useState(categories[0]?.id)
  const listRef = useRef<HTMLDivElement>(null)

  // Highlight the category whose section is under the sticky bars
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-130px 0px -60% 0px' },
    )
    for (const { id } of categories) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [categories])

  // Keep the active chip centred in the horizontal list on narrow screens
  useEffect(() => {
    const list = listRef.current
    const chip = list?.querySelector<HTMLElement>(`[href="#${active}"]`)
    if (!list || !chip) return
    list.scrollTo({
      left: chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2,
      behavior: 'smooth',
    })
  }, [active])

  return (
    <nav
      aria-label="FAQ categories"
      className="sticky top-(--header-height) z-10 bg-white/95 backdrop-blur">
      <div
        ref={listRef}
        className="subcontainer relative flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
        {categories.map(({ id, title }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id}
            className={cx(
              'shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-subhead no-underline transition-colors',
              active === id
                ? 'border-primary bg-primary text-white'
                : 'border-neutral-300 text-neutral-700',
            )}>
            {title}
          </a>
        ))}
      </div>
    </nav>
  )
}
