// 'use client'

// import Image from 'next/image'
// import React from 'react'

// const OverviewSection: React.FC = () => {
//   return (
//     <section className="py-12 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Title */}
//         <h2 className="text-3xl md:text-5xl font-bold text-center text-blue-600 mb-6 uppercase">
//           Overview
//         </h2>

//         {/* Subtitle */}
//         <p className="text-center text-gray-800 text-lg font-semibold mb-10">
//           NATIONAL INITIATIVE ON SNAKEBITE ENVENOMATION: STRENGTHENING INDIA’S MEDICAL RESPONSE <br />
//           SNAKE BITE MANAGEMENT CERTIFICATION (SBMC)
//         </p>

//         {/* Grid Layout */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
//           {/* Image */}
//           <div className="flex justify-center">
//             <Image
//               src="/snakebite.png" // make sure this is in your public folder
//               alt="Snake bite illustration"
//               width={300}
//               height={300}
//               className="rounded-md"
//             />
//           </div>

//           {/* Description */}
//           <div className="text-gray-700 text-justify leading-relaxed">
//             <p className="mb-4">
//               Snakebite envenomation continues to be one of the most neglected yet critical public health challenges in India, contributing significantly to the country’s preventable mortality and long-term morbidity—especially in rural and underserved regions.
//             </p>
//             <p className="mb-4">
//               This national training initiative, developed in partnership with the Government of India, aims to equip healthcare professionals across the country with the skills, knowledge, and tools required to effectively combat the burden of snakebite envenomation.
//             </p>
//             <p className="mb-4">
//               The course offers a deep dive into the epidemiology of snakebite in India, exploring high-risk populations, ecological and geographic influences, and the systemic gaps that lead to delayed or inadequate care. It also provides scientific grounding through modules covering the molecular, biochemical, and immunological characteristics of venom and their clinical implications.
//             </p>
//             <p className="mb-4">
//               Designed for frontline clinicians, emergency responders, community health workers, and public health officials, the program integrates expert-led lectures, interactive case-based discussions, and practical modules.
//             </p>
//             <p>
//               Real-world insights and experience-sharing from leading toxicologists and emergency care specialists will further enhance the learning process. By the end of this training, participants will be better prepared to diagnose, manage, and respond to snakebite cases—contributing meaningfully to India’s national efforts in reducing snakebite-related deaths and disabilities.
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default OverviewSection


'use client'

import Image from 'next/image'
import React, { useState } from 'react'

const OverviewSection: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false)

  const shortText = "Snakebite envenomation continues to be one of the most neglected yet critical public health challenges in India, contributing significantly to the country's preventable mortality and long-term morbidity—especially in rural and underserved regions. This national training initiative, developed in partnership with the Government of India, aims to equip healthcare professionals across the country with the skills, knowledge, and tools required to effectively combat the burden of snakebite envenomation."

  const fullText = (
    <>
      <p className="">
        Snakebite envenomation continues to be one of the most neglected yet critical public health challenges in India, contributing significantly to the country's preventable mortality and long-term morbidity—especially in rural and underserved regions.
      </p>
      <p className="">
        This national training initiative, developed in partnership with the Government of India, aims to equip healthcare professionals across the country with the skills, knowledge, and tools required to effectively combat the burden of snakebite envenomation.
      </p>
      <p className="">
        The course offers a deep dive into the epidemiology of snakebite in India, exploring high-risk populations, ecological and geographic influences, and the systemic gaps that lead to delayed or inadequate care. It also provides scientific grounding through modules covering the molecular, biochemical, and immunological characteristics of venom and their clinical implications.
      </p>
      <p className="">
        Designed for frontline clinicians, emergency responders, community health workers, and public health officials, the program integrates expert-led lectures, interactive case-based discussions, and practical modules.
      </p>
      <p>
        Real-world insights and experience-sharing from leading toxicologists and emergency care specialists will further enhance the learning process. By the end of this training, participants will be better prepared to diagnose, manage, and respond to snakebite cases—contributing meaningfully to India's national efforts in reducing snakebite-related deaths and disabilities.
      </p>
    </>
  )

  return (
    <section className="py-6 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold text-center text-blue-600 mb-6 uppercase">
          Overview
        </h2>

        {/* Subtitle */}
        <p className="text-center text-gray-800 text-lg font-semibold mb-10">
          NATIONAL INITIATIVE ON SNAKEBITE ENVENOMATION: STRENGTHENING INDIA'S MEDICAL RESPONSE <br />
          SNAKE BITE MANAGEMENT CERTIFICATION (SBMC)
        </p>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Image */}
          <div className="flex justify-center">
            <Image
              src="/overview-back.png" // make sure this is in your public folder
              alt="Snake bite illustration"
              width={600}
              height={700}
              className=""
            />
          </div>

          {/* Description */}
          <div className="text-gray-700 text-justify leading-relaxed">
            {isExpanded ? (
              fullText
            ) : (
              <p className="mb-4">
                {shortText}
              </p>
            )}
            
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              {isExpanded ? 'Read Less' : 'Read More'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OverviewSection