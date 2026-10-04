'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { fullSiteEnabled } from '@/config/site'
import type { MenuItem } from '@/types'

export default function MenuItems({
  locale,
  onNavigate,
}: {
  locale: string
  onNavigate?: () => void
}) {
  const t = useTranslations()
  const menuItems = (t.raw('menu') as MenuItem[]).filter(
    (item) => fullSiteEnabled || item.href === 'tickets',
  )

  const getDisabledText = (title: string) => {
    if (locale === 'es') {
      return `${title} (No disponible)`
    }
    return `${title} (Not available)`
  }

  return (
    <>
      {menuItems.map((item) => {
        if (!item.href || item.href === '') {
          return (
            <span key={item.title} className="text-gray-400 cursor-default">
              {getDisabledText(item.title)}
            </span>
          )
        }

        const isExternalLink = item.href.startsWith('https')
        const href = isExternalLink ? item.href : `/${locale}/${item.href}`
        const target = isExternalLink ? '_blank' : '_self'

        return (
          <Link href={href} target={target} key={item.title} onClick={onNavigate}>
            {item.title}
          </Link>
        )
      })}
    </>
  )
}
