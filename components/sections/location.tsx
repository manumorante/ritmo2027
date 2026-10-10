'use client'

import { useTranslations } from 'next-intl'
import { links } from '@/config/links'

export default function Location() {
  const t = useTranslations('location')

  return (
    <div className="Section py-20 lg:py-40 bg-white">
      <div className="container text-center">
        <p className="text-title text-primary text-center mb-4">
          {t.rich('large', {
            br: () => <br />,
          })}
        </p>
        <a target="_blank" className="no-underline" href={links.googleMapsPlaceLink} rel="noopener">
          Google Maps →
        </a>
      </div>
    </div>
  )
}
