// 'use client';

// import { useState, useEffect, JSX } from 'react';
// import { useRouter } from 'next/navigation';
// import axios from 'axios';

// // Types for course data (updated to match your actual backend structure)
// interface ModuleData {
//   _id: string;
//   courseId?: string;
//   type?: string;
//   title: string;
//   description: string;
//   orderNumber?: number;
//   contentUrl?: string;
//   passingScore?: number | null;
//   isRequired?: boolean;
//   createdAt?: string;
//   updatedAt?: string;
//   // UI compatibility fields
//   id: string; // This will be set from _id
//   duration: string;
//   videoCount: number;
//   quizCount: number;
//   category: string;
//   instructor: string;
//   content: {
//     overview: string;
//     videoUrl?: string;
//     videoDuration?: string;
//   };
// }

// interface ModuleLayoutProps {
//   params: {
//     id: string;
//   };
// }

// const ModuleLayout: React.FC<ModuleLayoutProps> = ({ params }) => {
//   const router = useRouter();
//   const courseId = params?.id; // This is actually courseId now, but keeping variable names for UI consistency
  
//   // Debug logging to check what we're receiving
//   console.log('ModuleLayout params:', params);
//   console.log('Course ID:', courseId);
  
//   // State management
//   const [selectedField, setSelectedField] = useState<string>('overview');
//   const [moduleData, setModuleData] = useState<ModuleData | null>(null);
//   const [isLoading, setIsLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);
//   const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
//   const [isVideoWatched, setIsVideoWatched] = useState<boolean>(false);
//   const [selectedModule, setSelectedModule] = useState<number>(1);
//   const [isModuleDropdownOpen, setIsModuleDropdownOpen] = useState<boolean>(false);
//   const [availableModules, setAvailableModules] = useState<ModuleData[]>([]);

//   const sidebarItems = [
//     { id: 'overview', label: 'Overview', icon: '📋' },
//     { id: 'pre-assess', label: 'Pre Assessment', icon: '📝' },
//     { id: 'video', label: 'Video', icon: '🎥' },
//     { id: 'post-assess', label: 'Post Assessment', icon: '✅' }
//   ];

//   // Axios configuration
//   const apiClient = axios.create({
//     baseURL: 'http://localhost:5000/api',
//     timeout: 10000,
//     headers: {
//       'Content-Type': 'application/json',
//     },
//   });

//   // Add request interceptor for logging
//   apiClient.interceptors.request.use(
//     (config) => {
//       console.log('Making API request:', config.method?.toUpperCase(), config.url);
//       return config;
//     },
//     (requestError) => {
//       console.error('Request error:', requestError);
//       return Promise.reject(requestError);
//     }
//   );

//   // Add response interceptor for error handling
//   apiClient.interceptors.response.use(
//     (response) => {
//       console.log('API response:', response.status, response.config.url);
//       return response;
//     },
//     (responseError) => {
//       console.error('Response error:', {
//         status: responseError.response?.status,
//         statusText: responseError.response?.statusText,
//         data: responseError.response?.data,
//         url: responseError.config?.url
//       });
//       return Promise.reject(responseError);
//     }
//   );

//   // Fetch course contents from backend using courseId (updated endpoint)
//   const fetchModuleData = async (id: string): Promise<void> => {
//     try {
//       setIsLoading(true);
//       setError(null);

//       console.log('Fetching course contents for courseId:', id);
//       console.log('Full API URL:', `${apiClient.defaults.baseURL}/content/course/${id}`);

//       // First, let's try to fetch all courses to see what's available
//       try {
//         const allCoursesResponse = await apiClient.get('/courses');
//         console.log('Available courses:', allCoursesResponse.data);
//       } catch (listError) {
//         console.log('Could not fetch courses list:', listError);
//       }

//       // Now try to fetch the course contents using the courseId
//       const response = await apiClient.get(`/courses/${id}/content`);
//       const data = response.data;
      
//       console.log('Fetched course contents data:', data);
      
//       // Extract course info and contents
//       const courseInfo = data.course;
//       const contents = data.contents || [];
      
//       // Transform the course data to match UI expectations
//       const transformedData: ModuleData = {
//         _id: courseInfo.id,
//         id: courseInfo.id || 'unknown-id',
//         title: courseInfo.title,
//         description: courseInfo.description,
//         duration: "45 mins", // Default duration if not provided
//         videoCount: contents.filter((c: any) => c.type === 'video').length || 1,
//         quizCount: contents.filter((c: any) => c.type.includes('assessment')).length || 2,
//         category: "Programming", // Default category
//         instructor: "Course Instructor", // Default instructor
//         content: {
//           overview: courseInfo.description || "Course overview content",
//           videoUrl: contents.find((c: any) => c.type === 'video')?.contentUrl,
//           videoDuration: "45 mins"
//         }
//       };
      
//       console.log('Fetched and transformed course data:', transformedData);
//       setModuleData(transformedData);
      
//     } catch (err) {
//       console.error('Error fetching course data:', err);
//       if (axios.isAxiosError(err)) {
//         console.error('Axios error details:', {
//           status: err.response?.status,
//           statusText: err.response?.statusText,
//           data: err.response?.data,
//           url: err.config?.url,
//           method: err.config?.method
//         });
        
//         if (err.response?.status === 404) {
//           setError(`Course contents not found. Course ID: ${id}`);
//         } else if (err.response?.status === 500) {
//           setError('Server error. Please try again later.');
//         } else {
//           setError(`Failed to load course data: ${err.response?.status} ${err.response?.statusText}`);
//         }
//       } else {
//         setError('Network error. Please check your connection.');
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Fetch available courses list using axios (updated endpoint)
//   const fetchAvailableModules = async (): Promise<void> => {
//     try {
//       console.log('Fetching available courses...');
      
//       // Updated to use courses endpoint instead of modules
//       const response = await apiClient.get('/courses');
//       const courses: ModuleData[] = response.data;
      
//       // Transform courses data to match UI expectations
//       const transformedCourses = courses.map(course => ({
//         ...course,
//         id: course._id || course.courseId || 'unknown-id', // Ensure id is always a string
//         duration: course.duration || "45 mins",
//         videoCount: course.videoCount || 1,
//         quizCount: course.quizCount || 2,
//         category: course.category || "Programming",
//         instructor: course.instructor || "Course Instructor",
//         content: {
//           overview: course.description || "Course overview content",
//           videoUrl: course.contentUrl,
//           videoDuration: course.duration || "45 mins"
//         }
//       }));
      
//       console.log('Available courses (transformed):', transformedCourses);
//       setAvailableModules(transformedCourses);
      
//       // Set the selected module number based on the current courseId
//       if (courseId && transformedCourses.length > 0) {
//         const courseIndex = transformedCourses.findIndex(c => c.id === courseId);
//         if (courseIndex !== -1) {
//           setSelectedModule(courseIndex + 1);
//         }
//       }
//     } catch (err) {
//       console.error('Error fetching available courses:', err);
//       // Don't set error state for available modules as it's not critical
//     }
//   };

//   // Fetch course data when courseId changes
//   useEffect(() => {
//     if (!courseId) {
//       setIsLoading(false);
//       setError('Course ID is required');
//       return;
//     }

//     fetchModuleData(courseId);
//   }, [courseId]);

//   // Fetch available courses list on component mount
//   useEffect(() => {
//     fetchAvailableModules();
//   }, [courseId]);

//   // Handle module selection from dropdown (now handles course selection)
//   const handleModuleSelect = async (moduleNumber: number): Promise<void> => {
//     setIsModuleDropdownOpen(false);
//     setSelectedModule(moduleNumber);
//     setIsVideoWatched(false);
//     setSelectedField('overview');
    
//     if (availableModules[moduleNumber - 1]) {
//       const newCourse = availableModules[moduleNumber - 1];
      
//       try {
//         setIsLoading(true);
//         setError(null);

//         console.log('Switching to course:', newCourse.id);

//         // Updated to use courses endpoint
//         const response = await apiClient.get(`/courses/${newCourse.id}`);
//         const data: ModuleData = response.data;
        
//         setModuleData(data);
        
//         // Update URL without page refresh - keeping /modules/ path for UI consistency
//         router.replace(`/modules/${newCourse.id}`);
//       } catch (err) {
//         console.error('Error fetching course data:', err);
//         if (axios.isAxiosError(err)) {
//           setError(`Failed to load course data: ${err.response?.status} ${err.response?.statusText}`);
//         } else {
//           setError('Failed to load course data');
//         }
//       } finally {
//         setIsLoading(false);
//       }
//     }
//   };

//   // Close sidebar when selecting an item on mobile
//   const handleSidebarItemClick = (itemId: string): void => {
//     setSelectedField(itemId);
//     setIsSidebarOpen(false);
//     setIsModuleDropdownOpen(false);
//   };

//   // Toggle video watched status
//   const toggleVideoWatched = (): void => {
//     setIsVideoWatched(!isVideoWatched);
//   };

//   // Error handling for missing courseId
//   if (!courseId) {
//     console.log('No courseId found in params:', params);
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <h1 className="text-2xl font-bold text-red-600 mb-4">Error: Course ID Missing</h1>
//           <p className="text-gray-600 mb-4">The course ID could not be found in the URL.</p>
//           <p className="text-sm text-gray-500 mb-4">Debug: {JSON.stringify(params)}</p>
//           <div className="space-y-2">
//             <button 
//               onClick={async () => {
//                 try {
//                   const response = await apiClient.get('/courses');
//                   console.log('Available courses:', response.data);
//                   alert('Check console for available courses');
//                 } catch (error) {
//                   console.error('Error fetching courses:', error);
//                   alert('Error fetching courses - check console');
//                 }
//               }}
//               className="mt-4 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors mr-2"
//             >
//               Test API Connection
//             </button>
//             <button 
//               onClick={() => router.push('/modules')}
//               className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
//             >
//               Back to Courses
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Loading state
//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-white">
//         {/* Loading Header */}
//         <div className="bg-gradient-to-r from-blue-500 to-white">
//           <div className="px-4 sm:px-8 py-4">
//             <div className="animate-pulse">
//               <div className="h-6 bg-white/20 rounded w-32 mb-2"></div>
//               <div className="h-6 sm:h-8 bg-white/30 rounded w-full sm:w-96 mb-3"></div>
//               <div className="flex flex-wrap gap-2 sm:gap-4">
//                 <div className="h-4 bg-white/20 rounded w-20"></div>
//                 <div className="h-4 bg-white/20 rounded w-24"></div>
//                 <div className="h-4 bg-white/20 rounded w-20"></div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Loading Content */}
//         <div className="flex">
//           <div className="hidden md:block w-48 bg-white shadow-sm border-r min-h-screen">
//             <div className="p-4 space-y-2">
//               {Array.from({ length: 4 }).map((_, i) => (
//                 <div key={i} className="h-10 bg-gray-200 rounded animate-pulse"></div>
//               ))}
//             </div>
//           </div>
//           <div className="flex-1 p-4 sm:p-8">
//             <div className="max-w-4xl mx-auto space-y-4">
//               <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
//               <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
//               <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2"></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Error state
//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center max-w-md mx-auto p-6">
//           <div className="text-red-500 mb-4">
//             <svg className="h-16 w-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//             </svg>
//           </div>
//           <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Course</h1>
//           <p className="text-gray-600 mb-6">{error}</p>
//           <div className="space-x-4">
//             <button 
//               onClick={() => courseId && fetchModuleData(courseId)}
//               className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
//             >
//               Try Again
//             </button>
//             <button 
//               onClick={() => router.push('/modules')}
//               className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
//             >
//               Back to Courses
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // No data found
//   if (!moduleData) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center max-w-md mx-auto p-6">
//           <div className="text-gray-400 mb-4">
//             <svg className="h-16 w-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//             </svg>
//           </div>
//           <h1 className="text-2xl font-bold text-gray-600 mb-4">Course Not Found</h1>
//           <p className="text-gray-600 mb-6">The requested course could not be found.</p>
//           <button 
//             onClick={() => router.push('/modules')}
//             className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
//           >
//             Back to Courses
//           </button>
//         </div>
//       </div>
//     );
//   }
  
//   const renderContent = (): JSX.Element => {
//     switch (selectedField) {
//       case 'overview':
//         return (
//           <div className="p-4 sm:p-8 max-w-5xl mx-auto">
//             <div className="bg-orange-100 rounded-lg p-6 sm:p-12 mb-6">
//               <p className="text-black text-sm sm:text-md leading-relaxed mb-4">
//                 {moduleData.content.overview || moduleData.description}
//               </p>
//               <div className="mt-6 space-y-2">
//                 <p className="text-sm text-gray-600">
//                   <strong>Instructor:</strong> {moduleData.instructor}
//                 </p>
//                 <p className="text-sm text-gray-600">
//                   <strong>Category:</strong> {moduleData.category}
//                 </p>
//                 <p className="text-sm text-gray-600">
//                   <strong>Duration:</strong> {moduleData.duration}
//                 </p>
//               </div>
//             </div>

//             <div className="flex justify-center">
//               <button
//                 onClick={() => setSelectedField('pre-assess')}
//                 className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 Next Page
//               </button>
//             </div>
//           </div>
//         );

//       case 'pre-assess':
//         return (
//           <div className="p-4 sm:p-8 max-w-5xl mx-auto">
//             <div className="bg-orange-100 rounded-t-lg overflow-hidden">
//               {/* Desktop/Tablet Grid Header */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">PRE ASSESSMENT</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">STATUS</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">GRADE</div>
//               </div>

//               {/* Mobile Header */}
//               <div className="sm:hidden px-4 py-3 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">PRE ASSESSMENT</div>
//               </div>

//               {/* Desktop/Tablet Grid Content */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 items-center border border-blue-300 bg-white">
//                 <div className="flex items-start gap-3">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Pre-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//               </div>

//               {/* Mobile Content */}
//               <div className="sm:hidden border border-blue-300 bg-white p-4">
//                 <div className="flex items-start gap-3 mb-4">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Pre-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <div>
//                     <div className="text-gray-600 mb-1">Status:</div>
//                     <span className="text-gray-400">--</span>
//                   </div>
//                   <div>
//                     <div className="text-gray-600 mb-1">Grade:</div>
//                     <span className="text-gray-400">--</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col sm:flex-row justify-center mt-8 gap-3 sm:gap-4">
//               <button
//                 onClick={() => {
//                   console.log("Navigating to:", `/modules/${courseId}/pre-assignment`);
//                   router.push(`/modules/${courseId}/pre-assignment`);
//                 }}
//                 className="bg-blue-500 hover:bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 START QUIZ
//               </button>
//               <button
//                 onClick={() => setSelectedField('video')}
//                 className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 NEXT PAGE
//               </button>
//             </div>
//           </div>
//         );

//       case 'video':
//         return (
//           <div className='mb-4 max-w-5xl mx-auto'>
//             <div className="p-4 sm:p-6 rounded-lg max-w-4xl mx-auto my-4">
//               <div className='bg-orange-100 p-3 sm:p-2 rounded-lg mb-4'>
//                 <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
//                   <h3 className="text-sm sm:text-md font-semibold">Lessons With Video Content</h3>
//                   <div className="flex items-center gap-3">
//                     <span className="text-sm sm:text-md text-black">
//                       {moduleData.content.videoDuration || moduleData.duration}
//                     </span>
//                     <div className="flex items-center gap-2">
//                       <span className={`w-3 h-3 rounded-full ${isVideoWatched ? 'bg-green-500' : 'bg-gray-300'}`}></span>
//                       <span className="text-xs text-gray-600">
//                         {isVideoWatched ? 'Watched' : 'Not Watched'}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="rounded-xl overflow-hidden mb-6">
//                 <video
//                   controls
//                   className="w-full sm:w-4/5 h-auto sm:h-2/3 rounded-xl mx-auto"
//                   poster="https://dummyimage.com/800x450/ccc/000&text=Video+Thumbnail"
//                 >
//                   <source 
//                     src={moduleData.content.videoUrl || moduleData.contentUrl || "https://www.w3schools.com/html/mov_bbb.mp4"} 
//                     type="video/mp4" 
//                   />
//                   Your browser does not support the video tag.
//                 </video>
//               </div>

//               <div className="bg-orange-100 p-4 sm:p-6 rounded-lg text-sm text-gray-800 mb-4">
//                 Welcome to your Guided Project for {moduleData.title}. In this video content, 
//                 you&apos;ll learn step-by-step through practical examples. Have a question or want to 
//                 discuss your course content with peers, checkout our community discussion forums.
//               </div>

//               {/* Mark as Watched/Unwatched Button */}
//               <div className="flex justify-center">
//                 <button
//                   onClick={toggleVideoWatched}
//                   className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2
//                     ${isVideoWatched 
//                       ? 'bg-green-500 hover:bg-green-600 text-white' 
//                       : 'bg-gray-500 hover:bg-gray-600 text-white'
//                     }`}
//                 >
//                   {isVideoWatched ? (
//                     <>
//                       <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                       </svg>
//                       Mark as Unwatched
//                     </>
//                   ) : (
//                     <>
//                       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
//                       </svg>
//                       Mark as Watched
//                     </>
//                   )}
//                 </button>
//               </div>
//             </div>
//             <div className="flex justify-center px-4">
//               <button
//                 onClick={() => setSelectedField('post-assess')}
//                 className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors mt-1"
//               >
//                 NEXT PAGE
//               </button>
//             </div>
//           </div>
//         );

//       case 'post-assess':
//         return (
//           <div className="p-4 sm:p-8 mb-2 max-w-5xl mx-auto">
//             <div className="bg-orange-100 rounded-t-lg border-gray-200 mb-2 overflow-hidden">
//               {/* Desktop/Tablet Grid Header */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">POST ASSESSMENT</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">STATUS</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">GRADE</div>
//               </div>

//               {/* Mobile Header */}
//               <div className="sm:hidden px-4 py-3 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">POST ASSESSMENT</div>
//               </div>

//               {/* Desktop/Tablet Grid Content */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 items-center border border-blue-300 bg-white">
//                 <div className="flex items-start gap-3">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Post-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//               </div>

//               {/* Mobile Content */}
//               <div className="sm:hidden border border-blue-300 bg-white p-4">
//                 <div className="flex items-start gap-3 mb-4">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Post-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <div>
//                     <div className="text-gray-600 mb-1">Status:</div>
//                     <span className="text-gray-400">--</span>
//                   </div>
//                   <div>
//                     <div className="text-gray-600 mb-1">Grade:</div>
//                     <span className="text-gray-400">--</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-center mt-8 px-4">
//               <button
//                 onClick={() => {
//                   console.log("Navigating to:", `/modules/${courseId}/post-assignment`);
//                   router.push(`/modules/${courseId}/post-assignment`);
//                 }}
//                 className="bg-blue-500 text-white hover:bg-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 START QUIZ
//               </button>
//             </div>
//           </div>
//         );

//       default:
//         return (
//           <div className="p-6 text-center">
//             <p className="text-gray-600">Select a section from the sidebar</p>
//           </div>
//         );
//     }
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Header with gradient background */}
//       <div className="bg-gradient-to-r from-blue-500 to-white text-white">
//         <div className="px-4 sm:px-8 py-4">
//           <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm mb-2">
//             <span className="bg-orange-500 px-2 py-1 rounded text-xs font-medium w-fit">
//               {moduleData.category.toUpperCase()}
//             </span>
//             <span className="text-blue-100">by {moduleData.instructor}</span>
//           </div>
//           <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 break-words">
//             {moduleData.title.toUpperCase()}
//           </h1>
//         </div>

//         {/* Mobile Menu Button */}
//         <div className="md:hidden px-4 pb-4">
//           <button
//             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//             className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
//           >
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//             Menu
//           </button>
//         </div>
//       </div>

//       <div className="flex relative">
//         {/* Mobile Sidebar Overlay */}
//         {isSidebarOpen && (
//           <div 
//             className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-20"
//             onClick={() => setIsSidebarOpen(false)}
//           />
//         )}

//         {/* Sidebar */}
//         <div className={`
//           ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
//           md:translate-x-0 transition-transform duration-300 ease-in-out
//           fixed md:static top-0 left-0 z-30 md:z-auto
//           w-64 md:w-48 bg-white shadow-lg md:shadow-sm border-r border-gray-200 min-h-screen
//         `}>
//           {/* Mobile Close Button */}
//           <div className="md:hidden flex justify-between items-center p-4 border-b border-gray-200">
//             <button
//               onClick={() => setIsModuleDropdownOpen(!isModuleDropdownOpen)}
//               className="flex items-center gap-2 hover:bg-orange-50 p-2 rounded-lg transition-colors"
//             >
//               <svg 
//                 className={`w-5 h-5 text-orange-500 transition-transform ${
//                   isModuleDropdownOpen ? 'rotate-180' : ''
//                 }`} 
//                 fill="currentColor" 
//                 viewBox="0 0 24 24"
//               >
//                 <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
//               </svg>
//               <h2 className="text-lg font-bold text-orange-500">MODULE {selectedModule}</h2>
//             </button>
//             <button
//               onClick={() => setIsSidebarOpen(false)}
//               className="text-gray-500 hover:text-gray-700"
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>
//           </div>

//           {/* Mobile Module List */}
//           {isModuleDropdownOpen && (
//             <div className="md:hidden px-4 pb-4">
//               <div className="bg-orange-50 rounded-lg overflow-hidden">
//                 {availableModules.map((module, index) => (
//                   <button
//                     key={module.id}
//                     onClick={() => handleModuleSelect(index + 1)}
//                     className={`w-full text-left px-4 py-3 text-sm border-b border-orange-100 last:border-b-0 transition-colors ${
//                       selectedModule === index + 1
//                         ? 'bg-orange-200 text-gray-900 font-semibold'
//                         : 'text-gray-500 hover:bg-orange-100 hover:text-gray-700'
//                     }`}
//                   >
//                     Module {index + 1}: {module.title}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Desktop Header with orange arrow */}
//           <div className="hidden md:block p-4 text-center">
//             <div className="flex items-center justify-center gap-2 mb-2">
//               <button
//                 onClick={() => setIsModuleDropdownOpen(!isModuleDropdownOpen)}
//                 className="flex items-center gap-2 hover:bg-orange-50 p-2 rounded-lg transition-colors"
//               >
//                 <svg 
//                   className={`w-6 h-6 text-orange-500 transition-transform ${
//                     isModuleDropdownOpen ? 'rotate-180' : ''
//                   }`} 
//                   fill="currentColor" 
//                   viewBox="0 0 24 24"
//                 >
//                   <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
//                 </svg>
//                 <h2 className="text-lg font-bold text-orange-500">MODULE {selectedModule}</h2>
//               </button>
//             </div>
//           </div>

//           {/* Module List - Updated Design with Toggle */}
//           {isModuleDropdownOpen && (
//             <div className="px-4 pb-4">
//               <div className="bg-orange-50 rounded-lg overflow-hidden">
//                 {availableModules.map((module, index) => (
//                   <button
//                     key={module.id}
//                     onClick={() => handleModuleSelect(index + 1)}
//                     className={`w-full text-left px-4 py-3 text-sm border-b border-orange-100 last:border-b-0 transition-colors ${
//                       selectedModule === index + 1
//                         ? 'bg-orange-200 text-gray-900 font-semibold'
//                         : 'text-gray-500 hover:bg-orange-100 hover:text-gray-700'
//                     }`}
//                   >
//                     Module {index + 1}: {module.title.length > 30 ? module.title.substring(0, 30) + '...' : module.title}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}

//           <nav className="py-2 mx-4">
//             <ul className="space-y-1">
//               {sidebarItems.map((item) => (
//                 <li key={item.id}>
//                   <button
//                     onClick={() => handleSidebarItemClick(item.id)}
//                     className={`w-full flex items-center justify-center px-4 py-3 md:py-2 text-sm rounded-lg transition-colors duration-200
//                       ${selectedField === item.id
//                         ? 'bg-[#E8EBF9] text-[#0072CE] font-semibold'
//                         : 'text-gray-700 hover:bg-gray-50'
//                       }`}
//                   >
//                     <span className="font-medium text-center">{item.label}</span>
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </nav>
//         </div>

//         {/* Main Content Area */}
//         <div className="flex-1 pt-4 sm:pt-8">
//           {renderContent()}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ModuleLayout;



// 'use client';

// import { useState, useEffect, JSX } from 'react';
// import { useRouter } from 'next/navigation';
// import axios from 'axios';

// // Types for course data (renamed from ModuleData but keeping same structure for UI compatibility)
// interface ModuleData {
//   id: string;
//   title: string;
//   description: string;
//   duration: string;
//   videoCount: number;
//   quizCount: number;
//   category: string;
//   instructor: string;
//   content: {
//     overview: string;
//     videoUrl?: string;
//     videoDuration?: string;
//   };
// }

// interface ModuleLayoutProps {
//   params: {
//     id: string;
//   };
// }

// const ModuleLayout: React.FC<ModuleLayoutProps> = ({ params }) => {
//   const router = useRouter();
//   const courseId = params?.id; // This is actually courseId now, but keeping variable names for UI consistency
  
//   // Debug logging to check what we're receiving
//   console.log('ModuleLayout params:', params);
//   console.log('Course ID:', courseId);
  
//   // State management
//   const [selectedField, setSelectedField] = useState<string>('overview');
//   const [moduleData, setModuleData] = useState<ModuleData | null>(null);
//   const [isLoading, setIsLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);
//   const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
//   const [isVideoWatched, setIsVideoWatched] = useState<boolean>(false);
//   const [selectedModule, setSelectedModule] = useState<number>(1);
//   const [isModuleDropdownOpen, setIsModuleDropdownOpen] = useState<boolean>(false);
//   const [availableModules, setAvailableModules] = useState<ModuleData[]>([]);

//   const sidebarItems = [
//     { id: 'overview', label: 'Overview', icon: '📋' },
//     { id: 'pre-assess', label: 'Pre Assessment', icon: '📝' },
//     { id: 'video', label: 'Video', icon: '🎥' },
//     { id: 'post-assess', label: 'Post Assessment', icon: '✅' }
//   ];

//   // Axios configuration
//   const apiClient = axios.create({
//     baseURL: 'http://localhost:5000/api',
//     timeout: 10000,
//     headers: {
//       'Content-Type': 'application/json',
//     },
//   });

//   // Add request interceptor for logging
//   apiClient.interceptors.request.use(
//     (config) => {
//       console.log('Making API request:', config.method?.toUpperCase(), config.url);
//       return config;
//     },
//     (requestError) => {
//       console.error('Request error:', requestError);
//       return Promise.reject(requestError);
//     }
//   );

//   // Add response interceptor for error handling
//   apiClient.interceptors.response.use(
//     (response) => {
//       console.log('API response:', response.status, response.config.url);
//       return response;
//     },
//     (responseError) => {
//       console.error('Response error:', {
//         status: responseError.response?.status,
//         statusText: responseError.response?.statusText,
//         data: responseError.response?.data,
//         url: responseError.config?.url
//       });
//       return Promise.reject(responseError);
//     }
//   );

//   // Fetch course data from backend using axios (updated endpoint)
//   const fetchModuleData = async (id: string): Promise<void> => {
//     try {
//       setIsLoading(true);
//       setError(null);

//       console.log('Fetching course data for ID:', id);

//       // Updated to use courses endpoint instead of modules
//       const response = await apiClient.get(`/courses/${courseId}`);
//       const data: ModuleData = response.data;
      
//       console.log('Fetched course data:', data);
//       setModuleData(data);
      
//     } catch (err) {
//       console.error('Error fetching course data:', err);
//       if (axios.isAxiosError(err)) {
//         if (err.response?.status === 404) {
//           setError('Course not found');
//         } else if (err.response?.status == 500) {
//           setError('Server error. Please try again later.');
//         } else {
//           setError(`Failed to load course data: ${err.response?.status} ${err.response?.statusText}`);
//         }
//       } else {
//         setError('Network error. Please check your connection.');
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Fetch available courses list using axios (updated endpoint)
//   const fetchAvailableModules = async (): Promise<void> => {
//     try {
//       console.log('Fetching available courses...');
      
//       // Updated to use courses endpoint instead of modules
//       const response = await apiClient.get('/courses');
//       const courses: ModuleData[] = response.data;
      
//       console.log('Available courses:', courses);
//       setAvailableModules(courses);
      
//       // Set the selected module number based on the current courseId
//       if (courseId && courses.length > 0) {
//         const courseIndex = courses.findIndex(c => c.id === courseId);
//         if (courseIndex !== -1) {
//           setSelectedModule(courseIndex + 1);
//         }
//       }
//     } catch (err) {
//       console.error('Error fetching available courses:', err);
//       // Don't set error state for available modules as it's not critical
//     }
//   };

//   // Fetch course data when courseId changes
//   useEffect(() => {
//     if (!courseId) {
//       setIsLoading(false);
//       setError('Course ID is required');
//       return;
//     }

//     fetchModuleData(courseId);
//   }, [courseId]);

//   // Fetch available courses list on component mount
//   useEffect(() => {
//     fetchAvailableModules();
//   }, [courseId]);

//   // Handle module selection from dropdown (now handles course selection)
//   const handleModuleSelect = async (moduleNumber: number): Promise<void> => {
//     setIsModuleDropdownOpen(false);
//     setSelectedModule(moduleNumber);
//     setIsVideoWatched(false);
//     setSelectedField('overview');
    
//     if (availableModules[moduleNumber - 1]) {
//       const newCourse = availableModules[moduleNumber - 1];
      
//       try {
//         setIsLoading(true);
//         setError(null);

//         console.log('Switching to course:', newCourse.id);

//         // Updated to use courses endpoint
//         const response = await apiClient.get(`/courses/${newCourse.id}`);
//         const data: ModuleData = response.data;
        
//         setModuleData(data);
        
//         // Update URL without page refresh - keeping /modules/ path for UI consistency
//         router.replace(`/modules/${newCourse.id}`);
//       } catch (err) {
//         console.error('Error fetching course data:', err);
//         if (axios.isAxiosError(err)) {
//           setError(`Failed to load course data: ${err.response?.status} ${err.response?.statusText}`);
//         } else {
//           setError('Failed to load course data');
//         }
//       } finally {
//         setIsLoading(false);
//       }
//     }
//   };

//   // Close sidebar when selecting an item on mobile
//   const handleSidebarItemClick = (itemId: string): void => {
//     setSelectedField(itemId);
//     setIsSidebarOpen(false);
//     setIsModuleDropdownOpen(false);
//   };

//   // Toggle video watched status
//   const toggleVideoWatched = (): void => {
//     setIsVideoWatched(!isVideoWatched);
//   };

//   // Error handling for missing courseId
//   if (!courseId) {
//     console.log('No courseId found in params:', params);
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <h1 className="text-2xl font-bold text-red-600 mb-4">Error: Course ID Missing</h1>
//           <p className="text-gray-600 mb-4">The course ID could not be found in the URL.</p>
//           <p className="text-sm text-gray-500 mb-4">Debug: {JSON.stringify(params)}</p>
//           <button 
//             onClick={() => router.push('/modules')}
//             className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
//           >
//             Back to Courses
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // Loading state
//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-white">
//         {/* Loading Header */}
//         <div className="bg-gradient-to-r from-blue-500 to-white">
//           <div className="px-4 sm:px-8 py-4">
//             <div className="animate-pulse">
//               <div className="h-6 bg-white/20 rounded w-32 mb-2"></div>
//               <div className="h-6 sm:h-8 bg-white/30 rounded w-full sm:w-96 mb-3"></div>
//               <div className="flex flex-wrap gap-2 sm:gap-4">
//                 <div className="h-4 bg-white/20 rounded w-20"></div>
//                 <div className="h-4 bg-white/20 rounded w-24"></div>
//                 <div className="h-4 bg-white/20 rounded w-20"></div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Loading Content */}
//         <div className="flex">
//           <div className="hidden md:block w-48 bg-white shadow-sm border-r min-h-screen">
//             <div className="p-4 space-y-2">
//               {Array.from({ length: 4 }).map((_, i) => (
//                 <div key={i} className="h-10 bg-gray-200 rounded animate-pulse"></div>
//               ))}
//             </div>
//           </div>
//           <div className="flex-1 p-4 sm:p-8">
//             <div className="max-w-4xl mx-auto space-y-4">
//               <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
//               <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
//               <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2"></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Error state
//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center max-w-md mx-auto p-6">
//           <div className="text-red-500 mb-4">
//             <svg className="h-16 w-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//             </svg>
//           </div>
//           <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Course</h1>
//           <p className="text-gray-600 mb-6">{error}</p>
//           <div className="space-x-4">
//             <button 
//               onClick={() => courseId && fetchModuleData(courseId)}
//               className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
//             >
//               Try Again
//             </button>
//             <button 
//               onClick={() => router.push('/modules')}
//               className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
//             >
//               Back to Courses
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // No data found
//   if (!moduleData) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center max-w-md mx-auto p-6">
//           <div className="text-gray-400 mb-4">
//             <svg className="h-16 w-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//             </svg>
//           </div>
//           <h1 className="text-2xl font-bold text-gray-600 mb-4">Course Not Found</h1>
//           <p className="text-gray-600 mb-6">The requested course could not be found.</p>
//           <button 
//             onClick={() => router.push('/modules')}
//             className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
//           >
//             Back to Courses
//           </button>
//         </div>
//       </div>
//     );
//   }
  
//   const renderContent = (): JSX.Element => {
//     switch (selectedField) {
//       case 'overview':
//         return (
//           <div className="p-4 sm:p-8 max-w-5xl mx-auto">
//             <div className="bg-orange-100 rounded-lg p-6 sm:p-12 mb-6">
//               <p className="text-black text-sm sm:text-md leading-relaxed mb-4">
//                 {moduleData.content.overview || moduleData.description}
//               </p>
//               <div className="mt-6 space-y-2">
//                 <p className="text-sm text-gray-600">
//                   <strong>Instructor:</strong> {moduleData.instructor}
//                 </p>
//                 <p className="text-sm text-gray-600">
//                   <strong>Category:</strong> {moduleData.category}
//                 </p>
//                 <p className="text-sm text-gray-600">
//                   <strong>Duration:</strong> {moduleData.duration}
//                 </p>
//               </div>
//             </div>

//             <div className="flex justify-center">
//               <button
//                 onClick={() => setSelectedField('pre-assess')}
//                 className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 Next Page
//               </button>
//             </div>
//           </div>
//         );

//       case 'pre-assess':
//         return (
//           <div className="p-4 sm:p-8 max-w-5xl mx-auto">
//             <div className="bg-orange-100 rounded-t-lg overflow-hidden">
//               {/* Desktop/Tablet Grid Header */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">PRE ASSESSMENT</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">STATUS</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">GRADE</div>
//               </div>

//               {/* Mobile Header */}
//               <div className="sm:hidden px-4 py-3 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">PRE ASSESSMENT</div>
//               </div>

//               {/* Desktop/Tablet Grid Content */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 items-center border border-blue-300 bg-white">
//                 <div className="flex items-start gap-3">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Pre-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//               </div>

//               {/* Mobile Content */}
//               <div className="sm:hidden border border-blue-300 bg-white p-4">
//                 <div className="flex items-start gap-3 mb-4">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Pre-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <div>
//                     <div className="text-gray-600 mb-1">Status:</div>
//                     <span className="text-gray-400">--</span>
//                   </div>
//                   <div>
//                     <div className="text-gray-600 mb-1">Grade:</div>
//                     <span className="text-gray-400">--</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col sm:flex-row justify-center mt-8 gap-3 sm:gap-4">
//               <button
//                 onClick={() => {
//                   console.log("Navigating to:", `/modules/${courseId}/pre-assignment`);
//                   router.push(`/modules/${courseId}/pre-assignment`);
//                 }}
//                 className="bg-blue-500 hover:bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 START QUIZ
//               </button>
//               <button
//                 onClick={() => setSelectedField('video')}
//                 className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 NEXT PAGE
//               </button>
//             </div>
//           </div>
//         );

//       case 'video':
//         return (
//           <div className='mb-4 max-w-5xl mx-auto'>
//             <div className="p-4 sm:p-6 rounded-lg max-w-4xl mx-auto my-4">
//               <div className='bg-orange-100 p-3 sm:p-2 rounded-lg mb-4'>
//                 <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
//                   <h3 className="text-sm sm:text-md font-semibold">Lessons With Video Content</h3>
//                   <div className="flex items-center gap-3">
//                     <span className="text-sm sm:text-md text-black">
//                       {moduleData.content.videoDuration || moduleData.duration}
//                     </span>
//                     <div className="flex items-center gap-2">
//                       <span className={`w-3 h-3 rounded-full ${isVideoWatched ? 'bg-green-500' : 'bg-gray-300'}`}></span>
//                       <span className="text-xs text-gray-600">
//                         {isVideoWatched ? 'Watched' : 'Not Watched'}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="rounded-xl overflow-hidden mb-6">
//                 <video
//                   controls
//                   className="w-full sm:w-4/5 h-auto sm:h-2/3 rounded-xl mx-auto"
//                   poster="https://dummyimage.com/800x450/ccc/000&text=Video+Thumbnail"
//                 >
//                   <source 
//                     src={moduleData.content.videoUrl || "https://www.w3schools.com/html/mov_bbb.mp4"} 
//                     type="video/mp4" 
//                   />
//                   Your browser does not support the video tag.
//                 </video>
//               </div>

//               <div className="bg-orange-100 p-4 sm:p-6 rounded-lg text-sm text-gray-800 mb-4">
//                 Welcome to your Guided Project for {moduleData.title}. In this video content, 
//                 you&apos;ll learn step-by-step through practical examples. Have a question or want to 
//                 discuss your course content with peers, checkout our community discussion forums.
//               </div>

//               {/* Mark as Watched/Unwatched Button */}
//               <div className="flex justify-center">
//                 <button
//                   onClick={toggleVideoWatched}
//                   className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2
//                     ${isVideoWatched 
//                       ? 'bg-green-500 hover:bg-green-600 text-white' 
//                       : 'bg-gray-500 hover:bg-gray-600 text-white'
//                     }`}
//                 >
//                   {isVideoWatched ? (
//                     <>
//                       <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                       </svg>
//                       Mark as Unwatched
//                     </>
//                   ) : (
//                     <>
//                       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
//                       </svg>
//                       Mark as Watched
//                     </>
//                   )}
//                 </button>
//               </div>
//             </div>
//             <div className="flex justify-center px-4">
//               <button
//                 onClick={() => setSelectedField('post-assess')}
//                 className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors mt-1"
//               >
//                 NEXT PAGE
//               </button>
//             </div>
//           </div>
//         );

//       case 'post-assess':
//         return (
//           <div className="p-4 sm:p-8 mb-2 max-w-5xl mx-auto">
//             <div className="bg-orange-100 rounded-t-lg border-gray-200 mb-2 overflow-hidden">
//               {/* Desktop/Tablet Grid Header */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">POST ASSESSMENT</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">STATUS</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">GRADE</div>
//               </div>

//               {/* Mobile Header */}
//               <div className="sm:hidden px-4 py-3 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">POST ASSESSMENT</div>
//               </div>

//               {/* Desktop/Tablet Grid Content */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 items-center border border-blue-300 bg-white">
//                 <div className="flex items-start gap-3">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Post-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//               </div>

//               {/* Mobile Content */}
//               <div className="sm:hidden border border-blue-300 bg-white p-4">
//                 <div className="flex items-start gap-3 mb-4">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Post-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <div>
//                     <div className="text-gray-600 mb-1">Status:</div>
//                     <span className="text-gray-400">--</span>
//                   </div>
//                   <div>
//                     <div className="text-gray-600 mb-1">Grade:</div>
//                     <span className="text-gray-400">--</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-center mt-8 px-4">
//               <button
//                 onClick={() => {
//                   console.log("Navigating to:", `/modules/${courseId}/post-assignment`);
//                   router.push(`/modules/${courseId}/post-assignment`);
//                 }}
//                 className="bg-blue-500 text-white hover:bg-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 START QUIZ
//               </button>
//             </div>
//           </div>
//         );

//       default:
//         return (
//           <div className="p-6 text-center">
//             <p className="text-gray-600">Select a section from the sidebar</p>
//           </div>
//         );
//     }
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Header with gradient background */}
//       <div className="bg-gradient-to-r from-blue-500 to-white text-white">
//         <div className="px-4 sm:px-8 py-4">
//           <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm mb-2">
//             <span className="bg-orange-500 px-2 py-1 rounded text-xs font-medium w-fit">
//               {moduleData.category.toUpperCase()}
//             </span>
//             <span className="text-blue-100">by {moduleData.instructor}</span>
//           </div>
//           <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 break-words">
//             {moduleData.title.toUpperCase()}
//           </h1>
//         </div>

//         {/* Mobile Menu Button */}
//         <div className="md:hidden px-4 pb-4">
//           <button
//             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//             className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
//           >
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//             Menu
//           </button>
//         </div>
//       </div>

//       <div className="flex relative">
//         {/* Mobile Sidebar Overlay */}
//         {isSidebarOpen && (
//           <div 
//             className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-20"
//             onClick={() => setIsSidebarOpen(false)}
//           />
//         )}

//         {/* Sidebar */}
//         <div className={`
//           ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
//           md:translate-x-0 transition-transform duration-300 ease-in-out
//           fixed md:static top-0 left-0 z-30 md:z-auto
//           w-64 md:w-48 bg-white shadow-lg md:shadow-sm border-r border-gray-200 min-h-screen
//         `}>
//           {/* Mobile Close Button */}
//           <div className="md:hidden flex justify-between items-center p-4 border-b border-gray-200">
//             <button
//               onClick={() => setIsModuleDropdownOpen(!isModuleDropdownOpen)}
//               className="flex items-center gap-2 hover:bg-orange-50 p-2 rounded-lg transition-colors"
//             >
//               <svg 
//                 className={`w-5 h-5 text-orange-500 transition-transform ${
//                   isModuleDropdownOpen ? 'rotate-180' : ''
//                 }`} 
//                 fill="currentColor" 
//                 viewBox="0 0 24 24"
//               >
//                 <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
//               </svg>
//               <h2 className="text-lg font-bold text-orange-500">MODULE {selectedModule}</h2>
//             </button>
//             <button
//               onClick={() => setIsSidebarOpen(false)}
//               className="text-gray-500 hover:text-gray-700"
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>
//           </div>

//           {/* Mobile Module List */}
//           {isModuleDropdownOpen && (
//             <div className="md:hidden px-4 pb-4">
//               <div className="bg-orange-50 rounded-lg overflow-hidden">
//                 {availableModules.map((module, index) => (
//                   <button
//                     key={module.id}
//                     onClick={() => handleModuleSelect(index + 1)}
//                     className={`w-full text-left px-4 py-3 text-sm border-b border-orange-100 last:border-b-0 transition-colors ${
//                       selectedModule === index + 1
//                         ? 'bg-orange-200 text-gray-900 font-semibold'
//                         : 'text-gray-500 hover:bg-orange-100 hover:text-gray-700'
//                     }`}
//                   >
//                     Module {index + 1}: {module.title}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Desktop Header with orange arrow */}
//           <div className="hidden md:block p-4 text-center">
//             <div className="flex items-center justify-center gap-2 mb-2">
//               <button
//                 onClick={() => setIsModuleDropdownOpen(!isModuleDropdownOpen)}
//                 className="flex items-center gap-2 hover:bg-orange-50 p-2 rounded-lg transition-colors"
//               >
//                 <svg 
//                   className={`w-6 h-6 text-orange-500 transition-transform ${
//                     isModuleDropdownOpen ? 'rotate-180' : ''
//                   }`} 
//                   fill="currentColor" 
//                   viewBox="0 0 24 24"
//                 >
//                   <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
//                 </svg>
//                 <h2 className="text-lg font-bold text-orange-500">MODULE {selectedModule}</h2>
//               </button>
//             </div>
//           </div>

//           {/* Module List - Updated Design with Toggle */}
//           {isModuleDropdownOpen && (
//             <div className="px-4 pb-4">
//               <div className="bg-orange-50 rounded-lg overflow-hidden">
//                 {availableModules.map((module, index) => (
//                   <button
//                     key={module.id}
//                     onClick={() => handleModuleSelect(index + 1)}
//                     className={`w-full text-left px-4 py-3 text-sm border-b border-orange-100 last:border-b-0 transition-colors ${
//                       selectedModule === index + 1
//                         ? 'bg-orange-200 text-gray-900 font-semibold'
//                         : 'text-gray-500 hover:bg-orange-100 hover:text-gray-700'
//                     }`}
//                   >
//                     Module {index + 1}: {module.title.length > 30 ? module.title.substring(0, 30) + '...' : module.title}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}

//           <nav className="py-2 mx-4">
//             <ul className="space-y-1">
//               {sidebarItems.map((item) => (
//                 <li key={item.id}>
//                   <button
//                     onClick={() => handleSidebarItemClick(item.id)}
//                     className={`w-full flex items-center justify-center px-4 py-3 md:py-2 text-sm rounded-lg transition-colors duration-200
//                       ${selectedField === item.id
//                         ? 'bg-[#E8EBF9] text-[#0072CE] font-semibold'
//                         : 'text-gray-700 hover:bg-gray-50'
//                       }`}
//                   >
//                     <span className="font-medium text-center">{item.label}</span>
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </nav>
//         </div>

//         {/* Main Content Area */}
//         <div className="flex-1 pt-4 sm:pt-8">
//           {renderContent()}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ModuleLayout;


// 'use client';

// import { useState, useEffect, JSX } from 'react';
// import { useRouter } from 'next/navigation';
// import axios from 'axios';

// // Types for module data
// interface ModuleData {
//   id: string;
//   title: string;
//   description: string;
//   duration: string;
//   videoCount: number;
//   quizCount: number;
//   category: string;
//   instructor: string;
//   content: {
//     overview: string;
//     videoUrl?: string;
//     videoDuration?: string;
//   };
// }

// interface ModuleLayoutProps {
//   params: {
//     id: string;
//   };
// }

// const ModuleLayout: React.FC<ModuleLayoutProps> = ({ params }) => {
//   const router = useRouter();
//   const moduleId = params.id;
  
//   // State management
//   const [selectedField, setSelectedField] = useState<string>('overview');
//   const [moduleData, setModuleData] = useState<ModuleData | null>(null);
//   const [isLoading, setIsLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);
//   const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
//   const [isVideoWatched, setIsVideoWatched] = useState<boolean>(false);
//   const [selectedModule, setSelectedModule] = useState<number>(1);
//   const [isModuleDropdownOpen, setIsModuleDropdownOpen] = useState<boolean>(false);
//   const [availableModules, setAvailableModules] = useState<ModuleData[]>([]);

//   const sidebarItems = [
//     { id: 'overview', label: 'Overview', icon: '📋' },
//     { id: 'pre-assess', label: 'Pre Assessment', icon: '📝' },
//     { id: 'video', label: 'Video', icon: '🎥' },
//     { id: 'post-assess', label: 'Post Assessment', icon: '✅' }
//   ];

//   // Axios configuration
//   const apiClient = axios.create({
//     baseURL: 'http://localhost:5000/api',
//     timeout: 10000,
//     headers: {
//       'Content-Type': 'application/json',
//     },
//   });

//   // Add request interceptor for logging
//   apiClient.interceptors.request.use(
//     (config) => {
//       console.log('Making API request:', config.method?.toUpperCase(), config.url);
//       return config;
//     },
//     (requestError) => {
//       console.error('Request error:', requestError);
//       return Promise.reject(requestError);
//     }
//   );

//   // Add response interceptor for error handling
//   apiClient.interceptors.response.use(
//     (response) => {
//       console.log('API response:', response.status, response.config.url);
//       return response;
//     },
//     (responseError) => {
//       console.error('Response error:', {
//         status: responseError.response?.status,
//         statusText: responseError.response?.statusText,
//         data: responseError.response?.data,
//         url: responseError.config?.url
//       });
//       return Promise.reject(responseError);
//     }
//   );

//   // Fetch module data from backend using axios
//   const fetchModuleData = async (id: string): Promise<void> => {
//     try {
//       setIsLoading(true);
//       setError(null);

//       console.log('Fetching module data for ID:', id);

//       const response = await apiClient.get(`/modules/${id}`);
//       const data: ModuleData = response.data;
      
//       console.log('Fetched module data:', data);
//       setModuleData(data);
      
//     } catch (err) {
//       console.error('Error fetching module data:', err);
//       if (axios.isAxiosError(err)) {
//         if (err.response?.status === 404) {
//           setError('Module not found');
//         } else if (err.response?.status == 500) {
//           setError('Server error. Please try again later.');
//         } else {
//           setError(`Failed to load module data: ${err.response?.status} ${err.response?.statusText}`);
//         }
//       } else {
//         setError('Network error. Please check your connection.');
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Fetch available modules list using axios
//   const fetchAvailableModules = async (): Promise<void> => {
//     try {
//       console.log('Fetching available modules...');
      
//       const response = await apiClient.get('/modules');
//       const modules: ModuleData[] = response.data;
      
//       console.log('Available modules:', modules);
//       setAvailableModules(modules);
      
//       // Set the selected module number based on the current moduleId
//       if (moduleId && modules.length > 0) {
//         const moduleIndex = modules.findIndex(m => m.id === moduleId);
//         if (moduleIndex !== -1) {
//           setSelectedModule(moduleIndex + 1);
//         }
//       }
//     } catch (err) {
//       console.error('Error fetching available modules:', err);
//       // Don't set error state for available modules as it's not critical
//     }
//   };

//   // Fetch module data when moduleId changes
//   useEffect(() => {
//     if (!moduleId) {
//       setIsLoading(false);
//       setError('Module ID is required');
//       return;
//     }

//     fetchModuleData(moduleId);
//   }, [moduleId]);

//   // Fetch available modules list on component mount
//   useEffect(() => {
//     fetchAvailableModules();
//   }, [moduleId]);

//   // Handle module selection from dropdown
//   const handleModuleSelect = async (moduleNumber: number): Promise<void> => {
//     setIsModuleDropdownOpen(false);
//     setSelectedModule(moduleNumber);
//     setIsVideoWatched(false);
//     setSelectedField('overview');
    
//     if (availableModules[moduleNumber - 1]) {
//       const newModule = availableModules[moduleNumber - 1];
      
//       try {
//         setIsLoading(true);
//         setError(null);

//         console.log('Switching to module:', newModule.id);

//         const response = await apiClient.get(`/modules/${newModule.id}`);
//         const data: ModuleData = response.data;
        
//         setModuleData(data);
        
//         // Update URL without page refresh
//         router.replace(`/modules/${newModule.id}`);
//       } catch (err) {
//         console.error('Error fetching module data:', err);
//         if (axios.isAxiosError(err)) {
//           setError(`Failed to load module data: ${err.response?.status} ${err.response?.statusText}`);
//         } else {
//           setError('Failed to load module data');
//         }
//       } finally {
//         setIsLoading(false);
//       }
//     }
//   };

//   // Close sidebar when selecting an item on mobile
//   const handleSidebarItemClick = (itemId: string): void => {
//     setSelectedField(itemId);
//     setIsSidebarOpen(false);
//     setIsModuleDropdownOpen(false);
//   };

//   // Toggle video watched status
//   const toggleVideoWatched = (): void => {
//     setIsVideoWatched(!isVideoWatched);
//   };

//   // Error handling for missing moduleId
//   if (!moduleId) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <h1 className="text-2xl font-bold text-red-600 mb-4">Error: Module ID Missing</h1>
//           <p className="text-gray-600 mb-4">The module ID could not be found in the URL.</p>
//           <button 
//             onClick={() => router.push('/modules')}
//             className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
//           >
//             Back to Modules
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // Loading state
//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-white">
//         {/* Loading Header */}
//         <div className="bg-gradient-to-r from-blue-500 to-white">
//           <div className="px-4 sm:px-8 py-4">
//             <div className="animate-pulse">
//               <div className="h-6 bg-white/20 rounded w-32 mb-2"></div>
//               <div className="h-6 sm:h-8 bg-white/30 rounded w-full sm:w-96 mb-3"></div>
//               <div className="flex flex-wrap gap-2 sm:gap-4">
//                 <div className="h-4 bg-white/20 rounded w-20"></div>
//                 <div className="h-4 bg-white/20 rounded w-24"></div>
//                 <div className="h-4 bg-white/20 rounded w-20"></div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Loading Content */}
//         <div className="flex">
//           <div className="hidden md:block w-48 bg-white shadow-sm border-r min-h-screen">
//             <div className="p-4 space-y-2">
//               {Array.from({ length: 4 }).map((_, i) => (
//                 <div key={i} className="h-10 bg-gray-200 rounded animate-pulse"></div>
//               ))}
//             </div>
//           </div>
//           <div className="flex-1 p-4 sm:p-8">
//             <div className="max-w-4xl mx-auto space-y-4">
//               <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
//               <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
//               <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2"></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Error state
//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center max-w-md mx-auto p-6">
//           <div className="text-red-500 mb-4">
//             <svg className="h-16 w-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//             </svg>
//           </div>
//           <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Module</h1>
//           <p className="text-gray-600 mb-6">{error}</p>
//           <div className="space-x-4">
//             <button 
//               onClick={() => moduleId && fetchModuleData(moduleId)}
//               className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
//             >
//               Try Again
//             </button>
//             <button 
//               onClick={() => router.push('/modules')}
//               className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
//             >
//               Back to Modules
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // No data found
//   if (!moduleData) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center max-w-md mx-auto p-6">
//           <div className="text-gray-400 mb-4">
//             <svg className="h-16 w-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//             </svg>
//           </div>
//           <h1 className="text-2xl font-bold text-gray-600 mb-4">Module Not Found</h1>
//           <p className="text-gray-600 mb-6">The requested module could not be found.</p>
//           <button 
//             onClick={() => router.push('/modules')}
//             className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
//           >
//             Back to Modules
//           </button>
//         </div>
//       </div>
//     );
//   }
  
//   const renderContent = (): JSX.Element => {
//     switch (selectedField) {
//       case 'overview':
//         return (
//           <div className="p-4 sm:p-8 max-w-5xl mx-auto">
//             <div className="bg-orange-100 rounded-lg p-6 sm:p-12 mb-6">
//               <p className="text-black text-sm sm:text-md leading-relaxed mb-4">
//                 {moduleData.content.overview || moduleData.description}
//               </p>
//               <div className="mt-6 space-y-2">
//                 <p className="text-sm text-gray-600">
//                   <strong>Instructor:</strong> {moduleData.instructor}
//                 </p>
//                 <p className="text-sm text-gray-600">
//                   <strong>Category:</strong> {moduleData.category}
//                 </p>
//                 <p className="text-sm text-gray-600">
//                   <strong>Duration:</strong> {moduleData.duration}
//                 </p>
//               </div>
//             </div>

//             <div className="flex justify-center">
//               <button
//                 onClick={() => setSelectedField('pre-assess')}
//                 className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 Next Page
//               </button>
//             </div>
//           </div>
//         );

//       case 'pre-assess':
//         return (
//           <div className="p-4 sm:p-8 max-w-5xl mx-auto">
//             <div className="bg-orange-100 rounded-t-lg overflow-hidden">
//               {/* Desktop/Tablet Grid Header */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">PRE ASSESSMENT</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">STATUS</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">GRADE</div>
//               </div>

//               {/* Mobile Header */}
//               <div className="sm:hidden px-4 py-3 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">PRE ASSESSMENT</div>
//               </div>

//               {/* Desktop/Tablet Grid Content */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 items-center border border-blue-300 bg-white">
//                 <div className="flex items-start gap-3">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Pre-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//               </div>

//               {/* Mobile Content */}
//               <div className="sm:hidden border border-blue-300 bg-white p-4">
//                 <div className="flex items-start gap-3 mb-4">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Pre-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <div>
//                     <div className="text-gray-600 mb-1">Status:</div>
//                     <span className="text-gray-400">--</span>
//                   </div>
//                   <div>
//                     <div className="text-gray-600 mb-1">Grade:</div>
//                     <span className="text-gray-400">--</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col sm:flex-row justify-center mt-8 gap-3 sm:gap-4">
//               <button
//                 onClick={() => {
//                   console.log("Navigating to:", `/modules/${moduleId}/pre-assignment`);
//                   router.push(`/modules/${moduleId}/pre-assignment`);
//                 }}
//                 className="bg-blue-500 hover:bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 START QUIZ
//               </button>
//               <button
//                 onClick={() => setSelectedField('video')}
//                 className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 NEXT PAGE
//               </button>
//             </div>
//           </div>
//         );

//       case 'video':
//         return (
//           <div className='mb-4 max-w-5xl mx-auto'>
//             <div className="p-4 sm:p-6 rounded-lg max-w-4xl mx-auto my-4">
//               <div className='bg-orange-100 p-3 sm:p-2 rounded-lg mb-4'>
//                 <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
//                   <h3 className="text-sm sm:text-md font-semibold">Lessons With Video Content</h3>
//                   <div className="flex items-center gap-3">
//                     <span className="text-sm sm:text-md text-black">
//                       {moduleData.content.videoDuration || moduleData.duration}
//                     </span>
//                     <div className="flex items-center gap-2">
//                       <span className={`w-3 h-3 rounded-full ${isVideoWatched ? 'bg-green-500' : 'bg-gray-300'}`}></span>
//                       <span className="text-xs text-gray-600">
//                         {isVideoWatched ? 'Watched' : 'Not Watched'}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="rounded-xl overflow-hidden mb-6">
//                 <video
//                   controls
//                   className="w-full sm:w-4/5 h-auto sm:h-2/3 rounded-xl mx-auto"
//                   poster="https://dummyimage.com/800x450/ccc/000&text=Video+Thumbnail"
//                 >
//                   <source 
//                     src={moduleData.content.videoUrl || "https://www.w3schools.com/html/mov_bbb.mp4"} 
//                     type="video/mp4" 
//                   />
//                   Your browser does not support the video tag.
//                 </video>
//               </div>

//               <div className="bg-orange-100 p-4 sm:p-6 rounded-lg text-sm text-gray-800 mb-4">
//                 Welcome to your Guided Project for {moduleData.title}. In this video content, 
//                 you&apos;ll learn step-by-step through practical examples. Have a question or want to 
//                 discuss your course content with peers, checkout our community discussion forums.
//               </div>

//               {/* Mark as Watched/Unwatched Button */}
//               <div className="flex justify-center">
//                 <button
//                   onClick={toggleVideoWatched}
//                   className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2
//                     ${isVideoWatched 
//                       ? 'bg-green-500 hover:bg-green-600 text-white' 
//                       : 'bg-gray-500 hover:bg-gray-600 text-white'
//                     }`}
//                 >
//                   {isVideoWatched ? (
//                     <>
//                       <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                       </svg>
//                       Mark as Unwatched
//                     </>
//                   ) : (
//                     <>
//                       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
//                       </svg>
//                       Mark as Watched
//                     </>
//                   )}
//                 </button>
//               </div>
//             </div>
//             <div className="flex justify-center px-4">
//               <button
//                 onClick={() => setSelectedField('post-assess')}
//                 className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors mt-1"
//               >
//                 NEXT PAGE
//               </button>
//             </div>
//           </div>
//         );

//       case 'post-assess':
//         return (
//           <div className="p-4 sm:p-8 mb-2 max-w-5xl mx-auto">
//             <div className="bg-orange-100 rounded-t-lg border-gray-200 mb-2 overflow-hidden">
//               {/* Desktop/Tablet Grid Header */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">POST ASSESSMENT</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">STATUS</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">GRADE</div>
//               </div>

//               {/* Mobile Header */}
//               <div className="sm:hidden px-4 py-3 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">POST ASSESSMENT</div>
//               </div>

//               {/* Desktop/Tablet Grid Content */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 items-center border border-blue-300 bg-white">
//                 <div className="flex items-start gap-3">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Post-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//               </div>

//               {/* Mobile Content */}
//               <div className="sm:hidden border border-blue-300 bg-white p-4">
//                 <div className="flex items-start gap-3 mb-4">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Post-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <div>
//                     <div className="text-gray-600 mb-1">Status:</div>
//                     <span className="text-gray-400">--</span>
//                   </div>
//                   <div>
//                     <div className="text-gray-600 mb-1">Grade:</div>
//                     <span className="text-gray-400">--</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-center mt-8 px-4">
//               <button
//                 onClick={() => {
//                   console.log("Navigating to:", `/modules/${moduleId}/post-assignment`);
//                   router.push(`/modules/${moduleId}/post-assignment`);
//                 }}
//                 className="bg-blue-500 text-white hover:bg-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 START QUIZ
//               </button>
//             </div>
//           </div>
//         );

//       default:
//         return (
//           <div className="p-6 text-center">
//             <p className="text-gray-600">Select a section from the sidebar</p>
//           </div>
//         );
//     }
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Header with gradient background */}
//       <div className="bg-gradient-to-r from-blue-500 to-white text-white">
//         <div className="px-4 sm:px-8 py-4">
//           <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm mb-2">
//             <span className="bg-orange-500 px-2 py-1 rounded text-xs font-medium w-fit">
//               {moduleData.category.toUpperCase()}
//             </span>
//             <span className="text-blue-100">by {moduleData.instructor}</span>
//           </div>
//           <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 break-words">
//             {moduleData.title.toUpperCase()}
//           </h1>
//         </div>

//         {/* Mobile Menu Button */}
//         <div className="md:hidden px-4 pb-4">
//           <button
//             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//             className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
//           >
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//             Menu
//           </button>
//         </div>
//       </div>

//       <div className="flex relative">
//         {/* Mobile Sidebar Overlay */}
//         {isSidebarOpen && (
//           <div 
//             className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-20"
//             onClick={() => setIsSidebarOpen(false)}
//           />
//         )}

//         {/* Sidebar */}
//         <div className={`
//           ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
//           md:translate-x-0 transition-transform duration-300 ease-in-out
//           fixed md:static top-0 left-0 z-30 md:z-auto
//           w-64 md:w-48 bg-white shadow-lg md:shadow-sm border-r border-gray-200 min-h-screen
//         `}>
//           {/* Mobile Close Button */}
//           <div className="md:hidden flex justify-between items-center p-4 border-b border-gray-200">
//             <button
//               onClick={() => setIsModuleDropdownOpen(!isModuleDropdownOpen)}
//               className="flex items-center gap-2 hover:bg-orange-50 p-2 rounded-lg transition-colors"
//             >
//               <svg 
//                 className={`w-5 h-5 text-orange-500 transition-transform ${
//                   isModuleDropdownOpen ? 'rotate-180' : ''
//                 }`} 
//                 fill="currentColor" 
//                 viewBox="0 0 24 24"
//               >
//                 <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
//               </svg>
//               <h2 className="text-lg font-bold text-orange-500">MODULE {selectedModule}</h2>
//             </button>
//             <button
//               onClick={() => setIsSidebarOpen(false)}
//               className="text-gray-500 hover:text-gray-700"
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>
//           </div>

//           {/* Mobile Module List */}
//           {isModuleDropdownOpen && (
//             <div className="md:hidden px-4 pb-4">
//               <div className="bg-orange-50 rounded-lg overflow-hidden">
//                 {availableModules.map((module, index) => (
//                   <button
//                     key={module.id}
//                     onClick={() => handleModuleSelect(index + 1)}
//                     className={`w-full text-left px-4 py-3 text-sm border-b border-orange-100 last:border-b-0 transition-colors ${
//                       selectedModule === index + 1
//                         ? 'bg-orange-200 text-gray-900 font-semibold'
//                         : 'text-gray-500 hover:bg-orange-100 hover:text-gray-700'
//                     }`}
//                   >
//                     Module {index + 1}: {module.title}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Desktop Header with orange arrow */}
//           <div className="hidden md:block p-4 text-center">
//             <div className="flex items-center justify-center gap-2 mb-2">
//               <button
//                 onClick={() => setIsModuleDropdownOpen(!isModuleDropdownOpen)}
//                 className="flex items-center gap-2 hover:bg-orange-50 p-2 rounded-lg transition-colors"
//               >
//                 <svg 
//                   className={`w-6 h-6 text-orange-500 transition-transform ${
//                     isModuleDropdownOpen ? 'rotate-180' : ''
//                   }`} 
//                   fill="currentColor" 
//                   viewBox="0 0 24 24"
//                 >
//                   <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
//                 </svg>
//                 <h2 className="text-lg font-bold text-orange-500">MODULE {selectedModule}</h2>
//               </button>
//             </div>
//           </div>

//           {/* Module List - Updated Design with Toggle */}
//           {isModuleDropdownOpen && (
//             <div className="px-4 pb-4">
//               <div className="bg-orange-50 rounded-lg overflow-hidden">
//                 {availableModules.map((module, index) => (
//                   <button
//                     key={module.id}
//                     onClick={() => handleModuleSelect(index + 1)}
//                     className={`w-full text-left px-4 py-3 text-sm border-b border-orange-100 last:border-b-0 transition-colors ${
//                       selectedModule === index + 1
//                         ? 'bg-orange-200 text-gray-900 font-semibold'
//                         : 'text-gray-500 hover:bg-orange-100 hover:text-gray-700'
//                     }`}
//                   >
//                     Module {index + 1}: {module.title.length > 30 ? module.title.substring(0, 30) + '...' : module.title}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}

//           <nav className="py-2 mx-4">
//             <ul className="space-y-1">
//               {sidebarItems.map((item) => (
//                 <li key={item.id}>
//                   <button
//                     onClick={() => handleSidebarItemClick(item.id)}
//                     className={`w-full flex items-center justify-center px-4 py-3 md:py-2 text-sm rounded-lg transition-colors duration-200
//                       ${selectedField === item.id
//                         ? 'bg-[#E8EBF9] text-[#0072CE] font-semibold'
//                         : 'text-gray-700 hover:bg-gray-50'
//                       }`}
//                   >
//                     <span className="font-medium text-center">{item.label}</span>
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </nav>
//         </div>

//         {/* Main Content Area */}
//         <div className="flex-1 pt-4 sm:pt-8">
//           {renderContent()}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ModuleLayout;




// 'use client'

// import { useState, useEffect } from 'react'
// import { useRouter } from 'next/navigation';

// // Types for module data
// interface ModuleData {
//   id: string;
//   title: string;
//   description: string;
//   duration: string;
//   videoCount: number;
//   quizCount: number;
//   category: string;
//   instructor: string;
//   content: {
//     overview: string;
//     videoUrl?: string;
//     videoDuration?: string;
//   };
// }

// interface ModuleLayoutProps {
//   params: {
//     id: string;
//   };
// }

// export default function ModuleLayout({ params }: ModuleLayoutProps) {
//   const router = useRouter();
//   const moduleId = params.id;
  
//   // State management
//   const [selectedField, setSelectedField] = useState('overview');
//   const [moduleData, setModuleData] = useState<ModuleData | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [isVideoWatched, setIsVideoWatched] = useState(false);
//   const [selectedModule, setSelectedModule] = useState(1);
//   const [isModuleDropdownOpen, setIsModuleDropdownOpen] = useState(false);
//   const [availableModules, setAvailableModules] = useState<ModuleData[]>([]);

//   const sidebarItems = [
//     { id: 'overview', label: 'Overview', icon: '📋' },
//     { id: 'pre-assess', label: 'Pre Assessment', icon: '📝' },
//     { id: 'video', label: 'Video', icon: '🎥' },
//     { id: 'post-assess', label: 'Post Assessment', icon: '✅' }
//   ];

//   // Fetch available modules list
//   useEffect(() => {
//     const fetchAvailableModules = async () => {
//       try {
//         const response = await fetch('http://localhost:5000/api/modules', {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//         });

//         if (response.ok) {
//           const modules: ModuleData[] = await response.json();
//           setAvailableModules(modules);
//         }
//       } catch (err) {
//         console.error('Error fetching available modules:', err);
//       }
//     };

//     fetchAvailableModules();
//   }, []);

//   // Fetch module data from backend
//   useEffect(() => {
//     const fetchModuleData = async () => {
//       if (!moduleId) return;

//       try {
//         setIsLoading(true);
//         setError(null);

//         // Replace with your actual API endpoint
//         const response = await fetch(`http://localhost:5000/api/modules/${moduleId}`, {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//             // Add authorization headers if needed
//             // 'Authorization': `Bearer ${token}`,
//           },
//         });

//         if (!response.ok) {
//           throw new Error(`Failed to fetch module data: ${response.statusText}`);
//         }

//         const data: ModuleData = await response.json();
//         setModuleData(data);
        
//         // Set the selected module number based on the fetched data
//         const moduleIndex = availableModules.findIndex(m => m.id === data.id);
//         if (moduleIndex !== -1) {
//           setSelectedModule(moduleIndex + 1);
//         }
//       } catch (err) {
//         console.error('Error fetching module data:', err);
//         setError(err instanceof Error ? err.message : 'Failed to load module data');
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchModuleData();
//   }, [moduleId, availableModules]);

//   // Handle module selection from dropdown
//   const handleModuleSelect = async (moduleNumber: number) => {
//     setIsModuleDropdownOpen(false);
//     setSelectedModule(moduleNumber);
//     setIsVideoWatched(false);
//     setSelectedField('overview');
    
//     if (availableModules[moduleNumber - 1]) {
//       const newModule = availableModules[moduleNumber - 1];
      
//       try {
//         setIsLoading(true);
//         setError(null);

//         const response = await fetch(`http://localhost:5000/api/modules/${newModule.id}`, {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//         });

//         if (!response.ok) {
//           throw new Error(`Failed to fetch module data: ${response.statusText}`);
//         }

//         const data: ModuleData = await response.json();
//         setModuleData(data);
        
//         // Update URL without page refresh
//         router.replace(`/modules/${newModule.id}`);
//       } catch (err) {
//         console.error('Error fetching module data:', err);
//         setError(err instanceof Error ? err.message : 'Failed to load module data');
//       } finally {
//         setIsLoading(false);
//       }
//     }
//   };

//   // Close sidebar when selecting an item on mobile
//   const handleSidebarItemClick = (itemId: string) => {
//     setSelectedField(itemId);
//     setIsSidebarOpen(false);
//     setIsModuleDropdownOpen(false);
//   };

//   // Toggle video watched status
//   const toggleVideoWatched = () => {
//     setIsVideoWatched(!isVideoWatched);
//   };

//   // Error handling for missing moduleId
//   if (!moduleId) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <h1 className="text-2xl font-bold text-red-600 mb-4">Error: Module ID Missing</h1>
//           <p className="text-gray-600 mb-4">The module ID could not be found in the URL.</p>
//           <button 
//             onClick={() => router.push('/modules')}
//             className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
//           >
//             Back to Modules
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // Loading state
//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-white">
//         {/* Loading Header */}
//         <div className="bg-gradient-to-r from-blue-500 to-white">
//           <div className="px-4 sm:px-8 py-4">
//             <div className="animate-pulse">
//               <div className="h-6 bg-white/20 rounded w-32 mb-2"></div>
//               <div className="h-6 sm:h-8 bg-white/30 rounded w-full sm:w-96 mb-3"></div>
//               <div className="flex flex-wrap gap-2 sm:gap-4">
//                 <div className="h-4 bg-white/20 rounded w-20"></div>
//                 <div className="h-4 bg-white/20 rounded w-24"></div>
//                 <div className="h-4 bg-white/20 rounded w-20"></div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Loading Content */}
//         <div className="flex">
//           <div className="hidden md:block w-48 bg-white shadow-sm border-r min-h-screen">
//             <div className="p-4 space-y-2">
//               {Array.from({ length: 4 }).map((_, i) => (
//                 <div key={i} className="h-10 bg-gray-200 rounded animate-pulse"></div>
//               ))}
//             </div>
//           </div>
//           <div className="flex-1 p-4 sm:p-8">
//             <div className="max-w-4xl mx-auto space-y-4">
//               <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
//               <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
//               <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2"></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Error state
//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center max-w-md mx-auto p-6">
//           <div className="text-red-500 mb-4">
//             <svg className="h-16 w-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//             </svg>
//           </div>
//           <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Module</h1>
//           <p className="text-gray-600 mb-6">{error}</p>
//           <div className="space-x-4">
//             <button 
//               onClick={() => window.location.reload()}
//               className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
//             >
//               Try Again
//             </button>
//             <button 
//               onClick={() => router.push('/modules')}
//               className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
//             >
//               Back to Modules
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // No data found
//   if (!moduleData) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center max-w-md mx-auto p-6">
//           <div className="text-gray-400 mb-4">
//             <svg className="h-16 w-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//             </svg>
//           </div>
//           <h1 className="text-2xl font-bold text-gray-600 mb-4">Module Not Found</h1>
//           <p className="text-gray-600 mb-6">The requested module could not be found.</p>
//           <button 
//             onClick={() => router.push('/modules')}
//             className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
//           >
//             Back to Modules
//           </button>
//         </div>
//       </div>
//     );
//   }
  
//   const renderContent = () => {
//     switch (selectedField) {
//       case 'overview':
//         return (
//           <div className="p-4 sm:p-8 max-w-5xl mx-auto">
//             <div className="bg-orange-100 rounded-lg p-6 sm:p-12 mb-6">
//               <p className="text-black text-sm sm:text-md leading-relaxed mb-4">
//                 {moduleData.content.overview || moduleData.description}
//               </p>
//               <div className="mt-6 space-y-2">
//                 <p className="text-sm text-gray-600">
//                   <strong>Instructor:</strong> {moduleData.instructor}
//                 </p>
//                 <p className="text-sm text-gray-600">
//                   <strong>Category:</strong> {moduleData.category}
//                 </p>
//                 <p className="text-sm text-gray-600">
//                   <strong>Duration:</strong> {moduleData.duration}
//                 </p>
//               </div>
//             </div>

//             <div className="flex justify-center">
//               <button
//                 onClick={() => setSelectedField('pre-assess')}
//                 className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 Next Page
//               </button>
//             </div>
//           </div>
//         );

//       case 'pre-assess':
//         return (
//           <div className="p-4 sm:p-8 max-w-5xl mx-auto">
//             <div className="bg-orange-100 rounded-t-lg overflow-hidden">
//               {/* Desktop/Tablet Grid Header */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">PRE ASSESSMENT</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">STATUS</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">GRADE</div>
//               </div>

//               {/* Mobile Header */}
//               <div className="sm:hidden px-4 py-3 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">PRE ASSESSMENT</div>
//               </div>

//               {/* Desktop/Tablet Grid Content */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 items-center border border-blue-300 bg-white">
//                 <div className="flex items-start gap-3">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Pre-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//               </div>

//               {/* Mobile Content */}
//               <div className="sm:hidden border border-blue-300 bg-white p-4">
//                 <div className="flex items-start gap-3 mb-4">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Pre-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <div>
//                     <div className="text-gray-600 mb-1">Status:</div>
//                     <span className="text-gray-400">--</span>
//                   </div>
//                   <div>
//                     <div className="text-gray-600 mb-1">Grade:</div>
//                     <span className="text-gray-400">--</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col sm:flex-row justify-center mt-8 gap-3 sm:gap-4">
//               <button
//                 onClick={() => {
//                   console.log("Navigating to:", `/modules/${moduleId}/pre-assignment`);
//                   router.push(`/modules/${moduleId}/pre-assignment`);
//                 }}
//                 className="bg-blue-500 hover:bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 START QUIZ
//               </button>
//               <button
//                 onClick={() => setSelectedField('video')}
//                 className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 NEXT PAGE
//               </button>
//             </div>
//           </div>
//         );

//       case 'video':
//         return (
//           <div className='mb-4 max-w-5xl mx-auto'>
//             <div className="p-4 sm:p-6 rounded-lg max-w-4xl mx-auto my-4">
//               <div className='bg-orange-100 p-3 sm:p-2 rounded-lg mb-4'>
//                 <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
//                   <h3 className="text-sm sm:text-md font-semibold">Lessons With Video Content</h3>
//                   <div className="flex items-center gap-3">
//                     <span className="text-sm sm:text-md text-black">
//                       {moduleData.content.videoDuration || moduleData.duration}
//                     </span>
//                     <div className="flex items-center gap-2">
//                       <span className={`w-3 h-3 rounded-full ${isVideoWatched ? 'bg-green-500' : 'bg-gray-300'}`}></span>
//                       <span className="text-xs text-gray-600">
//                         {isVideoWatched ? 'Watched' : 'Not Watched'}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="rounded-xl overflow-hidden mb-6">
//                 <video
//                   controls
//                   className="w-full sm:w-4/5 h-auto sm:h-2/3 rounded-xl mx-auto"
//                   poster="https://dummyimage.com/800x450/ccc/000&text=Video+Thumbnail"
//                 >
//                   <source 
//                     src={moduleData.content.videoUrl || "https://www.w3schools.com/html/mov_bbb.mp4"} 
//                     type="video/mp4" 
//                   />
//                   Your browser does not support the video tag.
//                 </video>
//               </div>

//               <div className="bg-orange-100 p-4 sm:p-6 rounded-lg text-sm text-gray-800 mb-4">
//                 Welcome to your Guided Project for {moduleData.title}. In this video content, 
//                 you'll learn step-by-step through practical examples. Have a question or want to 
//                 discuss your course content with peers, checkout our community discussion forums.
//               </div>

//               {/* Mark as Watched/Unwatched Button */}
//               <div className="flex justify-center">
//                 <button
//                   onClick={toggleVideoWatched}
//                   className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2
//                     ${isVideoWatched 
//                       ? 'bg-green-500 hover:bg-green-600 text-white' 
//                       : 'bg-gray-500 hover:bg-gray-600 text-white'
//                     }`}
//                 >
//                   {isVideoWatched ? (
//                     <>
//                       <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                       </svg>
//                       Mark as Unwatched
//                     </>
//                   ) : (
//                     <>
//                       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
//                       </svg>
//                       Mark as Watched
//                     </>
//                   )}
//                 </button>
//               </div>
//             </div>
//             <div className="flex justify-center px-4">
//               <button
//                 onClick={() => setSelectedField('post-assess')}
//                 className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors mt-1"
//               >
//                 NEXT PAGE
//               </button>
//             </div>
//           </div>
//         );

//       case 'post-assess':
//         return (
//           <div className="p-4 sm:p-8 mb-2 max-w-5xl mx-auto">
//             <div className="bg-orange-100 rounded-t-lg border-gray-200 mb-2 overflow-hidden">
//               {/* Desktop/Tablet Grid Header */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">POST ASSESSMENT</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">STATUS</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">GRADE</div>
//               </div>

//               {/* Mobile Header */}
//               <div className="sm:hidden px-4 py-3 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">POST ASSESSMENT</div>
//               </div>

//               {/* Desktop/Tablet Grid Content */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 items-center border border-blue-300 bg-white">
//                 <div className="flex items-start gap-3">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Post-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//               </div>

//               {/* Mobile Content */}
//               <div className="sm:hidden border border-blue-300 bg-white p-4">
//                 <div className="flex items-start gap-3 mb-4">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Post-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <div>
//                     <div className="text-gray-600 mb-1">Status:</div>
//                     <span className="text-gray-400">--</span>
//                   </div>
//                   <div>
//                     <div className="text-gray-600 mb-1">Grade:</div>
//                     <span className="text-gray-400">--</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-center mt-8 px-4">
//               <button
//                 onClick={() => {
//                   console.log("Navigating to:", `/modules/${moduleId}/post-assignment`);
//                   router.push(`/modules/${moduleId}/post-assignment`);
//                 }}
//                 className="bg-blue-500 text-white hover:bg-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 START QUIZ
//               </button>
//             </div>
//           </div>
//         );

//       default:
//         return (
//           <div className="p-6 text-center">
//             <p className="text-gray-600">Select a section from the sidebar</p>
//           </div>
//         );
//     }
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Header with gradient background */}
//       <div className="bg-gradient-to-r from-blue-500 to-white text-white">
//         <div className="px-4 sm:px-8 py-4">
//           <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm mb-2">
//             <span className="bg-orange-500 px-2 py-1 rounded text-xs font-medium w-fit">
//               {moduleData.category.toUpperCase()}
//             </span>
//             <span className="text-blue-100">by {moduleData.instructor}</span>
//           </div>
//           <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 break-words">
//             {moduleData.title.toUpperCase()}
//           </h1>
//         </div>

//         {/* Mobile Menu Button */}
//         <div className="md:hidden px-4 pb-4">
//           <button
//             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//             className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
//           >
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//             Menu
//           </button>
//         </div>
//       </div>

//       <div className="flex relative">
//         {/* Mobile Sidebar Overlay */}
//         {isSidebarOpen && (
//           <div 
//             className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-20"
//             onClick={() => setIsSidebarOpen(false)}
//           />
//         )}

//         {/* Sidebar */}
//         <div className={`
//           ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
//           md:translate-x-0 transition-transform duration-300 ease-in-out
//           fixed md:static top-0 left-0 z-30 md:z-auto
//           w-64 md:w-48 bg-white shadow-lg md:shadow-sm border-r border-gray-200 min-h-screen
//         `}>
//           {/* Mobile Close Button */}
//           <div className="md:hidden flex justify-between items-center p-4 border-b border-gray-200">
//             <button
//               onClick={() => setIsModuleDropdownOpen(!isModuleDropdownOpen)}
//               className="flex items-center gap-2 hover:bg-orange-50 p-2 rounded-lg transition-colors"
//             >
//               <svg 
//                 className={`w-5 h-5 text-orange-500 transition-transform ${
//                   isModuleDropdownOpen ? 'rotate-180' : ''
//                 }`} 
//                 fill="currentColor" 
//                 viewBox="0 0 24 24"
//               >
//                 <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
//               </svg>
//               <h2 className="text-lg font-bold text-orange-500">MODULE {selectedModule}</h2>
//             </button>
//             <button
//               onClick={() => setIsSidebarOpen(false)}
//               className="text-gray-500 hover:text-gray-700"
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>
//           </div>

//           {/* Mobile Module List */}
//           {isModuleDropdownOpen && (
//             <div className="md:hidden px-4 pb-4">
//               <div className="bg-orange-50 rounded-lg overflow-hidden">
//                 {availableModules.map((module, index) => (
//                   <button
//                     key={module.id}
//                     onClick={() => handleModuleSelect(index + 1)}
//                     className={`w-full text-left px-4 py-3 text-sm border-b border-orange-100 last:border-b-0 transition-colors ${
//                       selectedModule === index + 1
//                         ? 'bg-orange-200 text-gray-900 font-semibold'
//                         : 'text-gray-500 hover:bg-orange-100 hover:text-gray-700'
//                     }`}
//                   >
//                     Module {index + 1}: {module.title}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Desktop Header with orange arrow */}
//           <div className="hidden md:block p-4 text-center">
//             <div className="flex items-center justify-center gap-2 mb-2">
//               <button
//                 onClick={() => setIsModuleDropdownOpen(!isModuleDropdownOpen)}
//                 className="flex items-center gap-2 hover:bg-orange-50 p-2 rounded-lg transition-colors"
//               >
//                 <svg 
//                   className={`w-6 h-6 text-orange-500 transition-transform ${
//                     isModuleDropdownOpen ? 'rotate-180' : ''
//                   }`} 
//                   fill="currentColor" 
//                   viewBox="0 0 24 24"
//                 >
//                   <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
//                 </svg>
//                 <h2 className="text-lg font-bold text-orange-500">MODULE {selectedModule}</h2>
//               </button>
//             </div>
//           </div>

//           {/* Module List - Updated Design with Toggle */}
//           {isModuleDropdownOpen && (
//             <div className="px-4 pb-4">
//               <div className="bg-orange-50 rounded-lg overflow-hidden">
//                 {availableModules.map((module, index) => (
//                   <button
//                     key={module.id}
//                     onClick={() => handleModuleSelect(index + 1)}
//                     className={`w-full text-left px-4 py-3 text-sm border-b border-orange-100 last:border-b-0 transition-colors ${
//                       selectedModule === index + 1
//                         ? 'bg-orange-200 text-gray-900 font-semibold'
//                         : 'text-gray-500 hover:bg-orange-100 hover:text-gray-700'
//                     }`}
//                   >
//                     Module {index + 1}: {module.title.length > 30 ? module.title.substring(0, 30) + '...' : module.title}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}

//           <nav className="py-2 mx-4">
//             <ul className="space-y-1">
//               {sidebarItems.map((item) => (
//                 <li key={item.id}>
//                   <button
//                     onClick={() => handleSidebarItemClick(item.id)}
//                     className={`w-full flex items-center justify-center px-4 py-3 md:py-2 text-sm rounded-lg transition-colors duration-200
//                       ${selectedField === item.id
//                         ? 'bg-[#E8EBF9] text-[#0072CE] font-semibold'
//                         : 'text-gray-700 hover:bg-gray-50'
//                       }`}
//                   >
//                     <span className="font-medium text-center">{item.label}</span>
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </nav>
//         </div>

//         {/* Main Content Area */}
//         <div className="flex-1 pt-4 sm:pt-8">
//           {renderContent()}
//         </div>
//       </div>
//     </div>
//   );
// }



// 'use client'

// import { useState, useEffect } from 'react'
// import { useRouter } from 'next/navigation';

// // Types for module data
// interface ModuleData {
//   id: string;
//   title: string;
//   description: string;
//   duration: string;
//   videoCount: number;
//   quizCount: number;
//   category: string;
//   instructor: string;
//   content: {
//     overview: string;
//     videoUrl?: string;
//     videoDuration?: string;
//   };
// }

// interface ModuleLayoutProps {
//   params: {
//     id: string;
//   };
// }

// export default function ModuleLayout({ params }: ModuleLayoutProps) {
//   const router = useRouter();
//   const moduleId = params.id;
  
//   // State management
//   const [selectedField, setSelectedField] = useState('overview');
//   const [moduleData, setModuleData] = useState<ModuleData | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const sidebarItems = [
//     { id: 'overview', label: 'Overview', icon: '📋' },
//     { id: 'pre-assess', label: 'Pre Assessment', icon: '📝' },
//     { id: 'video', label: 'Video', icon: '🎥' },
//     { id: 'post-assess', label: 'Post Assessment', icon: '✅' }
//   ];

//   // Fetch module data from backend
//   useEffect(() => {
//     const fetchModuleData = async () => {
//       if (!moduleId) return;

//       try {
//         setIsLoading(true);
//         setError(null);

//         // Replace with your actual API endpoint
//         const response = await fetch(`/api/modules/${moduleId}`, {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//             // Add authorization headers if needed
//             // 'Authorization': `Bearer ${token}`,
//           },
//         });

//         if (!response.ok) {
//           throw new Error(`Failed to fetch module data: ${response.statusText}`);
//         }

//         const data: ModuleData = await response.json();
//         setModuleData(data);
//       } catch (err) {
//         console.error('Error fetching module data:', err);
//         setError(err instanceof Error ? err.message : 'Failed to load module data');
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchModuleData();
//   }, [moduleId]);

//   // Error handling for missing moduleId
//   if (!moduleId) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <h1 className="text-2xl font-bold text-red-600 mb-4">Error: Module ID Missing</h1>
//           <p className="text-gray-600 mb-4">The module ID could not be found in the URL.</p>
//           <button 
//             onClick={() => router.push('/modules')}
//             className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
//           >
//             Back to Modules
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // Loading state
//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-white">
//         {/* Loading Header */}
//         <div className="bg-gradient-to-r from-blue-500 to-white">
//           <div className="px-8 py-4">
//             <div className="animate-pulse">
//               <div className="h-6 bg-white/20 rounded w-32 mb-2"></div>
//               <div className="h-8 bg-white/30 rounded w-96 mb-3"></div>
//               <div className="flex space-x-4">
//                 <div className="h-4 bg-white/20 rounded w-20"></div>
//                 <div className="h-4 bg-white/20 rounded w-24"></div>
//                 <div className="h-4 bg-white/20 rounded w-20"></div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Loading Content */}
//         <div className="flex">
//           <div className="w-48 bg-white shadow-sm border-r min-h-screen">
//             <div className="p-4 space-y-2">
//               {Array.from({ length: 4 }).map((_, i) => (
//                 <div key={i} className="h-10 bg-gray-200 rounded animate-pulse"></div>
//               ))}
//             </div>
//           </div>
//           <div className="flex-1 p-8">
//             <div className="max-w-4xl mx-auto space-y-4">
//               <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
//               <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
//               <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2"></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Error state
//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center max-w-md mx-auto p-6">
//           <div className="text-red-500 mb-4">
//             <svg className="h-16 w-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//             </svg>
//           </div>
//           <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Module</h1>
//           <p className="text-gray-600 mb-6">{error}</p>
//           <div className="space-x-4">
//             <button 
//               onClick={() => window.location.reload()}
//               className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
//             >
//               Try Again
//             </button>
//             <button 
//               onClick={() => router.push('/modules')}
//               className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
//             >
//               Back to Modules
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // No data found
//   if (!moduleData) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center max-w-md mx-auto p-6">
//           <div className="text-gray-400 mb-4">
//             <svg className="h-16 w-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//             </svg>
//           </div>
//           <h1 className="text-2xl font-bold text-gray-600 mb-4">Module Not Found</h1>
//           <p className="text-gray-600 mb-6">The requested module could not be found.</p>
//           <button 
//             onClick={() => router.push('/modules')}
//             className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
//           >
//             Back to Modules
//           </button>
//         </div>
//       </div>
//     );
//   }
  
//   const renderContent = () => {
//     switch (selectedField) {
//       case 'overview':
//         return (
//           <div className="p-8 max-w-4xl mx-auto">
//             <div className="bg-orange-100 rounded-lg p-12 mb-6">
//               <p className="text-black text-md leading-relaxed mb-4">
//                 {moduleData.content.overview || moduleData.description}
//               </p>
//               <div className="mt-6 space-y-2">
//                 <p className="text-sm text-gray-600">
//                   <strong>Instructor:</strong> {moduleData.instructor}
//                 </p>
//                 <p className="text-sm text-gray-600">
//                   <strong>Category:</strong> {moduleData.category}
//                 </p>
//                 <p className="text-sm text-gray-600">
//                   <strong>Duration:</strong> {moduleData.duration}
//                 </p>
//               </div>
//             </div>

//             <div className="flex justify-center">
//               <button
//                 onClick={() => setSelectedField('pre-assess')}
//                 className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 Next Page
//               </button>
//             </div>
//           </div>
//         );

//       case 'pre-assess':
//         return (
//           <div className="p-8">
//             <div className="bg-orange-100 rounded-t-lg">
//               <div className="grid grid-cols-3 gap-4 px-6 py-4 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">PRE ASSESSMENT</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">STATUS</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">GRADE</div>
//               </div>

//               <div className="grid grid-cols-3 gap-4 px-6 py-4 items-center border border-blue-300 bg-white">
//                 <div className="flex items-start gap-3">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Pre-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-center mt-8 space-x-4">
//               <button
//                 onClick={() => {
//                   console.log("Navigating to:", `/modules/${moduleId}/pre-assignment`);
//                   router.push(`/modules/${moduleId}/pre-assignment`);
//                 }}
//                 className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 START QUIZ
//               </button>
//               <button
//                 onClick={() => setSelectedField('video')}
//                 className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 NEXT PAGE
//               </button>
//             </div>
//           </div>
//         );

//       case 'video':
//         return (
//           <div className='mb-4'>
//             <div className="p-6 rounded-lg max-w-4xl mx-auto my-4">
//               <div className='bg-orange-100 p-2 rounded-lg mb-4'>
//                 <div className="flex justify-between items-center">
//                   <h3 className="text-md font-semibold">Lessons With Video Content</h3>
//                   <span className="text-md text-black">
//                     {moduleData.content.videoDuration || moduleData.duration}
//                   </span>
//                 </div>
//               </div>

//               <div className="rounded-xl overflow-hidden mb-6">
//                 <video
//                   controls
//                   className="w-4/5 h-2/3 rounded-xl mx-auto"
//                   poster="https://dummyimage.com/800x450/ccc/000&text=Video+Thumbnail"
//                 >
//                   <source 
//                     src={moduleData.content.videoUrl || "https://www.w3schools.com/html/mov_bbb.mp4"} 
//                     type="video/mp4" 
//                   />
//                   Your browser does not support the video tag.
//                 </video>
//               </div>

//               <div className="bg-orange-100 p-6 rounded-lg text-sm text-gray-800">
//                 Welcome to your Guided Project for {moduleData.title}. In this video content, 
//                 you'll learn step-by-step through practical examples. Have a question or want to 
//                 discuss your course content with peers, checkout our community discussion forums.
//               </div>
//             </div>
//             <div className="flex justify-center">
//               <button
//                 onClick={() => setSelectedField('post-assess')}
//                 className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-6 py-2 rounded-lg text-sm font-medium transition-colors mt-4"
//               >
//                 NEXT PAGE
//               </button>
//             </div>
//           </div>
//         );

//       case 'post-assess':
//         return (
//           <div className="p-8 mb-2">
//             <div className="bg-orange-100 rounded-t-lg border-gray-200 mb-2">
//               <div className="grid grid-cols-3 gap-4 px-6 py-4 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">POST ASSESSMENT</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">STATUS</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">GRADE</div>
//               </div>

//               <div className="grid grid-cols-3 gap-4 px-6 py-4 items-center border border-blue-300 bg-white">
//                 <div className="flex items-start gap-3">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div>
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Post-Assessment Quiz: {moduleData.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                   </div>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//                 <div className="text-center">
//                   <span className="text-gray-400 text-2xl">--</span>
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-center mt-8">
//               <button
//                 onClick={() => {
//                   console.log("Navigating to:", `/modules/${moduleId}/post-assignment`);
//                   router.push(`/modules/${moduleId}/post-assignment`);
//                 }}
//                 className="bg-blue-500 text-white hover:bg-blue-600 px-6 py-2 rounded-lg text-sm font-medium transition-colors"
//               >
//                 START QUIZ
//               </button>
//             </div>
//           </div>
//         );

//       default:
//         return (
//           <div className="p-6 text-center">
//             <p className="text-gray-600">Select a section from the sidebar</p>
//           </div>
//         );
//     }
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Header with gradient background */}
//       <div className="bg-gradient-to-r from-blue-500 to-white text-white">
//         <div className="px-8 py-4">
//           <div className="flex items-center gap-2 text-sm mb-2">
//             <span className="bg-orange-500 px-2 py-1 rounded text-xs font-medium">
//               {moduleData.category.toUpperCase()}
//             </span>
//             <span className="text-blue-100">by {moduleData.instructor}</span>
//           </div>
//           <h1 className="text-4xl font-bold mb-3">{moduleData.title.toUpperCase()}</h1>
//         </div>
//       </div>

//       <div className="flex">
//         {/* Sidebar */}
//         <div className="w-48 bg-white shadow-sm border-r border-gray-200 min-h-screen">
//           <div className="p-2">
//             <h2 className="text-lg font-bold text-orange-500 mt-3 text-center">MODULE</h2>
//           </div>

//           <nav className="py-2 mx-4">
//             <ul className="space-y-1">
//               {sidebarItems.map((item) => (
//                 <li key={item.id}>
//                   <button
//                     onClick={() => setSelectedField(item.id)}
//                     className={`w-full flex items-center justify-center px-4 py-2 text-sm rounded-lg transition-colors duration-200
//                       ${selectedField === item.id
//                         ? 'bg-[#E8EBF9] text-[#0072CE] font-semibold'
//                         : 'text-gray-700 hover:bg-gray-50'
//                       }`}
//                   >
//                     <span className="font-medium text-center">{item.label}</span>
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </nav>
//         </div>

//         {/* Main Content Area */}
//         <div className="flex-1 pt-8">
//           {renderContent()}
//         </div>
//       </div>
//     </div>
//   );
// }


// 'use client';

// import { useState, useEffect } from 'react';
// import { usePathname, useRouter } from 'next/navigation';
// import Link from 'next/link';
// import { 
//   ChevronDown, 
//   ChevronRight, 
//   Play, 
//   FileText, 
//   CheckCircle, 
//   Lock, 
//   Clock,
//   BookOpen,
//   Award,
//   ArrowLeft
// } from 'lucide-react';

// interface ModuleSection {
//   id: string;
//   title: string;
//   icon: React.ComponentType<any>;
//   isCompleted: boolean;
//   isLocked: boolean;
//   estimatedTime?: string;
// }

// interface ModuleLayoutProps {
//   children: React.ReactNode;
//   moduleId: string;
//   moduleTitle: string;
// }

// const ModuleLayout: React.FC<ModuleLayoutProps> = ({ 
//   children, 
//   moduleId, 
//   moduleTitle 
// }) => {
//   const pathname = usePathname();
//   const router = useRouter();
//   const [isModuleExpanded, setIsModuleExpanded] = useState(true);
//   const [isLoading, setIsLoading] = useState(true);
//   const [progress, setProgress] = useState(0);

//   // Define module sections with progress tracking
//   const [sections, setSections] = useState<ModuleSection[]>([
//     {
//       id: 'overview',
//       title: 'Overview',
//       icon: BookOpen,
//       isCompleted: false,
//       isLocked: false,
//       estimatedTime: '5 min'
//     },
//     {
//       id: 'pre-assignment',
//       title: 'Pre Assignment',
//       icon: FileText,
//       isCompleted: false,
//       isLocked: true,
//       estimatedTime: '15 min'
//     },
//     {
//       id: 'video',
//       title: 'Video',
//       icon: Play,
//       isCompleted: false,
//       isLocked: true,
//       estimatedTime: '30 min'
//     },
//     {
//       id: 'post-assignment',
//       title: 'Post Assignment',
//       icon: Award,
//       isCompleted: false,
//       isLocked: true,
//       estimatedTime: '20 min'
//     }
//   ]);

//   // Get current section from pathname
//   const getCurrentSection = () => {
//     const pathParts = pathname.split('/');
//     const lastPart = pathParts[pathParts.length - 1];
    
//     // Handle the base module page (overview)
//     if (lastPart === moduleId) {
//       return 'overview';
//     }
    
//     return lastPart || 'overview';
//   };

//   const currentSection = getCurrentSection();

//   // Load progress from localStorage
//   useEffect(() => {
//     const savedProgress = localStorage.getItem(`module-${moduleId}-progress`);
//     if (savedProgress) {
//       const progressData = JSON.parse(savedProgress);
//       setSections(progressData.sections);
//       setProgress(progressData.progress);
//     }
    
//     const timer = setTimeout(() => {
//       setIsLoading(false);
//     }, 500);

//     return () => clearTimeout(timer);
//   }, [moduleId]);

//   // Navigate to section (only if unlocked)
//   const navigateToSection = (sectionId: string, isLocked: boolean) => {
//     if (!isLocked) {
//       if (sectionId === 'overview') {
//         router.push(`/modules/${moduleId}`);
//       } else {
//         router.push(`/modules/${moduleId}/${sectionId}`);
//       }
//     }
//   };

//   // Loading component
//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-white">
//         <div className="h-20 bg-blue-500 animate-pulse"></div>
//         <div className="flex">
//           <div className="w-48 bg-white animate-pulse p-4">
//             <div className="h-6 bg-gray-300 rounded mb-4"></div>
//             <div className="space-y-2">
//               {[1,2,3,4].map(i => (
//                 <div key={i} className="h-8 bg-gray-200 rounded"></div>
//               ))}
//             </div>
//           </div>
//           <div className="flex-1 p-8">
//             <div className="animate-pulse">
//               <div className="h-4 bg-gray-300 rounded mb-2"></div>
//               <div className="h-4 bg-gray-300 rounded w-3/4"></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-white mt-18">
//       {/* Header - Exact blue header from image */}
//       <div className="bg-blue-500 text-white px-6 py-4">
//         <div className="flex items-center gap-2 text-sm mb-1">
//           <span className="bg-orange-500 px-2 py-1 rounded text-xs font-medium">AWARENESS</span>
//           <span>by BSV</span>
//         </div>
//         <h1 className="text-xl font-bold">SNAKE BITE MANAGEMENT</h1>
//       </div>

//       <div className="flex">
//         {/* Left Sidebar - Exact match to image */}
//         <div className="w-48 bg-white border-r border-gray-200 min-h-screen">
//           <div className="p-4">
//             {/* MODULE Header with collapse arrow */}
//             <div 
//               className="flex items-center cursor-pointer mb-4"
//               onClick={() => setIsModuleExpanded(!isModuleExpanded)}
//             >
//               {isModuleExpanded ? (
//                 <ChevronDown className="h-4 w-4 text-orange-500 mr-1" />
//               ) : (
//                 <ChevronRight className="h-4 w-4 text-orange-500 mr-1" />
//               )}
//               <h2 className="text-lg font-bold text-orange-500">MODULE</h2>
//             </div>

//             {/* Navigation Items */}
//             {isModuleExpanded && (
//               <nav className="space-y-1">
//                 {sections.map((section) => {
//                   const isCurrentSection = currentSection === section.id;
                  
//                   return (
//                     <button
//                       key={section.id}
//                       onClick={() => navigateToSection(section.id, section.isLocked)}
//                       className={`
//                         w-full text-left px-3 py-2 text-sm font-medium transition-colors rounded
//                         ${isCurrentSection 
//                           ? 'bg-blue-100 text-blue-700' 
//                           : 'text-gray-700 hover:bg-gray-50'
//                         }
//                       `}
//                     >
//                       {section.title}
//                     </button>
//                   );
//                 })}
//               </nav>
//             )}
//           </div>
//         </div>

//         {/* Main Content Area - Matches the right side of the image */}
//         <div className="flex-1 bg-gray-50">
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ModuleLayout;




// 'use client';

// import { useState, useEffect } from 'react';
// import { usePathname, useRouter } from 'next/navigation';
// import Link from 'next/link';
// import { 
//   ChevronDown, 
//   ChevronRight, 
//   Play, 
//   FileText, 
//   CheckCircle, 
//   Lock, 
//   Clock,
//   BookOpen,
//   Award,
//   ArrowLeft
// } from 'lucide-react';

// interface ModuleSection {
//   id: string;
//   title: string;
//   icon: React.ComponentType<any>;
//   isCompleted: boolean;
//   isLocked: boolean;
//   estimatedTime?: string;
// }

// interface ModuleLayoutProps {
//   children: React.ReactNode;
//   moduleId: string;
//   moduleTitle: string;
// }

// const ModuleLayout: React.FC<ModuleLayoutProps> = ({ 
//   children, 
//   moduleId, 
//   moduleTitle 
// }) => {
//   const pathname = usePathname();
//   const router = useRouter();
//   const [isModuleExpanded, setIsModuleExpanded] = useState(true);
//   const [isLoading, setIsLoading] = useState(true);
//   const [progress, setProgress] = useState(0);

//   // Define module sections with progress tracking
//   const [sections, setSections] = useState<ModuleSection[]>([
//     {
//       id: 'overview',
//       title: 'Overview',
//       icon: BookOpen,
//       isCompleted: false,
//       isLocked: false,
//       estimatedTime: '5 min'
//     },
//     {
//       id: 'pre-assignment',
//       title: 'Pre Assignment',
//       icon: FileText,
//       isCompleted: false,
//       isLocked: true,
//       estimatedTime: '15 min'
//     },
//     {
//       id: 'video',
//       title: 'Video',
//       icon: Play,
//       isCompleted: false,
//       isLocked: true,
//       estimatedTime: '30 min'
//     },
//     {
//       id: 'post-assignment',
//       title: 'Post Assignment',
//       icon: Award,
//       isCompleted: false,
//       isLocked: true,
//       estimatedTime: '20 min'
//     }
//   ]);

//   // Get current section from pathname
//   const getCurrentSection = () => {
//     const pathParts = pathname.split('/');
//     return pathParts[pathParts.length - 1] || 'overview';
//   };

//   const currentSection = getCurrentSection();

//   // Load progress from localStorage
//   useEffect(() => {
//     const savedProgress = localStorage.getItem(`module-${moduleId}-progress`);
//     if (savedProgress) {
//       const progressData = JSON.parse(savedProgress);
//       setSections(progressData.sections);
//       setProgress(progressData.progress);
//     }
    
//     const timer = setTimeout(() => {
//       setIsLoading(false);
//     }, 800);

//     return () => clearTimeout(timer);
//   }, [moduleId]);

//   // Update progress when sections change
//   useEffect(() => {
//     const completedSections = sections.filter(section => section.isCompleted).length;
//     const newProgress = (completedSections / sections.length) * 100;
//     setProgress(newProgress);

//     // Update locked status based on completion
//     const updatedSections = sections.map((section, index) => {
//       if (index === 0) return section; // First section is always unlocked
      
//       const previousSection = sections[index - 1];
//       return {
//         ...section,
//         isLocked: !previousSection.isCompleted
//       };
//     });

//     setSections(updatedSections);

//     // Save to localStorage
//     localStorage.setItem(`module-${moduleId}-progress`, JSON.stringify({
//       sections: updatedSections,
//       progress: newProgress
//     }));
//   }, [sections, moduleId]);

//   // Mark section as completed
//   const markSectionCompleted = (sectionId: string) => {
//     setSections(prev => prev.map(section => 
//       section.id === sectionId 
//         ? { ...section, isCompleted: true }
//         : section
//     ));
//   };

//   // Navigate to section (only if unlocked)
//   const navigateToSection = (sectionId: string, isLocked: boolean) => {
//     if (!isLocked) {
//       router.push(`/modules/${moduleId}/${sectionId}`);
//     }
//   };

//   // Loading component
//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex">
//         {/* Sidebar Skeleton */}
//         <div className="w-80 bg-white border-r border-gray-200 animate-pulse">
//           <div className="p-6">
//             <div className="h-8 bg-gray-300 rounded mb-6"></div>
//             <div className="space-y-4">
//               {[1, 2, 3, 4].map((i) => (
//                 <div key={i} className="flex items-center space-x-3">
//                   <div className="w-8 h-8 bg-gray-300 rounded"></div>
//                   <div className="h-4 bg-gray-300 rounded flex-1"></div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
        
//         {/* Content Skeleton */}
//         <div className="flex-1 animate-pulse">
//           <div className="h-32 bg-gradient-to-r from-blue-300 to-blue-400"></div>
//           <div className="p-8">
//             <div className="h-8 bg-gray-300 rounded mb-4"></div>
//             <div className="space-y-3">
//               <div className="h-4 bg-gray-300 rounded"></div>
//               <div className="h-4 bg-gray-300 rounded w-3/4"></div>
//               <div className="h-4 bg-gray-300 rounded w-1/2"></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 flex">
//       {/* Fixed Sidebar */}
//       <div className="w-80 bg-white border-r border-gray-200 fixed left-0 top-0 h-full overflow-y-auto z-40">
//         {/* Module Header */}
//         <div className="p-6 border-b border-gray-200">
//           {/* Back Button */}
//           <Link 
//             href="/modules"
//             className="inline-flex items-center text-gray-600 hover:text-blue-600 mb-4 transition-colors duration-200"
//           >
//             <ArrowLeft className="h-4 w-4 mr-2" />
//             Back to Modules
//           </Link>

//           {/* Module Title */}
//           <div 
//             className="flex items-center justify-between cursor-pointer group"
//             onClick={() => setIsModuleExpanded(!isModuleExpanded)}
//           >
//             <div className="flex items-center space-x-3">
//               <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
//               <h2 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
//                 MODULE
//               </h2>
//             </div>
//             {isModuleExpanded ? (
//               <ChevronDown className="h-5 w-5 text-gray-500 transition-transform duration-200" />
//             ) : (
//               <ChevronRight className="h-5 w-5 text-gray-500 transition-transform duration-200" />
//             )}
//           </div>

//           {/* Progress Bar */}
//           <div className="mt-4">
//             <div className="flex justify-between text-sm text-gray-600 mb-2">
//               <span>Progress</span>
//               <span>{Math.round(progress)}%</span>
//             </div>
//             <div className="w-full bg-gray-200 rounded-full h-2">
//               <div 
//                 className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-500 ease-out"
//                 style={{ width: `${progress}%` }}
//               ></div>
//             </div>
//           </div>
//         </div>

//         {/* Module Sections */}
//         {isModuleExpanded && (
//           <div className="p-4 space-y-2">
//             {sections.map((section, index) => {
//               const Icon = section.icon;
//               const isCurrentSection = currentSection === section.id;
              
//               return (
//                 <div
//                   key={section.id}
//                   onClick={() => navigateToSection(section.id, section.isLocked)}
//                   className={`
//                     group relative rounded-lg transition-all duration-300 cursor-pointer
//                     ${isCurrentSection 
//                       ? 'bg-blue-50 border-l-4 border-blue-500 shadow-sm' 
//                       : 'hover:bg-gray-50'
//                     }
//                     ${section.isLocked ? 'opacity-60 cursor-not-allowed' : ''}
//                   `}
//                 >
//                   <div className="p-4">
//                     <div className="flex items-center justify-between">
//                       <div className="flex items-center space-x-3">
//                         {/* Section Icon */}
//                         <div className={`
//                           w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200
//                           ${section.isCompleted 
//                             ? 'bg-green-100 text-green-600' 
//                             : isCurrentSection 
//                               ? 'bg-blue-100 text-blue-600'
//                               : section.isLocked
//                                 ? 'bg-gray-100 text-gray-400'
//                                 : 'bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600'
//                           }
//                         `}>
//                           {section.isCompleted ? (
//                             <CheckCircle className="h-4 w-4" />
//                           ) : section.isLocked ? (
//                             <Lock className="h-4 w-4" />
//                           ) : (
//                             <Icon className="h-4 w-4" />
//                           )}
//                         </div>

//                         {/* Section Title */}
//                         <div>
//                           <h3 className={`
//                             font-medium transition-colors duration-200
//                             ${isCurrentSection 
//                               ? 'text-blue-700' 
//                               : section.isLocked 
//                                 ? 'text-gray-400'
//                                 : 'text-gray-700 group-hover:text-blue-600'
//                             }
//                           `}>
//                             {section.title}
//                           </h3>
//                           {section.estimatedTime && (
//                             <div className="flex items-center space-x-1 mt-1">
//                               <Clock className="h-3 w-3 text-gray-400" />
//                               <span className="text-xs text-gray-500">
//                                 {section.estimatedTime}
//                               </span>
//                             </div>
//                           )}
//                         </div>
//                       </div>

//                       {/* Status Indicators */}
//                       <div className="flex items-center space-x-2">
//                         {section.isCompleted && (
//                           <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
//                         )}
//                         {isCurrentSection && !section.isCompleted && (
//                           <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
//                         )}
//                       </div>
//                     </div>
//                   </div>

//                   {/* Selection Indicator */}
//                   {isCurrentSection && (
//                     <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-blue-500 rounded-l-full"></div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         )}

//         {/* Module Info */}
//         <div className="p-4 mt-auto">
//           <div className="bg-gray-50 rounded-lg p-4">
//             <h4 className="font-medium text-gray-800 mb-2">Module Info</h4>
//             <div className="space-y-2 text-sm text-gray-600">
//               <div className="flex justify-between">
//                 <span>Total Sections:</span>
//                 <span>{sections.length}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span>Completed:</span>
//                 <span>{sections.filter(s => s.isCompleted).length}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span>Estimated Time:</span>
//                 <span>70 min</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main Content Area */}
//       <div className="flex-1 ml-80">
//         {/* Module Header */}
//         <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white">
//           <div className="px-8 py-6">
//             <div className="flex items-center space-x-3 mb-2">
//               <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
//                 AWARENESS by BSV
//               </span>
//             </div>
//             <h1 className="text-2xl font-bold uppercase tracking-wide">
//               {moduleTitle}
//             </h1>
//           </div>
//         </div>

//         {/* Dynamic Content */}
//         <div className="p-8">
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ModuleLayout;