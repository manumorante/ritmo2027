// Locale types
export type Locale = 'en' | 'es'

// Artist types (intro/bio are now in translation files)
export type Artist = {
  id: string
  name: string
  image?: string
  session?: string
  session_id?: string
  b2b?: boolean
  br?: boolean
}

// Menu types
export type MenuItem = {
  title: string
  href: string
}

// Props types
export interface RootLayoutProps {
  children: React.ReactNode
  params: Promise<{
    locale: string
  }>
}
