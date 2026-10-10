'use client'

import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { Lang } from '@/components'
import { links } from '@/config/links'
import Facebook from './icons/facebook'
import Instagram from './icons/instagram'

export default function Footer() {
  const locale = useLocale()
  const t = useTranslations('generic')

  return (
    <footer className="w-full py-8">
      <div className="container">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-4">
          {/* FooterLinks */}
          <div className="FooterLinks flex gap-4 text-neutral-600 *:no-underline">
            <Link href={`/${locale}/privacy`} target="_blank">
              {t('privacy')}
            </Link>

            <Link href={`/${locale}/legal`} target="_blank">
              {t('legal')}
            </Link>
          </div>

          {/* SocialIcons */}
          <div className="SocialIcons flex items-center gap-4">
            <Lang
              className="text-neutral-600 no-underline font-bold mr-1 cursor-pointer"
              lang={locale}
            />

            <Link className="text-neutral-500" href={links.instagram} target="_blank">
              <Instagram />
            </Link>

            <Link className="text-neutral-500" href={links.facebook} target="_blank">
              <Facebook />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
