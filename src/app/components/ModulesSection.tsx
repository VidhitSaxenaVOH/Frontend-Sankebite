// 'use client'

// import Image from 'next/image'
// import { useState } from 'react'

// type Module = {
//   id: number
//   title: string
//   subtitle: string
//   image: string
// }

// const modules: Module[] = [
//   {
//     id: 1,
//     title: 'UNDERSTANDING SNAKEBITE',
//     subtitle: 'EPIDEMIOLOGY, CLASSIFICATION & EARLY INTERVENTION',
//     image: '/modules/module1.png',
//   },
//   {
//     id: 2,
//     title: 'MODULE 2 TITLE',
//     subtitle: 'SUBTITLE FOR MODULE 2',
//     image: '/modules/module2.png',
//   },
//   {
//     id: 3,
//     title: 'MODULE 3 TITLE',
//     subtitle: 'SUBTITLE FOR MODULE 3',
//     image: '/modules/module3.png',
//   },
//   {
//     id: 4,
//     title: 'MODULE 4 TITLE',
//     subtitle: 'SUBTITLE FOR MODULE 4',
//     image: '/modules/module4.png',
//   },
//   {
//     id: 5,
//     title: 'MODULE 5 TITLE',
//     subtitle: 'SUBTITLE FOR MODULE 5',
//     image: '/modules/module5.png',
//   },
//   {
//     id: 6,
//     title: 'MODULE 6 TITLE',
//     subtitle: 'SUBTITLE FOR MODULE 6',
//     image: '/modules/module6.png',
//   },
// ]

// const ModulesSection = () => {
//   const [selectedModule, setSelectedModule] = useState(modules[0])

//   return (
//     <section className="relative w-full bg-[#fff5e1] py-10 overflow-hidden">
//       <div className="max-w-6xl mx-auto px-4 text-center">
//         {/* Title */}
//         <h2 className="text-2xl md:text-3xl font-extrabold text-blue-700 uppercase">
//           Our Comprehensive Modules
//         </h2>

//         {/* Subtitle */}
//         <p className="mt-2 text-gray-700 mb-6">
//           Dive deep into the science and practice of snakebite management with our structured learning path.
//         </p>

//         {/* Module Tabs */}
//         <div className="flex flex-wrap justify-center space-x-4 mb-6">
//           {modules.map((mod) => (
//             <button
//               key={mod.id}
//               onClick={() => setSelectedModule(mod)}
//               className={`text-sm font-semibold uppercase tracking-wide border-b-2 px-2 py-1 ${
//                 selectedModule.id === mod.id
//                   ? 'text-blue-700 border-blue-700'
//                   : 'text-gray-600 border-transparent hover:border-gray-400'
//               }`}
//             >
//               Module {mod.id}
//             </button>
//           ))}
//         </div>

//         {/* Module Content */}
//         <div className="bg-white p-6 rounded-lg shadow-md relative z-10">
//           <h3 className="text-xl md:text-3xl font-bold uppercase mb-2">
//             Module {selectedModule.id}: {selectedModule.title}
//           </h3>
//           <p className="text-lg text-blue-800 font-semibold mb-4">
//             {selectedModule.subtitle}
//           </p>

//           {/* CTA Button */}
//           <button className="bg-blue-700 text-white font-semibold px-5 py-2 rounded hover:bg-blue-800 transition duration-200">
//             Explore All Modules
//           </button>
//         </div>
//       </div>

//       {/* Background Image */}
//       <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-0 opacity-100">
//         <Image
//           src={selectedModule.image}
//           alt={selectedModule.title}
//           width={500}
//           height={300}
//           className="object-contain"
//         />
//       </div>
//     </section>
//   )
// }

// export default ModulesSection


'use client'
import React, { useState } from 'react';
import Image from 'next/image';

interface Module {
    id: number;
    backgroundImage: string;
}

const ModuleSection: React.FC = () => {
    const modules: Module[] = [
        { id: 1, backgroundImage: '/module1-bg.jpg' },
        { id: 2, backgroundImage: '/module2-bg.jpg' },
        { id: 3, backgroundImage: '/module3-bg.jpg' },
        { id: 4, backgroundImage: '/module4-bg.jpg' },
        { id: 5, backgroundImage: '/module5-bg.jpg' },
        { id: 6, backgroundImage: '/module6-bg.jpg' },
    ];

    const [selectedModule, setSelectedModule] = useState<number>(1);

    return (
        <div className="relative w-full min-h-screen flex items-center justify-center text-white overflow-hidden">
            {/* Background Image */}
            <div className="absolute top-0 left-0 w-full h-full -z-10">
                <Image
                    src={modules.find(m => m.id === selectedModule)?.backgroundImage || ''}
                    alt={`Module ${selectedModule} background`}
                    layout="fill"
                    objectFit="cover"
                    quality={100}
                    className="transition-opacity duration-500 ease-in-out"
                    priority
                />
            </div>

            <div className='flex flex-col justify-center items-center'>
                {/* Content Overlay */}
                <div>
                    <div className="max-w-[1200px] w-[95%] text-center p-4 sm:p-6 md:p-8 bg-transparent rounded-xl m-4 sm:m-6 md:m-8">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] mb-2 sm:mb-3 md:mb-4 font-bold text-blue-600">
                            OUR COMPREHENSIVE MODULES
                        </h2>
                        <p className="text-sm sm:text-base md:text-lg lg:text-[1.2rem] mb-4 sm:mb-6 md:mb-8 text-black">
                            Dive deep into the science and practice of snakebite management with our structured learning path.
                        </p>

                        {/* Module Buttons */}
                        <div className="flex flex-wrap justify-center gap-1 sm:gap-1 md:gap-2 mb-4 sm:mb-6 md:mb-8">
                            {modules.map((module) => (
                                <button
                                    key={module.id}
                                    className={`px-3 py-1 sm:px-4 sm:py-2 md:px-5 md:py-2 lg:px-6 lg:py-3 text-xs sm:text-sm md:text-base font-semibold  transition-all duration-300 ease-in-out text-black
                ${selectedModule === module.id
                                            ? 'bg-white text-black [text-shadow:none]'
                                            : 'bg-transparent hover:bg-white/20'}`}
                                    onClick={() => setSelectedModule(module.id)}
                                >
                                    MODULE {module.id}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className='items-center'>

                        {/* Explore Button */}
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 sm:px-5 sm:py-2 md:px-6 md:py-3 lg:px-8 lg:py-4 rounded-md font-semibold text-xs sm:text-sm md:text-base mt-2 sm:mt-3 md:mt-4 transition-all duration-300 ease-in-out [text-shadow:_1px_1px_2px_rgba(0,0,0,0.5)]">
                            Explore All Modules
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default ModuleSection;