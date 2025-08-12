// 'use client';

// import { useState } from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import { ArrowRight } from 'lucide-react';

// interface ModuleCardProps {
//   id: string;
//   title: string;
//   image: string;
//   isLoading?: boolean;
//   delay?: number;
// }

// const ModuleCard: React.FC<ModuleCardProps> = ({
//   id,
//   title,
//   image,
//   isLoading = false,
//   delay = 0
// }) => {
//   const [imageLoading, setImageLoading] = useState(true);
//   const [isHovered, setIsHovered] = useState(false);

//   // Loading skeleton
//   if (isLoading) {
//     return (
//       <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse"
//            style={{ animationDelay: `${delay}ms` }}>
//         <div className="aspect-video bg-gray-300"></div>
//         <div className="p-6">
//           <div className="h-6 bg-gray-300 rounded mb-4"></div>
//           <div className="h-10 bg-gray-300 rounded"></div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div 
//       className="group bg-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden transform hover:-translate-y-1 animate-fadeInUp"
//       style={{ animationDelay: `${delay}ms` }}
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       {/* Image Container */}
//       <div className="relative aspect-video overflow-hidden">
//         {imageLoading && (
//           <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
//         )}
//         <Image
//           src={image}
//           alt={title}
//           fill
//           className={`object-cover transition-all duration-700 ${
//             isHovered ? 'scale-110' : 'scale-100'
//           } ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
//           onLoad={() => setImageLoading(false)}
//           sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//         />
//       </div>

//       {/* Content */}
//       <div className="p-6">
//         {/* Title */}
//         <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
//           {title}
//         </h3>

       
//         {/* Action Button */}
//          <div className='flex flex-row'>
//             <Link href={`/modules/${id}`}>
//             <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 px-6 rounded-xl font-medium transition-all duration-300 transform group-hover:scale-105 shadow-md hover:shadow-lg flex items-center justify-center space-x-2">
//                 <span>Start Module</span>
//                 <ArrowRight className={`h-4 w-4 transition-transform duration-300 ${
//                 isHovered ? 'translate-x-1' : 'translate-x-0'
//                 }`} />
//             </button>
//             </Link>
//          </div>
//       </div>

//     </div>
//   );
// };

// 'use client';

// import { useState, useEffect } from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import { ArrowRight } from 'lucide-react';
// import axios from 'axios';

// interface ModuleCardProps {
//   id: string; // This is the courseId
//   title: string;
//   image: string;
//   isLoading?: boolean;
//   delay?: number;
// }

// const ModuleCard: React.FC<ModuleCardProps> = ({
//   id: courseId,
//   title,
//   image,
//   isLoading = false,
//   delay = 0
// }) => {
//   const [imageLoading, setImageLoading] = useState(true);
//   const [isHovered, setIsHovered] = useState(false);
//   const [firstContentId, setFirstContentId] = useState<string | null>(null);
//   const [linkLoading, setLinkLoading] = useState(false);

//   // API client setup
//   const apiClient = axios.create({
//     baseURL: 'http://localhost:5000/api',
//     timeout: 10000,
//     headers: {
//       'Content-Type': 'application/json',
//     },
//   });

//   // Fetch the first content (overview) for this course
//   useEffect(() => {
//     const fetchFirstContent = async () => {
//       try {
//         console.log('Fetching contents for course:', courseId);
//         const response = await apiClient.get(`/content/course/${courseId}`);
//         const data = response.data;
        
//         console.log('Course contents response:', data);
        
//         const contents = data.contents || [];
        
//         if (contents.length === 0) {
//           console.warn('No contents found for course:', courseId);
//           setFirstContentId('no-content'); // Set a placeholder to enable the button
//           return;
//         }
        
//         // Find the overview content or the first content by order
//         const overviewContent = contents.find((content: any) => content.type === 'overview');
//         const firstContent = overviewContent || contents.sort((a: any, b: any) => (a.orderNumber || 0) - (b.orderNumber || 0))[0];
        
//         if (firstContent) {
//           setFirstContentId(firstContent._id);
//           console.log('First content ID set:', firstContent._id);
//         } else {
//           console.warn('No valid content found for course:', courseId);
//           setFirstContentId('no-content');
//         }
//       } catch (error) {
//         console.error('Error fetching course contents:', error);
//         // Set a fallback ID to show "Start Module" button
//         setFirstContentId('error');
//       }
//     };

//     if (courseId && !isLoading) {
//       fetchFirstContent();
//     }
//   }, [courseId, isLoading]);

//   // Handle click with loading state
//   const handleStartModule = async () => {
//     if (firstContentId === 'error' || !firstContentId) {
//       setLinkLoading(true);
//       // Try to fetch content ID if not already available
//       try {
//         const response = await apiClient.get(`/content/course/${courseId}`);
//         const data = response.data;
//         const contents = data.contents || [];
        
//         if (contents.length === 0) {
//           alert('This course has no content available');
//           setFirstContentId('no-content');
//           return;
//         }
        
//         const overviewContent = contents.find((content: any) => content.type === 'overview');
//         const firstContent = overviewContent || contents.sort((a: any, b: any) => (a.orderNumber || 0) - (b.orderNumber || 0))[0];
        
//         if (firstContent) {
//           setFirstContentId(firstContent._id);
//           // Navigation will happen on next render via Link component
//           window.location.href = `/course/${courseId}/content/`;
//         } else {
//           alert('No content available for this course');
//           setFirstContentId('no-content');
//         }
//       } catch (error) {
//         console.error('Error fetching content:', error);
//         alert('Error loading course content. Please try again later.');
//         setFirstContentId('error');
//       } finally {
//         setLinkLoading(false);
//       }
//     }
//   };

//   // Loading skeleton
//   if (isLoading) {
//     return (
//       <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse"
//            style={{ animationDelay: `${delay}ms` }}>
//         <div className="aspect-video bg-gray-300"></div>
//         <div className="p-6">
//           <div className="h-6 bg-gray-300 rounded mb-4"></div>
//           <div className="h-10 bg-gray-300 rounded"></div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div 
//       className="group bg-white rounded-xl shadow-xl hover:shadow-lg transition-all duration-300 overflow-hidden transform hover:-translate-y-0.25 animate-fadeInUp border border-gray-300"
//       style={{ animationDelay: `${delay}ms` }}
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       {/* Image Container */}
//       <div className="relative aspect-video overflow-hidden">
//         {imageLoading && (
//           <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
//         )}
//         <Image
//           src={image}
//           alt={title}
//           fill
//           className={`object-cover transition-all duration-700 ${
//             isHovered ? 'scale-105' : 'scale-100'
//           } ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
//           onLoad={() => setImageLoading(false)}
//           onError={() => setImageLoading(false)}
//           sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//         />
//       </div>

//       {/* Content */}
//       <div className="p-6">
//         {/* Title */}
//         <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
//           {title}
//         </h3>

//         {/* Action Button */}
//         <div className='flex flex-row'>
//           {firstContentId ? (
//             <Link href={`/courses/${courseId}/content/}`} className="block w-full">
//               <button 
//                 className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2 px-5 rounded-xl font-medium transition-all duration-300 transform group-hover:scale-105 shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
//                 onClick={handleStartModule}
//               >
//                 <span>Start Module</span>
//                 <ArrowRight className={`h-4 w-4 transition-transform duration-300 ${
//                   isHovered ? 'translate-x-1' : 'translate-x-0'
//                 }`} />
//               </button>
//             </Link>
//           ) : (
//             <button 
//               className="w-full bg-gradient-to-r from-gray-400 to-gray-500 text-white py-2 px-5 rounded-xl font-medium flex items-center justify-center space-x-2 cursor-not-allowed"
//               disabled
//               onClick={handleStartModule}
//             >
//               <span>
//                 {linkLoading ? 'Loading...' : 'Loading Content...'}
//               </span>
//               {linkLoading ? (
//                 <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//               ) : (
//                 <ArrowRight className="h-4 w-4" />
//               )}
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ModuleCard;

'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import axios from 'axios';

interface ModuleCardProps {
  id: string; // This is the courseId
  title: string;
  image: string;
  isLoading?: boolean;
  delay?: number;
}

const ModuleCard: React.FC<ModuleCardProps> = ({
  id: courseId,
  title,
  image,
  isLoading = false,
  delay = 0
}) => {
  const [imageLoading, setImageLoading] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [firstContentId, setFirstContentId] = useState<string | null>(null);
  const [linkLoading, setLinkLoading] = useState(false);

  // API client setup
  const apiClient = axios.create({
    baseURL: 'http://localhost:5000/api',
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Fetch the first content (overview) for this course
  useEffect(() => {
    const fetchFirstContent = async () => {
      try {
        console.log('Fetching contents for course:', courseId);
        // Fixed: Use correct endpoint structure
        const response = await apiClient.get(`/course/${courseId}/content`);
        const data = response.data;
        
        console.log('Course contents response:', data);
        
        const contents = data.contents || [];
        
        if (contents.length === 0) {
          console.warn('No contents found for course:', courseId);
          setFirstContentId('no-content');
          return;
        }
        
        // Find the overview content or the first content by order
        const overviewContent = contents.find((content: any) => content.type === 'overview');
        const firstContent = overviewContent || contents.sort((a: any, b: any) => (a.orderNumber || 0) - (b.orderNumber || 0))[0];
        
        if (firstContent) {
          setFirstContentId(firstContent._id);
          console.log('First content ID set:', firstContent._id);
        } else {
          console.warn('No valid content found for course:', courseId);
          setFirstContentId('no-content');
        }
      } catch (error) {
        console.error('Error fetching course contents:', error);
        setFirstContentId('error');
      }
    };

    if (courseId && !isLoading) {
      fetchFirstContent();
    }
  }, [courseId, isLoading]);

  // Handle click with loading state
  const handleStartModule = async (e: React.MouseEvent) => {
    // Don't handle click if Link will handle it
    if (firstContentId && !['error', 'no-content'].includes(firstContentId)) {
      return;
    }

    e.preventDefault();
    
    if (firstContentId === 'error' || !firstContentId) {
      setLinkLoading(true);
      
      try {
        const response = await apiClient.get(`/course/${courseId}/content`);
        const data = response.data;
        const contents = data.contents || [];
        
        if (contents.length === 0) {
          alert('This course has no content available');
          setFirstContentId('no-content');
          return;
        }
        
        const overviewContent = contents.find((content: any) => content.type === 'overview');
        const firstContent = overviewContent || contents.sort((a: any, b: any) => (a.orderNumber || 0) - (b.orderNumber || 0))[0];
        
        if (firstContent) {
          setFirstContentId(firstContent._id);
          // Navigate directly
          window.location.href = `/courses/${courseId}/content/${firstContent._id}`;
        } else {
          alert('No content available for this course');
          setFirstContentId('no-content');
        }
      } catch (error) {
        console.error('Error fetching content:', error);
        alert('Error loading course content. Please try again later.');
        setFirstContentId('error');
      } finally {
        setLinkLoading(false);
      }
    }
  };

  // Loading skeleton
  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse"
           style={{ animationDelay: `${delay}ms` }}>
        <div className="aspect-video bg-gray-300"></div>
        <div className="p-6">
          <div className="h-6 bg-gray-300 rounded mb-4"></div>
          <div className="h-10 bg-gray-300 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="group bg-white rounded-xl shadow-xl hover:shadow-lg transition-all duration-300 overflow-hidden transform hover:-translate-y-0.25 animate-fadeInUp border border-gray-300"
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-video overflow-hidden">
        {imageLoading && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
        )}
        <Image
          src={image}
          alt={title}
          fill
          className={`object-cover transition-all duration-700 ${
            isHovered ? 'scale-105' : 'scale-100'
          } ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
          onLoad={() => setImageLoading(false)}
          onError={() => setImageLoading(false)}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
          {title}
        </h3>

        {/* Action Button */}
        <div className='flex flex-row'>
          {firstContentId && !['error', 'no-content'].includes(firstContentId) ? (
            <Link href={`/courses/${courseId}/content/${firstContentId}`} className="block w-full">
              <button 
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2 px-5 rounded-xl font-medium transition-all duration-300 transform group-hover:scale-105 shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
                onClick={handleStartModule}
              >
                <span>Start Module</span>
                <ArrowRight className={`h-4 w-4 transition-transform duration-300 ${
                  isHovered ? 'translate-x-1' : 'translate-x-0'
                }`} />
              </button>
            </Link>
          ) : (
            <button 
              className="w-full bg-gradient-to-r from-gray-400 to-gray-500 text-white py-2 px-5 rounded-xl font-medium flex items-center justify-center space-x-2 cursor-not-allowed"
              disabled={linkLoading}
              onClick={handleStartModule}
            >
              <span>
                {linkLoading ? 'Loading...' : firstContentId === 'no-content' ? 'No Content' : 'Loading Content...'}
              </span>
              {linkLoading ? (
                <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <ArrowRight className="h-4 w-4" />
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModuleCard;
// // export default ModuleCard;
// 'use client';

// import { useState } from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import { ArrowRight } from 'lucide-react';

// interface ModuleCardProps {
//   id: string;
//   title: string;
//   image: string;
//   isLoading?: boolean;
//   delay?: number;
// }

// const ModuleCard: React.FC<ModuleCardProps> = ({
//   id,
//   title,
//   image,
//   isLoading = false,
//   delay = 0
// }) => {
//   const [imageLoading, setImageLoading] = useState(true);
//   const [isHovered, setIsHovered] = useState(false);

//   // Loading skeleton
//   if (isLoading) {
//     return (
//       <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse"
//            style={{ animationDelay: `${delay}ms` }}>
//         <div className="aspect-video bg-gray-300"></div>
//         <div className="p-6">
//           <div className="h-6 bg-gray-300 rounded mb-4"></div>
//           <div className="h-10 bg-gray-300 rounded"></div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div 
//       className="group bg-white rounded-xl shadow-xl hover:shadow-lg transition-all duration-300 overflow-hidden transform hover:-translate-y-0.25 animate-fadeInUp border border-gray-300"
//       style={{ animationDelay: `${delay}ms` }}
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       {/* Image Container */}
//       <div className="relative aspect-video overflow-hidden">
//         {imageLoading && (
//           <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
//         )}
//         <Image
//           src={image}
//           alt={title}
//           fill
//           className={`object-cover transition-all duration-700 ${
//             isHovered ? 'scale-105' : 'scale-100'
//           } ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
//           onLoad={() => setImageLoading(false)}
//           onError={() => setImageLoading(false)} // Handle image load errors
//           sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//         />
//       </div>

//       {/* Content */}
//       <div className="p-6">
//         {/* Title */}
//         <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
//           {title}
//         </h3>

//         {/* Action Button */}
//         <div className='flex flex-row'>
//             <Link href={`/courses/${id}/content/${contentId}`} className="block">
//             {/* <Link href={`/test-module`} className="block"> */}
//             <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2 px-5 rounded-xl font-medium transition-all duration-300 transform group-hover:scale-105 shadow-md hover:shadow-lg flex items-center justify-center space-x-2">
//                 <span>Start Module</span>
//                 <ArrowRight className={`h-4 w-4 transition-transform duration-300 ${
//                 isHovered ? 'translate-x-1' : 'translate-x-0'
//                 }`} />
//             </button>
//             </Link>
//         </div>
//       </div>

//     </div>
//   );
// };

// export default ModuleCard;

// 'use client';

// import { useState } from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import { ArrowRight, Clock, Users, Star } from 'lucide-react';

// interface ModuleCardProps {
//   id: string;
//   title: string;
//   description?: string;
//   image: string;
//   duration?: string;
//   students?: number;
//   rating?: number;
//   difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
//   category?: string;
//   isLoading?: boolean;
//   delay?: number;
// }

// const ModuleCard: React.FC<ModuleCardProps> = ({
//   id,
//   title,
//   description,
//   image,
//   duration,
//   students,
//   rating,
//   difficulty,
//   category,
//   isLoading = false,
//   delay = 0
// }) => {
//   const [imageLoading, setImageLoading] = useState(true);
//   const [isHovered, setIsHovered] = useState(false);

//   // Loading skeleton
//   if (isLoading) {
//     return (
//       <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse"
//            style={{ animationDelay: `${delay}ms` }}>
//         <div className="aspect-video bg-gray-300"></div>
//         <div className="p-6">
//           <div className="h-4 bg-gray-300 rounded mb-3"></div>
//           <div className="h-3 bg-gray-300 rounded mb-2 w-3/4"></div>
//           <div className="h-3 bg-gray-300 rounded mb-4 w-1/2"></div>
//           <div className="flex justify-between items-center">
//             <div className="h-8 bg-gray-300 rounded w-24"></div>
//             <div className="h-8 bg-gray-300 rounded w-16"></div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Difficulty color mapping
//   const difficultyColors = {
//     Beginner: 'bg-green-100 text-green-800',
//     Intermediate: 'bg-yellow-100 text-yellow-800',
//     Advanced: 'bg-red-100 text-red-800'
//   };

//   return (
//     <div 
//       className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2 animate-fadeInUp"
//       style={{ animationDelay: `${delay}ms` }}
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       {/* Image Container */}
//       <div className="relative aspect-video overflow-hidden">
//         {imageLoading && (
//           <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
//         )}
//         <Image
//           src={image}
//           alt={title}
//           fill
//           className={`object-cover transition-all duration-700 ${
//             isHovered ? 'scale-110' : 'scale-100'
//           } ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
//           onLoad={() => setImageLoading(false)}
//           sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//         />
        
//         {/* Overlay with category */}
//         {/* <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//           {category && (
//             <div className="absolute top-4 left-4">
//               <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-xs font-medium">
//                 {category}
//               </span>
//             </div>
//           )}
//           {difficulty && (
//             <div className="absolute top-4 right-4">
//               <span className={`${difficultyColors[difficulty]} px-3 py-1 rounded-full text-xs font-medium`}>
//                 {difficulty}
//               </span>
//             </div>
//           )}
//         </div> */}

//         {/* Floating action button */}
//         {/* <div className={`absolute bottom-4 right-4 transition-all duration-300 ${
//           isHovered ? 'transform translate-x-0 opacity-100' : 'transform translate-x-12 opacity-0'
//         }`}>
//           <div className="bg-blue-600 text-white p-2 rounded-full shadow-lg">
//             <ArrowRight className="h-4 w-4" />
//           </div>
//         </div> */}
//       </div>

//       {/* Content */}
//       <div className="p-6">
//         {/* Title */}
//         <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
//           {title}
//         </h3>

//         {/* Description */}
//         {/* {description && (
//           <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
//             {description}
//           </p>
//         )} */}

//         {/* Stats */}
//         {/* <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
//           <div className="flex items-center space-x-4">
//             {duration && (
//               <div className="flex items-center space-x-1">
//                 <Clock className="h-4 w-4" />
//                 <span>{duration}</span>
//               </div>
//             )}
//             {students && (
//               <div className="flex items-center space-x-1">
//                 <Users className="h-4 w-4" />
//                 <span>{students.toLocaleString()}</span>
//               </div>
//             )}
//           </div>
//           {rating && (
//             <div className="flex items-center space-x-1">
//               <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
//               <span className="font-medium">{rating}</span>
//             </div>
//           )}
//         </div> */}

//         {/* Action Button */}
//         <Link href={`/modules/${id}`}>
//           <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 px-6 rounded-xl font-medium transition-all duration-300 transform group-hover:scale-105 shadow-md hover:shadow-lg flex items-center justify-center space-x-2">
//             <span>Start Module</span>
//             <ArrowRight className={`h-4 w-4 transition-transform duration-300 ${
//               isHovered ? 'translate-x-1' : 'translate-x-0'
//             }`} />
//           </button>
//         </Link>
//       </div>

//       {/* Bottom accent line */}
//       <div className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
//     </div>
//   );
// };

// export default ModuleCard;