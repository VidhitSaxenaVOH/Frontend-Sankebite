// 'use client'

// import { useState, useEffect } from 'react';
// import { useRouter } from 'next/navigation';
// import { useAuth } from '@clerk/nextjs';
// import Link from 'next/link';
// import Image from 'next/image';
// import axios from 'axios';

// // Define the course interface
// interface Course {
//   _id: string;
//   id: string;
//   title: string;
//   description: string;
//   orderNumber: number;
//   image?: string;
//   prerequisiteCourseId?: string;
//   prerequisiteTitle?: string;
//   enrollmentCount?: number;
//   completionCount?: number;
//   isAccessible?: boolean;
// }

// // Define the progress interface
// interface ModuleProgress {
//   preAssessmentCompleted: boolean;
//   videoWatched: boolean;
//   postAssessmentCompleted: boolean;
//   isCompleted: boolean;
// }

// // Define the progress record type
// type ProgressRecord = Record<string, ModuleProgress>;

// // Default fallback image
// const DEFAULT_COURSE_IMAGE = 'https://via.placeholder.com/400x300/e5e7eb/6b7280?text=Course+Image';
// // const DEFAULT_COURSE_IMAGE = '/module-images/default-course.jpg';

// // Extend Window interface for custom events
// declare global {
//   interface Window {
//     moduleProgressUpdate?: (event: CustomEvent<{ detail: ProgressRecord; userId: string }>) => void;
//   }
// }

// // Utility functions for localStorage management with Clerk userId
// const getStoredProgress = (userId: string | null): ProgressRecord => {
//   if (typeof window !== 'undefined' && userId) {
//     try {
//       const stored = localStorage.getItem(`moduleProgress_${userId}`);
//       return stored ? JSON.parse(stored) : {};
//     } catch (error) {
//       console.error('Error loading progress from localStorage:', error);
//       return {};
//     }
//   }
//   return {};
// };

// const setStoredProgress = (progress: ProgressRecord, userId: string | null) => {
//   if (typeof window !== 'undefined' && userId) {
//     try {
//       localStorage.setItem(`moduleProgress_${userId}`, JSON.stringify(progress));
//       window.dispatchEvent(new CustomEvent('moduleProgressUpdate', { 
//         detail: {
//           detail: progress,
//           userId
//         }
//       }));
//     } catch (error) {
//       console.error('Error saving progress to localStorage:', error);
//     }
//   }
// };

// export default function TestModulePage() {
//   const router = useRouter();
//   const { userId, isLoaded } = useAuth();
//   const [courses, setCourses] = useState<Course[]>([]);
//   const [moduleProgress, setModuleProgress] = useState<ProgressRecord>({});
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   // Fetch courses from backend
//   const fetchCourses = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get('http://localhost:5000/api/courses');
      
//       if (response.data && response.data.courses) {
//         const coursesData = response.data.courses.map((course: any) => ({
//           ...course,
//           id: course._id,
//           image: course.image || DEFAULT_COURSE_IMAGE,
//           isAccessible: false // Will be calculated based on progress
//         }));
        
//         setCourses(coursesData);
//       } else {
//         setError('Invalid response format from server');
//       }
//     } catch (err) {
//       console.error('Error fetching courses:', err);
//       setError('Failed to load courses. Please try again later.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Load courses and user-specific progress
//   useEffect(() => {
//     if (isLoaded && userId) {
//       fetchCourses();
      
//       // Load user-specific progress
//       const storedProgress = getStoredProgress(userId);
//       setModuleProgress(storedProgress);
//     } else if (isLoaded && !userId) {
//       // Still fetch courses for display, but no progress
//       fetchCourses();
//     }
//   }, [isLoaded, userId]);

//   // Listen for progress updates from other pages
//   useEffect(() => {
//     const handleProgressUpdate = (event: CustomEvent<{ detail: ProgressRecord; userId: string }>) => {
//       // Only update if it's for the current user
//       if (event.detail.userId === userId) {
//         setModuleProgress(event.detail.detail);
//       }
//     };

//     if (typeof window !== 'undefined') {
//       window.addEventListener('moduleProgressUpdate', handleProgressUpdate as EventListener);
      
//       return () => {
//         window.removeEventListener('moduleProgressUpdate', handleProgressUpdate as EventListener);
//       };
//     }
//   }, [userId]);

//   // Update course accessibility based on progress and order
//   const getUpdatedCourses = () => {
//     return courses.map((course, index) => {
//       // First course is always accessible
//       if (course.orderNumber === 1 || index === 0) {
//         return { ...course, isAccessible: true };
//       }
      
//       // Find the previous course by order number
//       const previousCourse = courses.find(c => c.orderNumber === course.orderNumber - 1);
//       if (!previousCourse) {
//         // If no previous course found by order number, use array index as fallback
//         const prevCourse = courses[index - 1];
//         const isAccessible = prevCourse ? (moduleProgress[prevCourse._id]?.isCompleted || false) : true;
//         return { ...course, isAccessible };
//       }
      
//       const isAccessible = moduleProgress[previousCourse._id]?.isCompleted || false;
//       return { ...course, isAccessible };
//     });
//   };

//   const updatedCourses = getUpdatedCourses();

//   // Check if all modules are completed
//   const allModulesCompleted = courses.length > 0 && courses.every(
//     course => moduleProgress[course._id]?.isCompleted
//   );

//   // Update module progress (with localStorage sync)
//   const updateModuleProgress = (courseId: string) => {
//     if (!userId) {
//       // If user not signed in, redirect to sign in
//       router.push('/sign-in');
//       return;
//     }

//     const newProgress = {
//       ...moduleProgress,
//       [courseId]: {
//         preAssessmentCompleted: true,
//         videoWatched: true,
//         postAssessmentCompleted: true,
//         isCompleted: true
//       }
//     };
    
//     setModuleProgress(newProgress);
//     setStoredProgress(newProgress, userId);
//   };

//   // Handle module completion (for demo purposes)
//   const handleCompleteModule = (courseId: string, courseTitle: string) => {
//     if (!userId) {
//       router.push('/sign-in');
//       return;
//     }

//     updateModuleProgress(courseId);
    
//     const courseIndex = courses.findIndex(c => c._id === courseId);
//     const isLastCourse = courseIndex === courses.length - 1;
    
//     alert(`${courseTitle} marked as completed! ${!isLastCourse ? 'Next module is now unlocked.' : ''}`);
//   };

//   // Reset all progress
//   const handleResetProgress = () => {
//     if (!userId) {
//       router.push('/sign-in');
//       return;
//     }

//     const resetProgress: ProgressRecord = {};
//     courses.forEach(course => {
//       resetProgress[course._id] = {
//         preAssessmentCompleted: false,
//         videoWatched: false,
//         postAssessmentCompleted: false,
//         isCompleted: false
//       };
//     });
    
//     setModuleProgress(resetProgress);
//     setStoredProgress(resetProgress, userId);
//   };

//   // Generate and download certificate
//   const handleDownloadCertificate = () => {
//     if (!userId) {
//       router.push('/sign-in');
//       return;
//     }

//     // Create a canvas to generate certificate image
//     const canvas = document.createElement('canvas');
//     canvas.width = 1200;
//     canvas.height = 800;
//     const ctx = canvas.getContext('2d');
    
//     if (ctx) {
//       // Background
//       ctx.fillStyle = '#f8fafc';
//       ctx.fillRect(0, 0, canvas.width, canvas.height);
      
//       // Border
//       ctx.strokeStyle = '#1e40af';
//       ctx.lineWidth = 20;
//       ctx.strokeRect(50, 50, canvas.width - 100, canvas.height - 100);
      
//       // Title
//       ctx.fillStyle = '#1e40af';
//       ctx.font = 'bold 60px Arial';
//       ctx.textAlign = 'center';
//       ctx.fillText('CERTIFICATE OF COMPLETION', canvas.width / 2, 150);
      
//       // Subtitle
//       ctx.fillStyle = '#4b5563';
//       ctx.font = '30px Arial';
//       ctx.fillText('This is to certify that', canvas.width / 2, 220);
      
//       // User name (you might want to get this from Clerk user data)
//       ctx.fillStyle = '#1e40af';
//       ctx.font = 'bold 50px Arial';
//       ctx.fillText('Course Participant', canvas.width / 2, 300);
      
//       // Completion text
//       ctx.fillStyle = '#4b5563';
//       ctx.font = '30px Arial';
//       ctx.fillText('has successfully completed all modules in the course:', canvas.width / 2, 380);
      
//       // Course name
//       ctx.fillStyle = '#1e40af';
//       ctx.font = 'bold 40px Arial';
//       ctx.fillText('Professional Skills Development Program', canvas.width / 2, 450);
      
//       // Date
//       ctx.fillStyle = '#4b5563';
//       ctx.font = '25px Arial';
//       ctx.fillText(`Date: ${new Date().toLocaleDateString()}`, canvas.width / 2, 520);
      
//       // Signature line
//       ctx.fillStyle = '#4b5563';
//       ctx.font = '25px Arial';
//       ctx.fillText('Course Director', canvas.width / 2, 650);
      
//       // Convert canvas to image and download
//       canvas.toBlob((blob) => {
//         if (blob) {
//           const url = URL.createObjectURL(blob);
//           const a = document.createElement('a');
//           a.href = url;
//           a.download = 'Course_Completion_Certificate.png';
//           document.body.appendChild(a);
//           a.click();
//           document.body.removeChild(a);
//           URL.revokeObjectURL(url);
//         }
//       }, 'image/png');
//     }
//   };

//   // Show sign-in message if not authenticated
//   if (isLoaded && !userId) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-6 mt-16">
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
          
//           <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8 text-center">
//             <svg className="w-16 h-16 text-blue-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
//               <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
//             </svg>
//             <h3 className="font-bold text-blue-800 text-lg mb-2">Sign In to Start Learning</h3>
//             <p className="text-blue-700 mb-4">
//               Sign in to save your progress, unlock courses sequentially, and earn certificates.
//             </p>
//             <button
//               onClick={() => router.push('/sign-in')}
//               className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg"
//             >
//               Sign In to Continue
//             </button>
//           </div>
          
//           {loading ? (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {[...Array(6)].map((_, index) => (
//                 <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
//                   <div className="h-48 bg-gray-300"></div>
//                   <div className="p-6">
//                     <div className="h-4 bg-gray-300 rounded mb-2"></div>
//                     <div className="h-6 bg-gray-300 rounded mb-2"></div>
//                     <div className="h-4 bg-gray-300 rounded mb-4"></div>
//                     <div className="flex justify-between">
//                       <div className="h-4 bg-gray-300 rounded w-20"></div>
//                       <div className="h-4 bg-gray-300 rounded w-16"></div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : error ? (
//             <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
//               <h3 className="font-bold text-red-800 text-lg mb-2">Error Loading Courses</h3>
//               <p className="text-red-700 mb-4">{error}</p>
//               <button
//                 onClick={fetchCourses}
//                 className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg"
//               >
//                 Try Again
//               </button>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {courses.map((course) => (
//                 <div 
//                   key={course._id}
//                   className="bg-white rounded-lg shadow-md overflow-hidden border-l-4 border-gray-300 transition-all duration-300"
//                 >
//                   <div className="relative h-48 w-full">
//                     <Image
//                       src={course.image || DEFAULT_COURSE_IMAGE}
//                       alt={`${course.title} cover image`}
//                       fill
//                       className="object-cover"
//                       sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//                       priority={course.orderNumber <= 3}
//                       onError={(e) => {
//                         const img = e.currentTarget;
//                         img.src = DEFAULT_COURSE_IMAGE;
//                       }}
//                     />
//                     <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
//                       <span className="text-white font-medium text-lg bg-black bg-opacity-70 px-3 py-1 rounded-full">
//                         🔒 Sign in to access
//                       </span>
//                     </div>
//                   </div>
                  
//                   <div className="p-6">
//                     <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
//                       {course.title}
//                     </h2>
//                     <p className="text-gray-600 text-sm mb-4 line-clamp-2">
//                       {course.description}
//                     </p>
                    
//                     <div className="flex justify-between items-center">
//                       <span className="text-gray-400 text-sm">
//                         Sign in to start
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     );
//   }

//   // Show loading while Clerk loads
//   if (!isLoaded) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-6 mt-16">
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {[...Array(6)].map((_, index) => (
//               <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
//                 <div className="h-48 bg-gray-300"></div>
//                 <div className="p-6">
//                   <div className="h-4 bg-gray-300 rounded mb-2"></div>
//                   <div className="h-6 bg-gray-300 rounded mb-2"></div>
//                   <div className="h-4 bg-gray-300 rounded mb-4"></div>
//                   <div className="flex justify-between">
//                     <div className="h-4 bg-gray-300 rounded w-20"></div>
//                     <div className="h-4 bg-gray-300 rounded w-16"></div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Loading state for authenticated users
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-6 mt-16">
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {[...Array(6)].map((_, index) => (
//               <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
//                 <div className="h-48 bg-gray-300"></div>
//                 <div className="p-6">
//                   <div className="h-4 bg-gray-300 rounded mb-2"></div>
//                   <div className="h-6 bg-gray-300 rounded mb-2"></div>
//                   <div className="h-4 bg-gray-300 rounded mb-4"></div>
//                   <div className="flex justify-between">
//                     <div className="h-4 bg-gray-300 rounded w-20"></div>
//                     <div className="h-4 bg-gray-300 rounded w-16"></div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Error state for authenticated users
//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-6 mt-16">
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
//           <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
//             <h3 className="font-bold text-red-800 text-lg mb-2">Error Loading Courses</h3>
//             <p className="text-red-700 mb-4">{error}</p>
//             <button
//               onClick={fetchCourses}
//               className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg"
//             >
//               Try Again
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-6 mt-16">
//       <div className="max-w-6xl mx-auto">
//         <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
        
//         {/* Certificate Download Banner (shown when all modules completed) */}
//         {allModulesCompleted && (
//           <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8">
//             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//               <div>
//                 <h3 className="font-bold text-green-800 text-lg">Congratulations! 🎉</h3>
//                 <p className="text-green-700">
//                   You've successfully completed all modules. Download your certificate of completion.
//                 </p>
//               </div>
//               <button
//                 onClick={handleDownloadCertificate}
//                 className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded-lg whitespace-nowrap"
//               >
//                 Download Certificate
//               </button>
//             </div>
//           </div>
//         )}
        
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {updatedCourses.map((course) => (
//             <div 
//               key={course._id}
//               className={`bg-white rounded-lg shadow-md overflow-hidden border-l-4 transition-all duration-300 ${
//                 course.isAccessible ? 'border-blue-500 hover:shadow-lg' : 'border-gray-300'
//               }`}
//             >
//               {/* Module Image */}
//               <div className="relative h-48 w-full">
//                 <Image
//                   src={course.image || DEFAULT_COURSE_IMAGE}
//                   alt={`${course.title} cover image`}
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//                   priority={course.orderNumber <= 3}
//                   onError={(e) => {
//                     const img = e.currentTarget;
//                     img.src = DEFAULT_COURSE_IMAGE;
//                   }}
//                 />
//                 {!course.isAccessible && (
//                   <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
//                     <span className="text-white font-medium text-lg bg-black bg-opacity-70 px-3 py-1 rounded-full">
//                       🔒 Locked
//                     </span>
//                   </div>
//                 )}
//               </div>
              
//               <div className="p-6">
//                 <div className="flex justify-between items-start mb-2">
//                   {moduleProgress[course._id]?.isCompleted && (
//                     <span className="text-xs font-semibold px-2 py-1 bg-green-100 text-green-800 rounded">
//                       ✅ Completed
//                     </span>
//                   )}
//                 </div>
//                 <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
//                   {course.title}
//                 </h2>
//                 <p className="text-gray-600 text-sm mb-4 line-clamp-2">
//                   {course.description}
//                 </p>
                
//                 <div className="flex justify-between items-center">
//                   {course.isAccessible ? (
//                     <Link 
//                       href={`/test-module/content/${course._id}`}
//                       className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center gap-1"
//                     >
//                       Start Module <span>→</span>
//                     </Link>
//                   ) : (
//                     <span className="text-gray-400 text-sm">
//                       {course.orderNumber === 1 ? 'Available' : 'Complete previous module to unlock'}
//                     </span>
//                   )}
                  
//                   {/* Demo button to mark as completed */}
//                   {course.isAccessible && !moduleProgress[course._id]?.isCompleted && (
//                     <button
//                       onClick={() => handleCompleteModule(course._id, course.title)}
//                       className="text-xs bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded flex items-center gap-1"
//                     >
//                       <span>✓</span> Complete
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Demo controls */}
//         <div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
//           <h3 className="font-bold text-yellow-800 mb-2">Demo Controls</h3>
//           <p className="text-sm text-yellow-700 mb-3">
//             Use these buttons to simulate module completion for testing the sequential access.
//           </p>
//           <div className="flex flex-wrap gap-2">
//             {courses.map(course => (
//               <button
//                 key={course._id}
//                 onClick={() => handleCompleteModule(course._id, course.title)}
//                 className="text-xs bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded flex items-center gap-1"
//               >
//                 <span>✓</span> {course.title.substring(0, 20)}...
//               </button>
//             ))}
//             <button
//               onClick={handleResetProgress}
//               className="text-xs bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded flex items-center gap-1"
//             >
//               <span>↻</span> Reset All
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




'use client'

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useAuth } from '@clerk/nextjs';
import Link from 'next/link';
import Image from 'next/image';
import axios, { AxiosError } from 'axios';

// Course interface matching your backend
interface Course {
  courseId: string;
  title: string;
  description: string;
  orderNumber: number;
  image?: string;
  category?: string;
  instructor?: string;
  duration?: string;
  isEnrolled: boolean;
  isAccessible: boolean;
  status: string;
  completionPercentage: number;
  completedAt?: Date;
}

export default function TestModulePage() {
  const router = useRouter();
  const { user, isLoaded, isSignedIn } = useUser();
  const { getToken } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSynced, setIsSynced] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  // 🔥 FIXED: User sync API to match your backend
  useEffect(() => {
    const syncUserToDatabase = async () => {
      if (!isLoaded || !isSignedIn || !user || isSynced) return;

      try {
        setSyncError(null);
        
        const token = await getToken();
        
        if (!token) {
          setSyncError('Authentication token not available');
          return;
        }
        
        // 🔧 FIXED: Send only the data your backend expects
        const response = await axios.post('http://localhost:5000/api/users/sync', {
          clerkId: user.id, // Your backend expects 'clerkId'
          name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'New User', // Combined name
          email: user.primaryEmailAddress?.emailAddress || `${user.id}@temp.com` // Fallback email
          // Removed: firstName, lastName, profileImageUrl (your backend doesn't use these)
        }, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        console.log('✅ User synced to database from test module:', response.data);
        setIsSynced(true);
        
        sessionStorage.setItem(`userSynced_${user.id}`, 'true');
        
      } catch (error: any) {
        console.error('❌ Failed to sync user from test module:', error.response?.data || error.message);
        setSyncError(error.response?.data?.error || 'Failed to sync user data');
      }
    };

    const alreadySynced = sessionStorage.getItem(`userSynced_${user?.id}`) === 'true';
    if (alreadySynced) {
      setIsSynced(true);
      return;
    }

    syncUserToDatabase();
  }, [isLoaded, isSignedIn, user, isSynced, getToken]);

  // Fetch available courses from your backend
  const fetchAvailableCourses = async () => {
    try {
      setLoading(true);
      setError(null);
      
      if (!user) {
        setError('Please sign in to access courses');
        return;
      }

      if (!isSynced) {
        console.log('Waiting for user sync to complete...');
        return;
      }

      const token = await getToken();
      
      // Using the correct endpoint that returns course access info
      const response = await axios.get('http://localhost:5000/api/users/courses/available', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.data && response.data.courses) {
        setCourses(response.data.courses);
        console.log('✅ Courses loaded from database:', response.data.courses.length);
      }
    } catch (err: any) {
      console.error('Error fetching courses:', err);
      setError(err.response?.data?.error || 'Failed to load courses. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isLoaded && isSignedIn && user && isSynced) {
      fetchAvailableCourses();
    } else if (isLoaded && !isSignedIn) {
      setLoading(false);
    }
  }, [isLoaded, isSignedIn, user, isSynced]);

  // Handle course enrollment and navigation
  const handleStartCourse = async (courseId: string, isEnrolled: boolean) => {
    try {
      const token = await getToken();
      
      if (!isEnrolled) {
        await axios.post('http://localhost:5000/api/users/enroll', {
          courseId
        }, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        console.log('✅ User enrolled in course:', courseId);
      }
      
      router.push(`/test-module/content/${courseId}`);
    } catch (error: any) {
      console.error('Error with course access:', error);
      
      if (error.response?.data?.error?.includes('Already enrolled')) {
        router.push(`/test-module/content/${courseId}`);
      } else {
        alert(error.response?.data?.error || 'Failed to access course. Please try again.');
      }
    }
  };

  // Generate and download certificate
  const handleDownloadCertificate = () => {
    if (!user) {
      router.push('/sign-in');
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.strokeStyle = '#1e40af';
      ctx.lineWidth = 20;
      ctx.strokeRect(50, 50, canvas.width - 100, canvas.height - 100);
      
      ctx.fillStyle = '#1e40af';
      ctx.font = 'bold 60px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('CERTIFICATE OF COMPLETION', canvas.width / 2, 150);
      
      ctx.fillStyle = '#4b5563';
      ctx.font = '30px Arial';
      ctx.fillText('This is to certify that', canvas.width / 2, 220);
      
      ctx.fillStyle = '#1e40af';
      ctx.font = 'bold 50px Arial';
      ctx.fillText(user?.firstName ? `${user.firstName} ${user.lastName || ''}` : 'Course Participant', canvas.width / 2, 300);
      
      ctx.fillStyle = '#4b5563';
      ctx.font = '30px Arial';
      ctx.fillText('has successfully completed all modules in the course:', canvas.width / 2, 380);
      
      ctx.fillStyle = '#1e40af';
      ctx.font = 'bold 40px Arial';
      ctx.fillText('Professional Skills Development Program', canvas.width / 2, 450);
      
      ctx.fillStyle = '#4b5563';
      ctx.font = '25px Arial';
      ctx.fillText(`Date: ${new Date().toLocaleDateString()}`, canvas.width / 2, 520);
      
      ctx.fillStyle = '#4b5563';
      ctx.font = '25px Arial';
      ctx.fillText('Course Director', canvas.width / 2, 650);
      
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${user.firstName || 'Course'}_Completion_Certificate.png`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }
      }, 'image/png');
    }
  };

  if (syncError) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 mt-16">
        <div className="max-w-6xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <h3 className="font-bold text-red-800 text-lg mb-2">Database Sync Error</h3>
            <p className="text-red-700 mb-4">{syncError}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isLoaded && !isSignedIn) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 mt-16">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8 text-center">
            <svg className="w-16 h-16 text-blue-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            <h3 className="font-bold text-blue-800 text-lg mb-2">Sign In to Start Learning</h3>
            <p className="text-blue-700 mb-4">
              Sign in to save your progress, unlock courses sequentially, and earn certificates.
            </p>
            <button
              onClick={() => router.push('/sign-in')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg"
            >
              Sign In to Continue
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isLoaded || loading || (isSignedIn && !isSynced)) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 mt-16">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
          
          {isSignedIn && !isSynced && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-center">
              <div className="flex items-center justify-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-600"></div>
                <span className="text-yellow-800 font-medium">
                  Syncing your account with database...
                </span>
              </div>
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 🔧 FIXED: Added unique keys to loading skeleton items */}
            {[...Array(6)].map((_, index) => (
              <div key={`loading-${index}`} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
                <div className="h-48 bg-gray-300"></div>
                <div className="p-6">
                  <div className="h-4 bg-gray-300 rounded mb-2"></div>
                  <div className="h-6 bg-gray-300 rounded mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded mb-4"></div>
                  <div className="flex justify-between">
                    <div className="h-4 bg-gray-300 rounded w-20"></div>
                    <div className="h-4 bg-gray-300 rounded w-16"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 mt-16">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <h3 className="font-bold text-red-800 text-lg mb-2">Error Loading Courses</h3>
            <p className="text-red-700 mb-4">{error}</p>
            <button
              onClick={fetchAvailableCourses}
              className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const allModulesCompleted = courses.length > 0 && courses.every(
    course => course.status === 'completed'
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6 mt-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
        
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-green-700 font-medium">
              ✅ Account synced with database - Welcome back, {user?.firstName || 'Student'}!
            </span>
          </div>
        </div>

        {allModulesCompleted && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-green-800 text-lg">Congratulations! 🎉</h3>
                <p className="text-green-700">
                  You've successfully completed all modules. Download your certificate of completion.
                </p>
              </div>
              <button
                onClick={handleDownloadCertificate}
                className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded-lg whitespace-nowrap"
              >
                Download Certificate
              </button>
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div 
              key={course.courseId} // ✅ This already has unique key
              className={`bg-white rounded-lg shadow-md overflow-hidden border-l-4 transition-all duration-300 ${
                course.isAccessible ? 'border-blue-500 hover:shadow-lg' : 'border-gray-300'
              }`}
            >
              <div className="relative h-48 w-full">
                {/* 🔧 FIXED: Use a different placeholder or handle the image configuration */}
                <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center">
                  {course.image ? (
                    <Image
                      src={course.image}
                      alt={`${course.title} cover image`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority={course.orderNumber <= 3}
                      onError={(e: any) => {
                        // Hide the image on error and show placeholder text
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="text-center p-4">
                      <div className="text-4xl mb-2">📚</div>
                      <div className="text-sm text-gray-600 font-medium">Course {course.orderNumber}</div>
                    </div>
                  )}
                </div>
                
                {!course.isAccessible && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <span className="text-white font-medium text-lg bg-black bg-opacity-70 px-3 py-1 rounded-full">
                      🔒 Locked
                    </span>
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-semibold px-2 py-1 rounded text-white bg-blue-500">
                    Course {course.orderNumber}
                  </span>
                  {course.status === 'completed' && (
                    <span className="text-xs font-semibold px-2 py-1 bg-green-100 text-green-800 rounded">
                      ✅ Completed
                    </span>
                  )}
                  {course.status === 'in_progress' && (
                    <span className="text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-800 rounded">
                      🔄 In Progress
                    </span>
                  )}
                </div>
                
                <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
                  {course.title}
                </h2>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {course.description}
                </p>
                
                {course.isEnrolled && (
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{course.completionPercentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${course.completionPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                
                <div className="flex justify-between items-center">
                  {course.isAccessible ? (
                    <button
                      onClick={() => handleStartCourse(course.courseId, course.isEnrolled)}
                      className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center gap-1 bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-lg transition-all"
                    >
                      {course.isEnrolled ? 'Continue' : 'Start'} Module <span>→</span>
                    </button>
                  ) : (
                    <span className="text-gray-400 text-sm">
                      {course.orderNumber === 1 ? 'Available' : 'Complete previous module to unlock'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-bold text-blue-800 mb-2">Database Integration Status</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white p-3 rounded">
              <p className="font-medium">User Status:</p>
              <p className={isSynced ? 'text-green-600' : 'text-yellow-600'}>
                {isSynced ? '✅ Synced to Database' : '🔄 Syncing...'}
              </p>
            </div>
            <div className="bg-white p-3 rounded">
              <p className="font-medium">Clerk ID:</p>
              <p className="text-gray-600 text-xs">{user?.id || 'Not available'}</p>
            </div>
            <div className="bg-white p-3 rounded">
              <p className="font-medium">Courses Loaded:</p>
              <p className="text-gray-600">{courses.length} courses from database</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}





















// 'use client'

// import { useState, useEffect } from 'react';
// import { useRouter } from 'next/navigation';
// import { useAuth } from '@clerk/nextjs';
// import Link from 'next/link';
// import Image from 'next/image';
// import axios from 'axios';

// // Import the updated progress manager
// import { useProgressManager, type ProgressRecord, type ModuleProgress } from '../utils/progressManager';

// // Define the course interface
// interface Course {
//   _id: string;
//   id: string;
//   title: string;
//   description: string;
//   orderNumber: number;
//   image?: string;
//   prerequisiteCourseId?: string;
//   prerequisiteTitle?: string;
//   enrollmentCount?: number;
//   completionCount?: number;
//   isAccessible?: boolean;
// }

// // Default fallback image
// const DEFAULT_COURSE_IMAGE = '/overview-back.png';

// export default function TestModulePage() {
//   const router = useRouter();
//   const { userId, isLoaded, getToken } = useAuth();
//   const progressManager = useProgressManager();
  
//   const [courses, setCourses] = useState<Course[]>([]);
//   const [moduleProgress, setModuleProgress] = useState<ProgressRecord>({});
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   // Fetch courses from backend with authentication
//   const fetchCourses = async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       if (!userId) {
//         setError('Please sign in to access courses');
//         return;
//       }

//       const token = await getToken();
//       const response = await axios.get('http://localhost:5000/api/courses', {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });
      
//       if (response.data && response.data.courses) {
//         const coursesData = response.data.courses.map((course: any) => ({
//           ...course,
//           id: course._id,
//           image: course.image || DEFAULT_COURSE_IMAGE,
//           isAccessible: false // Will be calculated based on progress
//         }));
        
//         setCourses(coursesData);
//       } else {
//         setError('Invalid response format from server');
//       }
//     } catch (err: any) {
//       console.error('Error fetching courses:', err);
//       if (err.response?.status === 401) {
//         setError('Please sign in to access courses');
//       } else {
//         setError('Failed to load courses. Please try again later.');
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Load progress from backend
//   const loadProgress = async () => {
//     if (!progressManager) return;

//     try {
//       const progress = await progressManager.getAllProgress();
//       setModuleProgress(progress);
//     } catch (err) {
//       console.error('Error loading progress:', err);
//     }
//   };

//   // Load courses and progress when component mounts
//   useEffect(() => {
//     if (isLoaded && userId) {
//       fetchCourses();
//     } else if (isLoaded && !userId) {
//       fetchCourses(); // Still fetch courses for display
//     }
//   }, [isLoaded, userId]);

//   // Load progress when progress manager is available
//   useEffect(() => {
//     if (progressManager) {
//       loadProgress();
//     }
//   }, [progressManager]);

//   // Listen for progress updates from other pages
//   useEffect(() => {
//     const handleProgressUpdate = (event: CustomEvent<{ progress: ProgressRecord; userId: string }>) => {
//       if (event.detail.userId === userId) {
//         setModuleProgress(event.detail.progress);
//       }
//     };

//     if (typeof window !== 'undefined') {
//       window.addEventListener('moduleProgressUpdate', handleProgressUpdate as EventListener);
      
//       return () => {
//         window.removeEventListener('moduleProgressUpdate', handleProgressUpdate as EventListener);
//       };
//     }
//   }, [userId]);

//   // Update course accessibility based on progress and order
//   const getUpdatedCourses = () => {
//     return courses.map((course, index) => {
//       // First course is always accessible
//       if (course.orderNumber === 1 || index === 0) {
//         return { ...course, isAccessible: true };
//       }
      
//       // Find the previous course by order number
//       const previousCourse = courses.find(c => c.orderNumber === course.orderNumber - 1);
//       if (!previousCourse) {
//         // If no previous course found by order number, use array index as fallback
//         const prevCourse = courses[index - 1];
//         const isAccessible = prevCourse ? (moduleProgress[prevCourse._id]?.isCompleted || false) : true;
//         return { ...course, isAccessible };
//       }
      
//       const isAccessible = moduleProgress[previousCourse._id]?.isCompleted || false;
//       return { ...course, isAccessible };
//     });
//   };

//   const updatedCourses = getUpdatedCourses();

//   // Check if all modules are completed
//   const allModulesCompleted = courses.length > 0 && courses.every(
//     course => moduleProgress[course._id]?.isCompleted
//   );

//   // Handle module completion - now syncs with backend
//   const handleCompleteModule = async (courseId: string, courseTitle: string) => {
//     if (!userId || !progressManager) {
//       router.push('/sign-in');
//       return;
//     }

//     try {
//       // This is a demo function - in real app, completion would happen through actual content interaction
//       // For demo purposes, we'll mark all content as completed
      
//       // Update local state immediately for UI responsiveness
//       const newProgress = {
//         ...moduleProgress,
//         [courseId]: {
//           preAssessmentCompleted: true,
//           videoWatched: true,
//           postAssessmentCompleted: true,
//           isCompleted: true
//         }
//       };
      
//       setModuleProgress(newProgress);
      
//       // You would typically get content IDs from the course data
//       // For demo, this simulates completing all content in order
//       // In reality, each content completion would call progressManager.markContentComplete()
      
//       const courseIndex = courses.findIndex(c => c._id === courseId);
//       const isLastCourse = courseIndex === courses.length - 1;
      
//       alert(`${courseTitle} marked as completed! ${!isLastCourse ? 'Next module is now unlocked.' : ''}`);
      
//       // Refresh progress from backend to ensure sync
//       await loadProgress();
      
//     } catch (error) {
//       console.error('Error completing module:', error);
//       alert('Failed to complete module. Please try again.');
//     }
//   };

//   // Reset all progress - this would need a backend endpoint to clear user progress
//   const handleResetProgress = async () => {
//     if (!userId || !progressManager) {
//       router.push('/sign-in');
//       return;
//     }

//     try {
//       // For demo purposes, reset local storage
//       // In production, you'd call a backend endpoint to reset progress
//       const resetProgress: ProgressRecord = {};
//       courses.forEach(course => {
//         resetProgress[course._id] = {
//           preAssessmentCompleted: false,
//           videoWatched: false,
//           postAssessmentCompleted: false,
//           isCompleted: false
//         };
//       });
      
//       setModuleProgress(resetProgress);
      
//       // Clear localStorage
//       if (typeof window !== 'undefined') {
//         localStorage.removeItem(`moduleProgress_${userId}`);
//       }
      
//       alert('Progress reset successfully!');
//     } catch (error) {
//       console.error('Error resetting progress:', error);
//       alert('Failed to reset progress. Please try again.');
//     }
//   };

//   // Generate and download certificate
//   const handleDownloadCertificate = () => {
//     if (!userId) {
//       router.push('/sign-in');
//       return;
//     }

//     // Create a canvas to generate certificate image
//     const canvas = document.createElement('canvas');
//     canvas.width = 1200;
//     canvas.height = 800;
//     const ctx = canvas.getContext('2d');
    
//     if (ctx) {
//       // Background
//       ctx.fillStyle = '#f8fafc';
//       ctx.fillRect(0, 0, canvas.width, canvas.height);
      
//       // Border
//       ctx.strokeStyle = '#1e40af';
//       ctx.lineWidth = 20;
//       ctx.strokeRect(50, 50, canvas.width - 100, canvas.height - 100);
      
//       // Title
//       ctx.fillStyle = '#1e40af';
//       ctx.font = 'bold 60px Arial';
//       ctx.textAlign = 'center';
//       ctx.fillText('CERTIFICATE OF COMPLETION', canvas.width / 2, 150);
      
//       // Subtitle
//       ctx.fillStyle = '#4b5563';
//       ctx.font = '30px Arial';
//       ctx.fillText('This is to certify that', canvas.width / 2, 220);
      
//       // User name
//       ctx.fillStyle = '#1e40af';
//       ctx.font = 'bold 50px Arial';
//       ctx.fillText('Course Participant', canvas.width / 2, 300);
      
//       // Completion text
//       ctx.fillStyle = '#4b5563';
//       ctx.font = '30px Arial';
//       ctx.fillText('has successfully completed all modules in the course:', canvas.width / 2, 380);
      
//       // Course name
//       ctx.fillStyle = '#1e40af';
//       ctx.font = 'bold 40px Arial';
//       ctx.fillText('Professional Skills Development Program', canvas.width / 2, 450);
      
//       // Date
//       ctx.fillStyle = '#4b5563';
//       ctx.font = '25px Arial';
//       ctx.fillText(`Date: ${new Date().toLocaleDateString()}`, canvas.width / 2, 520);
      
//       // Signature line
//       ctx.fillStyle = '#4b5563';
//       ctx.font = '25px Arial';
//       ctx.fillText('Course Director', canvas.width / 2, 650);
      
//       // Convert canvas to image and download
//       canvas.toBlob((blob) => {
//         if (blob) {
//           const url = URL.createObjectURL(blob);
//           const a = document.createElement('a');
//           a.href = url;
//           a.download = 'Course_Completion_Certificate.png';
//           document.body.appendChild(a);
//           a.click();
//           document.body.removeChild(a);
//           URL.revokeObjectURL(url);
//         }
//       }, 'image/png');
//     }
//   };

//   // Show sign-in message if not authenticated
//   if (isLoaded && !userId) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-6 mt-16">
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
          
//           <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8 text-center">
//             <svg className="w-16 h-16 text-blue-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
//               <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
//             </svg>
//             <h3 className="font-bold text-blue-800 text-lg mb-2">Sign In to Start Learning</h3>
//             <p className="text-blue-700 mb-4">
//               Sign in to save your progress, unlock courses sequentially, and earn certificates.
//             </p>
//             <button
//               onClick={() => router.push('/sign-in')}
//               className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg"
//             >
//               Sign In to Continue
//             </button>
//           </div>
          
//           {/* Show courses without progress for non-authenticated users */}
//           {!loading && !error && (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {courses.map((course) => (
//                 <div 
//                   key={course._id}
//                   className="bg-white rounded-lg shadow-md overflow-hidden border-l-4 border-gray-300 transition-all duration-300"
//                 >
//                   <div className="relative h-48 w-full">
//                     <Image
//                       src={course.image || DEFAULT_COURSE_IMAGE}
//                       alt={`${course.title} cover image`}
//                       fill
//                       className="object-cover"
//                       sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//                       priority={course.orderNumber <= 3}
//                       onError={(e) => {
//                         const img = e.currentTarget;
//                         img.src = DEFAULT_COURSE_IMAGE;
//                       }}
//                     />
//                     <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
//                       <span className="text-white font-medium text-lg bg-black bg-opacity-70 px-3 py-1 rounded-full">
//                         🔒 Sign in to access
//                       </span>
//                     </div>
//                   </div>
                  
//                   <div className="p-6">
//                     <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
//                       {course.title}
//                     </h2>
//                     <p className="text-gray-600 text-sm mb-4 line-clamp-2">
//                       {course.description}
//                     </p>
                    
//                     <div className="flex justify-between items-center">
//                       <span className="text-gray-400 text-sm">
//                         Sign in to start
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     );
//   }

//   // Show loading while Clerk loads
//   if (!isLoaded) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-6 mt-16">
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {[...Array(6)].map((_, index) => (
//               <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
//                 <div className="h-48 bg-gray-300"></div>
//                 <div className="p-6">
//                   <div className="h-4 bg-gray-300 rounded mb-2"></div>
//                   <div className="h-6 bg-gray-300 rounded mb-2"></div>
//                   <div className="h-4 bg-gray-300 rounded mb-4"></div>
//                   <div className="flex justify-between">
//                     <div className="h-4 bg-gray-300 rounded w-20"></div>
//                     <div className="h-4 bg-gray-300 rounded w-16"></div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Loading state for authenticated users
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-6 mt-16">
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {[...Array(6)].map((_, index) => (
//               <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
//                 <div className="h-48 bg-gray-300"></div>
//                 <div className="p-6">
//                   <div className="h-4 bg-gray-300 rounded mb-2"></div>
//                   <div className="h-6 bg-gray-300 rounded mb-2"></div>
//                   <div className="h-4 bg-gray-300 rounded mb-4"></div>
//                   <div className="flex justify-between">
//                     <div className="h-4 bg-gray-300 rounded w-20"></div>
//                     <div className="h-4 bg-gray-300 rounded w-16"></div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Error state for authenticated users
//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 p-6 mt-16">
//         <div className="max-w-6xl mx-auto">
//           <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
//           <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
//             <h3 className="font-bold text-red-800 text-lg mb-2">Error Loading Courses</h3>
//             <p className="text-red-700 mb-4">{error}</p>
//             <button
//               onClick={fetchCourses}
//               className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg"
//             >
//               Try Again
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-6 mt-16">
//       <div className="max-w-6xl mx-auto">
//         <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
        
//         {/* Certificate Download Banner (shown when all modules completed) */}
//         {allModulesCompleted && (
//           <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8">
//             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//               <div>
//                 <h3 className="font-bold text-green-800 text-lg">Congratulations! 🎉</h3>
//                 <p className="text-green-700">
//                   You've successfully completed all modules. Download your certificate of completion.
//                 </p>
//               </div>
//               <button
//                 onClick={handleDownloadCertificate}
//                 className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded-lg whitespace-nowrap"
//               >
//                 Download Certificate
//               </button>
//             </div>
//           </div>
//         )}
        
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {updatedCourses.map((course) => (
//             <div 
//               key={course._id}
//               className={`bg-white rounded-lg shadow-md overflow-hidden border-l-4 transition-all duration-300 ${
//                 course.isAccessible ? 'border-blue-500 hover:shadow-lg' : 'border-gray-300'
//               }`}
//             >
//               {/* Module Image */}
//               <div className="relative h-48 w-full">
//                 <Image
//                   src={course.image || DEFAULT_COURSE_IMAGE}
//                   alt={`${course.title} cover image`}
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//                   priority={course.orderNumber <= 3}
//                   onError={(e) => {
//                     const img = e.currentTarget;
//                     img.src = DEFAULT_COURSE_IMAGE;
//                   }}
//                 />
//                 {!course.isAccessible && (
//                   <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
//                     <span className="text-white font-medium text-lg bg-black bg-opacity-70 px-3 py-1 rounded-full">
//                       🔒 Locked
//                     </span>
//                   </div>
//                 )}
//               </div>
              
//               <div className="p-6">
//                 <div className="flex justify-between items-start mb-2">
//                   {moduleProgress[course._id]?.isCompleted && (
//                     <span className="text-xs font-semibold px-2 py-1 bg-green-100 text-green-800 rounded">
//                       ✅ Completed
//                     </span>
//                   )}
//                 </div>
//                 <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
//                   {course.title}
//                 </h2>
//                 <p className="text-gray-600 text-sm mb-4 line-clamp-2">
//                   {course.description}
//                 </p>
                
//                 <div className="flex justify-between items-center">
//                   {course.isAccessible ? (
//                     <Link 
//                       href={`/test-module/content/${course._id}`}
//                       className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center gap-1"
//                     >
//                       Start Module <span>→</span>
//                     </Link>
//                   ) : (
//                     <span className="text-gray-400 text-sm">
//                       {course.orderNumber === 1 ? 'Available' : 'Complete previous module to unlock'}
//                     </span>
//                   )}
                  
//                   {/* Demo button to mark as completed */}
//                   {course.isAccessible && !moduleProgress[course._id]?.isCompleted && (
//                     <button
//                       onClick={() => handleCompleteModule(course._id, course.title)}
//                       className="text-xs bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded flex items-center gap-1"
//                     >
//                       <span>✓</span> Complete
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Demo controls */}
//         <div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
//           <h3 className="font-bold text-yellow-800 mb-2">Demo Controls</h3>
//           <p className="text-sm text-yellow-700 mb-3">
//             Use these buttons to simulate module completion for testing the sequential access.
//           </p>
//           <div className="flex flex-wrap gap-2">
//             {courses.map(course => (
//               <button
//                 key={course._id}
//                 onClick={() => handleCompleteModule(course._id, course.title)}
//                 className="text-xs bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded flex items-center gap-1"
//               >
//                 <span>✓</span> {course.title.substring(0, 20)}...
//               </button>
//             ))}
//             <button
//               onClick={handleResetProgress}
//               className="text-xs bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded flex items-center gap-1"
//             >
//               <span>↻</span> Reset All
//             </button>
//           </div>
          
//           {/* Backend Sync Status */}
//           <div className="mt-4 p-3 bg-blue-50 rounded border">
//             <h4 className="font-semibold text-blue-800 text-sm mb-2">🔄 Backend Integration Status</h4>
//             <div className="text-xs text-blue-700 space-y-1">
//               <div>✅ Progress now syncs with backend database</div>
//               <div>✅ User authentication with Clerk integrated</div>
//               <div>✅ Cross-device progress synchronization enabled</div>
//               <div>✅ Offline support with localStorage fallback</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// // 'use client'

// // import { useState, useEffect } from 'react';
// // import { useRouter } from 'next/navigation';
// // import { useAuth } from '@clerk/nextjs';
// // import Link from 'next/link';
// // import Image from 'next/image';
// // import axios from 'axios';
// // import { useProgressManager, type ProgressRecord, type ModuleProgress } from '../utils/progressManager';

// // interface Course {
// //   _id: string;
// //   id: string;
// //   title: string;
// //   description: string;
// //   orderNumber: number;
// //   image?: string;
// //   prerequisiteCourseId?: string;
// //   prerequisiteTitle?: string;
// //   enrollmentCount?: number;
// //   completionCount?: number;
// //   isAccessible?: boolean;
// // }

// // const DEFAULT_COURSE_IMAGE = '/module-images/default-course.jpg';

// // export default function TestModulePage() {
// //   const router = useRouter();
// //   const { userId, isLoaded, getToken } = useAuth();
// //   const progressManager = useProgressManager();
  
// //   const [courses, setCourses] = useState<Course[]>([]);
// //   const [moduleProgress, setModuleProgress] = useState<ProgressRecord>({});
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState<string | null>(null);

// //   const fetchCourses = async () => {
// //     try {
// //       setLoading(true);
// //       setError(null);

// //       if (!userId) {
// //         setError('Please sign in to access courses');
// //         return;
// //       }

// //       const token = await getToken();
// //       const response = await axios.get('http://localhost:5000/api/courses', {
// //         headers: {
// //           'Authorization': `Bearer ${token}`,
// //           'Content-Type': 'application/json'
// //         }
// //       });
      
// //       if (response.data?.courses) {
// //         const coursesData = response.data.courses.map((course: any) => ({
// //           ...course,
// //           id: course._id,
// //           image: course.image || DEFAULT_COURSE_IMAGE,
// //           isAccessible: false
// //         }));
        
// //         setCourses(coursesData);
// //       } else {
// //         setError('Invalid response format from server');
// //       }
// //     } catch (err: any) {
// //       console.error('Error fetching courses:', err);
// //       setError(err.response?.status === 401 
// //         ? 'Please sign in to access courses' 
// //         : 'Failed to load courses. Please try again later.');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const loadProgress = async () => {
// //     if (!progressManager || !userId) return;

// //     try {
// //       const progress = await progressManager.getAllProgress();
// //       setModuleProgress(progress);
// //     } catch (err) {
// //       console.error('Error loading progress:', err);
// //     }
// //   };

// //   useEffect(() => {
// //     if (isLoaded && userId) {
// //       fetchCourses();
// //     } else if (isLoaded && !userId) {
// //       fetchCourses();
// //     }
// //   }, [isLoaded, userId]);

// //   useEffect(() => {
// //     if (progressManager && userId) {
// //       loadProgress();
// //     }
// //   }, [progressManager, userId]);

// //   useEffect(() => {
// //     const handleProgressUpdate = (event: CustomEvent<{ progress: ProgressRecord; userId: string }>) => {
// //       if (event.detail.userId === userId) {
// //         setModuleProgress(event.detail.progress);
// //       }
// //     };

// //     window.addEventListener('moduleProgressUpdate', handleProgressUpdate as EventListener);
// //     return () => window.removeEventListener('moduleProgressUpdate', handleProgressUpdate as EventListener);
// //   }, [userId]);

// //   const getUpdatedCourses = () => {
// //     return courses.map((course, index) => {
// //       if (course.orderNumber === 1 || index === 0) {
// //         return { ...course, isAccessible: true };
// //       }
      
// //       const previousCourse = courses.find(c => c.orderNumber === course.orderNumber - 1);
// //       if (!previousCourse) {
// //         const prevCourse = courses[index - 1];
// //         const isAccessible = prevCourse ? (moduleProgress[prevCourse._id]?.isCompleted || false) : true;
// //         return { ...course, isAccessible };
// //       }
      
// //       const isAccessible = moduleProgress[previousCourse._id]?.isCompleted || false;
// //       return { ...course, isAccessible };
// //     });
// //   };

// //   const updatedCourses = getUpdatedCourses();
// //   const allModulesCompleted = courses.length > 0 && courses.every(
// //     course => moduleProgress[course._id]?.isCompleted
// //   );

// //   const handleCompleteModule = async (courseId: string, courseTitle: string) => {
// //     if (!userId || !progressManager) {
// //       router.push('/sign-in');
// //       return;
// //     }

// //     try {
// //       // In a real app, you would mark specific content as complete
// //       // For demo, we'll simulate completing all content
// //       const newProgress = {
// //         ...moduleProgress,
// //         [courseId]: {
// //           preAssessmentCompleted: true,
// //           videoWatched: true,
// //           postAssessmentCompleted: true,
// //           isCompleted: true
// //         }
// //       };
      
// //       setModuleProgress(newProgress);
      
// //       // Dispatch update event
// //       window.dispatchEvent(new CustomEvent('moduleProgressUpdate', { 
// //         detail: { progress: newProgress, userId }
// //       }));

// //       alert(`${courseTitle} marked as completed!`);
// //     } catch (error) {
// //       console.error('Error completing module:', error);
// //       alert('Failed to complete module. Please try again.');
// //     }
// //   };

// //   const handleDownloadCertificate = () => {
// //     if (!userId) {
// //       router.push('/sign-in');
// //       return;
// //     }

// //     // Certificate generation logic remains the same
// //     // ...
// //   };

// //   if (!isLoaded) return <LoadingState />;
// //   if (loading) return <LoadingState />;
// //   if (error) return <ErrorState error={error} onRetry={fetchCourses} />;

// //   return (
// //     <div className="min-h-screen bg-gray-50 p-6 mt-16">
// //       <div className="max-w-6xl mx-auto">
// //         <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
        
// //         {allModulesCompleted && (
// //           <CertificateBanner onDownload={handleDownloadCertificate} />
// //         )}
        
// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //           {updatedCourses.map((course) => (
// //             <CourseCard 
// //               key={course._id}
// //               course={course}
// //               progress={moduleProgress[course._id]}
// //               userId={userId}
// //               onComplete={() => handleCompleteModule(course._id, course.title)}
// //             />
// //           ))}
// //         </div>

// //         <DemoControls 
// //           courses={courses}
// //           onCompleteModule={handleCompleteModule}
// //           onResetProgress={() => {
// //             setModuleProgress({});
// //             if (userId && typeof window !== 'undefined') {
// //               localStorage.removeItem(`moduleProgress_${userId}`);
// //             }
// //           }}
// //         />
// //       </div>
// //     </div>
// //   );
// // }

// // // Component sub-parts
// // const LoadingState = () => (
// //   <div className="min-h-screen bg-gray-50 p-6 mt-16">
// //     <div className="max-w-6xl mx-auto">
// //       <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
// //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //         {[...Array(6)].map((_, index) => (
// //           <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
// //             <div className="h-48 bg-gray-300"></div>
// //             <div className="p-6">
// //               <div className="h-4 bg-gray-300 rounded mb-2"></div>
// //               <div className="h-6 bg-gray-300 rounded mb-2"></div>
// //               <div className="h-4 bg-gray-300 rounded mb-4"></div>
// //               <div className="flex justify-between">
// //                 <div className="h-4 bg-gray-300 rounded w-20"></div>
// //                 <div className="h-4 bg-gray-300 rounded w-16"></div>
// //               </div>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   </div>
// // );

// // const ErrorState = ({ error, onRetry }: { error: string, onRetry: () => void }) => (
// //   <div className="min-h-screen bg-gray-50 p-6 mt-16">
// //     <div className="max-w-6xl mx-auto">
// //       <h1 className="text-3xl font-bold text-gray-800 mb-8">All Modules</h1>
// //       <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
// //         <h3 className="font-bold text-red-800 text-lg mb-2">Error Loading Courses</h3>
// //         <p className="text-red-700 mb-4">{error}</p>
// //         <button
// //           onClick={onRetry}
// //           className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg"
// //         >
// //           Try Again
// //         </button>
// //       </div>
// //     </div>
// //   </div>
// // );

// // const CertificateBanner = ({ onDownload }: { onDownload: () => void }) => (
// //   <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8">
// //     <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
// //       <div>
// //         <h3 className="font-bold text-green-800 text-lg">Congratulations! 🎉</h3>
// //         <p className="text-green-700">
// //           You've successfully completed all modules. Download your certificate of completion.
// //         </p>
// //       </div>
// //       <button
// //         onClick={onDownload}
// //         className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded-lg whitespace-nowrap"
// //       >
// //         Download Certificate
// //       </button>
// //     </div>
// //   </div>
// // );

// // const CourseCard = ({ 
// //   course, 
// //   progress, 
// //   userId,
// //   onComplete 
// // }: { 
// //   course: Course, 
// //   progress?: ModuleProgress,
// //   userId: string | null,
// //   onComplete: () => void 
// // }) => (
// //   <div className={`bg-white rounded-lg shadow-md overflow-hidden border-l-4 transition-all duration-300 ${
// //     course.isAccessible ? 'border-blue-500 hover:shadow-lg' : 'border-gray-300'
// //   }`}>
// //     <div className="relative h-48 w-full">
// //       <Image
// //         src={course.image || DEFAULT_COURSE_IMAGE}
// //         alt={`${course.title} cover image`}
// //         fill
// //         className="object-cover"
// //         sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
// //         priority={course.orderNumber <= 3}
// //         onError={(e) => {
// //           const img = e.currentTarget as HTMLImageElement;
// //           img.src = DEFAULT_COURSE_IMAGE;
// //         }}
// //       />
// //       {!course.isAccessible && (
// //         <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
// //           <span className="text-white font-medium text-lg bg-black bg-opacity-70 px-3 py-1 rounded-full">
// //             🔒 Locked
// //           </span>
// //         </div>
// //       )}
// //     </div>
    
// //     <div className="p-6">
// //       <div className="flex justify-between items-start mb-2">
// //         {progress?.isCompleted && (
// //           <span className="text-xs font-semibold px-2 py-1 bg-green-100 text-green-800 rounded">
// //             ✅ Completed
// //           </span>
// //         )}
// //       </div>
// //       <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
// //         {course.title}
// //       </h2>
// //       <p className="text-gray-600 text-sm mb-4 line-clamp-2">
// //         {course.description}
// //       </p>
      
// //       <div className="flex justify-between items-center">
// //         {course.isAccessible ? (
// //           <Link 
// //             href={`/test-module/content/${course._id}`}
// //             className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center gap-1"
// //           >
// //             Start Module <span>→</span>
// //           </Link>
// //         ) : (
// //           <span className="text-gray-400 text-sm">
// //             {course.orderNumber === 1 ? 'Available' : 'Complete previous module to unlock'}
// //           </span>
// //         )}
        
// //         {course.isAccessible && !progress?.isCompleted && userId && (
// //           <button
// //             onClick={onComplete}
// //             className="text-xs bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded flex items-center gap-1"
// //           >
// //             <span>✓</span> Complete
// //           </button>
// //         )}
// //       </div>
// //     </div>
// //   </div>
// // );

// // const DemoControls = ({ 
// //   courses, 
// //   onCompleteModule,
// //   onResetProgress 
// // }: { 
// //   courses: Course[], 
// //   onCompleteModule: (id: string, title: string) => void,
// //   onResetProgress: () => void
// // }) => (
// //   <div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
// //     <h3 className="font-bold text-yellow-800 mb-2">Demo Controls</h3>
// //     <p className="text-sm text-yellow-700 mb-3">
// //       Use these buttons to simulate module completion for testing the sequential access.
// //     </p>
// //     <div className="flex flex-wrap gap-2">
// //       {courses.map(course => (
// //         <button
// //           key={course._id}
// //           onClick={() => onCompleteModule(course._id, course.title)}
// //           className="text-xs bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded flex items-center gap-1"
// //         >
// //           <span>✓</span> {course.title.substring(0, 20)}...
// //         </button>
// //       ))}
// //       <button
// //         onClick={onResetProgress}
// //         className="text-xs bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded flex items-center gap-1"
// //       >
// //         <span>↻</span> Reset All
// //       </button>
// //     </div>
    
// //     <div className="mt-4 p-3 bg-blue-50 rounded border">
// //       <h4 className="font-semibold text-blue-800 text-sm mb-2">🔄 Backend Integration Status</h4>
// //       <div className="text-xs text-blue-700 space-y-1">
// //         <div>✅ Progress syncs with backend database</div>
// //         <div>✅ User authentication with Clerk integrated</div>
// //         <div>✅ Cross-device progress synchronization enabled</div>
// //         <div>✅ Offline support with localStorage fallback</div>
// //       </div>
// //     </div>
// //   </div>
// // );