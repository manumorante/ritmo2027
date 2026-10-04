'use client'

const TOTAL_PHOTOS = 19

import Image from 'next/image'
import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'

export default function Photos() {
  return (
    <Swiper
      slidesPerView={1}
      spaceBetween={20}
      loop={true}
      autoplay={{
        delay: 3500,
        disableOnInteraction: false,
      }}
      breakpoints={{
        768: {
          slidesPerView: 2,
        },
        1440: {
          slidesPerView: 3,
        },
      }}
      navigation={true}
      modules={[Autoplay, Navigation]}>
      {Array.from({ length: TOTAL_PHOTOS }).map((_, i) => {
        const src = `/photos/${i + 1}.jpg`
        return (
          <SwiperSlide key={src}>
            <Image
              src={src}
              alt="img"
              width={1500}
              height={1000}
              sizes="(min-width: 1440px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover w-full h-full"
            />
          </SwiperSlide>
        )
      })}
    </Swiper>
  )
}
