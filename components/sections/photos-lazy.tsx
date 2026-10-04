'use client'

import dynamic from 'next/dynamic'

const Photos = dynamic(() => import('./photos'), {
  ssr: false,
  loading: () => <section className="section" aria-hidden="true" />,
})

export default function PhotosLazy() {
  return <Photos />
}
