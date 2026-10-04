'use client'

import { motion, useScroll, useTransform } from 'framer-motion'

export default function ArtistImage({ image }: { image?: string }) {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])

  return (
    <section className="relative overflow-hidden">
      {/** biome-ignore lint/performance/noImgElement: <Using Motion> */}
      <motion.img
        className="w-full subcontainer h-[500px] lg:h-[800px] object-cover object-center"
        src={`/artists/${image}`}
        style={{ y }}
        width={1000}
        height={500}
      />
    </section>
  )
}
