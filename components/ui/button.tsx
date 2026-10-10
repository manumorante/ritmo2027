import cx from 'clsx'
import Link from 'next/link'
import type { HTMLAttributeAnchorTarget, ReactNode } from 'react'

export default function Button({
  children,
  href,
  target = '_self',
  rel,
}: {
  children: ReactNode
  href: string
  target?: HTMLAttributeAnchorTarget
  rel?: string
}) {
  const buttonCx = cx(
    'inline-flex',
    'gap-2',
    'w-auto py-4 px-8',

    // Text
    'justify-center',
    'text-label font-medium',
    'text-white',
    'whitespace-nowrap no-underline',
    'bg-black',
  )

  return (
    <Link className={buttonCx} href={href} target={target} rel={rel}>
      {children}
    </Link>
  )
}
