import Link from 'next/link'
import { FestivalDate, Logo } from '@/components'
import MenuItems from './menu-items'
import MobileMenu from './mobile-menu'

export default function Header({ lang }: { lang: string }) {
  return (
    <div className="Header">
      <div className="Desktop hidden lg:block w-full fixed top-0 left-0 right-0 z-40 container mix-blend-difference">
        <div className="w-full h-(--header-height) md:w-auto flex items-center justify-between gap-8">
          <Link href="/" className="no-underline grow-0 shrink-0 w-24">
            <Logo />
          </Link>

          <div className="flex items-center gap-x-6">
            <FestivalDate lang={lang} />

            <div className="flex items-center *:leading-none *:whitespace-nowrap gap-x-4 *:no-underline *:text-white *:text-subhead *:font-light uppercase">
              <MenuItems locale={lang} />
            </div>
          </div>
        </div>
      </div>

      <MobileMenu lang={lang} />
    </div>
  )
}
