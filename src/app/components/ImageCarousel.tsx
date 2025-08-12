// import React from 'react'
// import { CardCarousel } from "@/components/ui/card-carousel"


// const ImageCarousel = () => {

//     const images = [
//     { src: "/card/1.png", alt: "Image 1" },
//     { src: "/card/2.png", alt: "Image 2" },
//     { src: "/card/3.png", alt: "Image 3" },
//   ]


//   return (
//     <div className="pt-20 pb-20">
//         <div className='text-5xl text-center text-blue-700 font-bold mb-10 capitalize'>
//             Statistics
//         </div>
//       <CardCarousel
//         images={images}
//         autoplayDelay={2000}
//         showPagination={true}
//         showNavigation={true}
//       />
//     </div>
//   )
// }

// export default ImageCarousel

import React from "react"
import { CardCarousel } from "@/components/ui/card-carousel"
import Image from "next/image"

const ImageCarousel = () => {
  const images = [
    { src: "/card/1.png", alt: "Image 1" },
    { src: "/card/2.png", alt: "Image 2" },
    { src: "/card/3.png", alt: "Image 3" },
  ]

  return (
    <div className="relative w-full h-full pt-16 pb-20">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/image-corousel.png" // replace with your actual image path
          alt="Background"
          fill
          className="object-cover rotate-0"
          priority
        />
        {/* Optional: semi-transparent dark overlay */}
        {/* <div className="absolute inset-0 bg-black/30"></div> */}
      </div>

      {/* Section Content */}
      <div className="relative z-10">
        <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-700 text-center mb-6 tracking-wide max-w-7xl mx-auto leading-tight">
                STATISTICS
            </h1>
        </div>
        <CardCarousel
          images={images}
          autoplayDelay={2000}
          showPagination={true}
          showNavigation={true}
        />
      </div>
    </div>
  )
}

export default ImageCarousel
