'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Button } from '@/components'

export default function Buy() {
  const locale = useLocale()
  const t = useTranslations('generic')

  return (
    <Button href={`/${locale}/tickets`}>
      <div>{t('buyTickets')}</div>
    </Button>
  )
}
