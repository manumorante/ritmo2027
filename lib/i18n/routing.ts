import { createNavigation } from 'next-intl/navigation'
import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['es', 'en'],
  defaultLocale: 'es',
  localePrefix: 'always',
})

// Navigation helpers (Link, redirect, usePathname, useRouter)
export const { Link, redirect, usePathname, useRouter } = createNavigation(routing)
