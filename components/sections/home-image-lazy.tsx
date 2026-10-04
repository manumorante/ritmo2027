'use client'

import dynamic from 'next/dynamic'

const HomeImage = dynamic(() => import('./home-image'), {
  ssr: false,
  loading: () => (
    <section
      className="max-w-7xl h-[60svh] md:h-[400px] lg:h-[580px] lg:mx-auto"
      aria-hidden="true"
    />
  ),
})

export default function HomeImageLazy() {
  return <HomeImage />
}
