// 'use client';

// import React from 'react';
// import {
//   FileText,
//   Video,
//   Info,
// } from 'lucide-react';

// interface MaterialItem {
//   icon: React.ReactNode;
//   title: string;
//   description: string;
//   linkText: string;
//   linkHref: string;
// }

// const IecMaterials: React.FC = () => {
//   const materials: MaterialItem[] = [
//     {
//       icon: <FileText size={40} className="text-blue-600" />,
//       title: 'Fact Sheets',
//       description: 'Downloadable PDFs on various aspects of snakebite.',
//       linkText: 'Download Now',
//       linkHref: '#',
//     },
//     {
//       icon: <Video size={40} className="text-blue-600" />,
//       title: 'Educational Videos',
//       description: 'Visual guides for practical demonstrations.',
//       linkText: 'Watch videos',
//       linkHref: '#',
//     },
//     {
//       icon: <Info size={40} className="text-blue-600" />,
//       title: 'Infographics',
//       description: 'Shareable visual summaries for quick learning.',
//       linkText: 'View Infographics',
//       linkHref: '#',
//     },
//   ];

//   return (
//     <section className="py-12 px-4 bg-[url('/background.jpg')] bg-cover bg-center text-center text-gray-800">
//       <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-white">
//         IEC MATERIALS & RESOURCES
//       </h2>
//       <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {materials.map((item, index) => (
//           <div
//             key={index}
//             className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center transition-transform hover:scale-105"
//           >
//             {item.icon}
//             <h3 className="text-xl font-semibold mt-4">{item.title}</h3>
//             <p className="text-sm text-gray-600 mt-2">{item.description}</p>
//             <a
//               href={item.linkHref}
//               className="mt-4 text-blue-600 font-medium hover:underline"
//             >
//               {item.linkText}
//             </a>
//           </div>
//         ))}
//       </div>
//       <div className="mt-10">
//         <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition">
//           View All Materials
//         </button>
//       </div>
//     </section>
//   );
// };

// export default IecMaterials;

import React from 'react';

const IecMaterials = () => {
  const materials = [
    {
      title: 'Fact Sheets',
      description: 'Downloadable PDFs on various aspects of snakebite.',
      linkText: 'Download Now',
      linkHref: '#',
    },
    {
      title: 'Educational Videos',
      description: 'Visual guides for practical demonstrations.',
      linkText: 'Watch videos',
      linkHref: '#',
    },
    {
      title: 'Infographics',
      description: 'Shareable visual summaries for quick learning.',
      linkText: 'View Infographics',
      linkHref: '#',
    },
  ];

  return (
    <section 
      className="py-16 text-center relative max-w-screen"
    //   style={{
    //     backgroundImage: `linear-gradient(rgba(139, 69, 19, 0.7), rgba(139, 69, 19, 0.7)), url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23DEB887"/></svg>')`,
    //     backgroundSize: 'cover',
    //     backgroundPosition: 'center'
    //   }}
     style={{
        backgroundImage: `url('/iec-back.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <h2 className="text-4xl font-bold mb-12 text-white tracking-wide">
        IEC MATERIALS & RESOURCES
      </h2>
      <div className="max-w-5xl mx-auto grid grid-row-1 md:grid-cols-3 gap-10 mb-12">
        {materials.map((item, index) => (
          <div
            key={index}
            className="bg-white/60 backdrop-blur-md rounded-2xl shadow-lg p-8 flex flex-col items-center transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl"
          >
            <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-md">
              {index === 0 && (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                  <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                </svg>
              )}
              {index === 1 && (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                  <path d="M17,10.5V7A1,1 0 0,0 16,6H4A1,1 0 0,0 3,7V17A1,1 0 0,0 4,18H16A1,1 0 0,0 17,17V13.5L21,17.5V6.5L17,10.5Z" />
                </svg>
              )}
              {index === 2 && (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                  <path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" />
                </svg>
              )}
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">{item.title}</h3>
            <p className="text-gray-600 mb-6 leading-relaxed text-center">
              {item.description}
            </p>
            <a
              href={item.linkHref}
              className="text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200"
            >
              {item.linkText}
            </a>
          </div>
        ))}
      </div>
      <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 items-center">
        View All Materials
      </button>
    </section>
  );
};

export default IecMaterials;