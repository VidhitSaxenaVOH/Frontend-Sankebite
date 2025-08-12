'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'

type HeroCarouselProps = {
  images: string[]
  interval?: number // in milliseconds
  title: string
  subtitle: string
}

const HeroCarousel: React.FC<HeroCarouselProps> = ({
  images,
  interval = 3000,
  title,
  subtitle,
}) => {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % images.length)
    }, interval)
    return () => clearInterval(timer)
  }, [images.length, interval])

  return (
    <div className="relative w-full h-[700px] overflow-hidden mt-2">
      {/* Background Images with Fade */}
      {images.map((img, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <Image
            src={img}
            alt={`Hero background ${idx}`}
            fill
            className="object-fit"
            priority={idx === 0}
          />
        </div>
      ))}

      {/* Overlay Text */}
     <div className="absolute inset-0 flex items-center justify-start z-20 text-white px-8 bg-black/40">
  <div className="max-w-5xl">
    <h1 className="text-4xl md:text-6xl font-bold mb-4">{title}</h1>
    <p className="text-lg md:text-2xl">{subtitle}</p>
  </div>
</div>


      {/* Indicators */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`w-3 h-3 rounded-full transition-colors ${
              activeIndex === idx ? 'bg-white' : 'bg-gray-400'
            }`}
          ></button>
        ))}
      </div>
    </div>
  )
}

export default HeroCarousel
