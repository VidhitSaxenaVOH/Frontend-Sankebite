// 'use client'

// import { useState, useEffect } from 'react'
// import { useRouter, useParams } from 'next/navigation';
// import { useAuth } from '@clerk/nextjs';
// import Link from 'next/link';
// import Image from 'next/image';
// import axios from 'axios';

// // Import from the utils file - no local duplicates
// import { 
//   useCourseProgress, 
//   useProgressManager, 
//   type ContentProgress, 
//   type CourseProgress,
//   type ModuleProgress,
//   type ProgressRecord
// } from '../../../utils/progressManager';

// // Define only the interfaces that are NOT in progressManager
// interface Course {
//   _id: string;
//   id: string;
//   title: string;
//   description: string;
//   orderNumber: number;
//   image?: string;
//   prerequisiteCourseId?: string;
//   prerequisiteTitle?: string;
//   category?: string;
//   instructor?: string;
//   duration?: string;
//   videoCount?: number;
//   quizCount?: number;
//   isAccessible?: boolean;
// }

// // Default values
// const DEFAULT_COURSE_IMAGE = 'https://via.placeholder.com/400x300/e5e7eb/6b7280?text=Course+Image';
// // const DEFAULT_COURSE_IMAGE = '/module-images/default-course.jpg';

// interface ModulePreviewPageProps {
//   params?: { id?: string };
// }

// export default function ModulePreviewPage({ params }: ModulePreviewPageProps) {
//   const router = useRouter();
//   const { userId, isLoaded, getToken } = useAuth();
//   const routeParams = useParams();
//   const progressManager = useProgressManager();
  
//   // Get course ID from URL params
//   const paramId = params?.id || routeParams?.id || '1';
//   const courseId = paramId as string;
  
//   // Use the custom hook for course progress
//   const { courseProgress, loading: progressLoading, error: progressError, refreshProgress } = useCourseProgress(courseId);
  
//   // State management
//   const [selectedField, setSelectedField] = useState('overview');
//   const [currentCourse, setCurrentCourse] = useState<Course | null>(null);
//   const [allCourses, setAllCourses] = useState<Course[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [isVideoWatched, setIsVideoWatched] = useState(false);
//   const [isModuleDropdownOpen, setIsModuleDropdownOpen] = useState(false);
  
//   // Module completion tracking - derived from backend progress
//   const [moduleProgress, setModuleProgress] = useState<ProgressRecord>({});

//   // Fetch course data from backend with Clerk auth
//   const fetchCourseData = async (courseId: string) => {
//     try {
//       setIsLoading(true);
//       setError(null);

//       if (!userId) {
//         setError('Please sign in to access courses');
//         return;
//       }

//       const token = await getToken();
//       if (!token) {
//         setError('Authentication failed. Please sign in again.');
//         return;
//       }

//       const authHeaders = {
//         'Authorization': `Bearer ${token}`,
//         'Content-Type': 'application/json'
//       };

//       // Fetch all courses for dropdown
//       const coursesResponse = await axios.get('http://localhost:5000/api/courses', {
//         headers: authHeaders
//       });
      
//       if (coursesResponse.data && coursesResponse.data.courses) {
//         const coursesData = coursesResponse.data.courses.map((course: any) => ({
//           ...course,
//           id: course._id,
//           image: course.image || DEFAULT_COURSE_IMAGE,
//           category: course.category || 'General',
//           instructor: course.instructor || 'Course Instructor',
//           duration: course.duration || '2 Weeks',
//           videoCount: course.videoCount || 6,
//           quizCount: course.quizCount || 2,
//           isAccessible: false // Will be calculated
//         }));
        
//         setAllCourses(coursesData);
        
//         // Find current course
//         const course = coursesData.find((c: Course) => c._id === courseId);
//         if (course) {
//           setCurrentCourse(course);
//         } else {
//           setError('Course not found');
//           return;
//         }
//       }

//     } catch (err: any) {
//       console.error('Error fetching course data:', err);
//       if (err.response?.status === 403) {
//         setError('You do not have access to this course.');
//       } else if (err.response?.status === 401) {
//         setError('Please sign in to access this course');
//       } else if (err.response?.status === 404) {
//         setError('Course not found');
//       } else {
//         setError('Failed to load course data. Please try again later.');
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Convert backend course progress to frontend format
//   const convertToModuleProgress = (courseProgress: CourseProgress | null): ModuleProgress => {
//     if (!courseProgress) {
//       return {
//         preAssessmentCompleted: false,
//         videoWatched: false,
//         postAssessmentCompleted: false,
//         isCompleted: false
//       };
//     }

//     const { contents } = courseProgress;
//     const preAssessment = contents.find(c => c.type === 'pre_assessment');
//     const video = contents.find(c => c.type === 'video');
//     const postAssessment = contents.find(c => c.type === 'post_assessment');

//     return {
//       preAssessmentCompleted: preAssessment?.status === 'completed' || false,
//       videoWatched: video?.status === 'completed' || false,
//       postAssessmentCompleted: postAssessment?.status === 'completed' || false,
//       isCompleted: contents.every(c => c.status === 'completed')
//     };
//   };

//   // Load course data when courseId changes and user is authenticated
//   useEffect(() => {
//     if (isLoaded && userId && courseId) {
//       fetchCourseData(courseId);
//       setSelectedField('overview');
//     } else if (isLoaded && !userId) {
//       setError('Please sign in to access courses');
//       setIsLoading(false);
//     }
//   }, [courseId, isLoaded, userId]);

//   // Update local progress when backend progress changes
//   useEffect(() => {
//     if (courseProgress && courseId) {
//       const moduleProgressData = convertToModuleProgress(courseProgress);
//       setModuleProgress(prev => ({
//         ...prev,
//         [courseId]: moduleProgressData
//       }));
      
//       // Update video watched status
//       setIsVideoWatched(moduleProgressData.videoWatched);
//     }
//   }, [courseProgress, courseId]);

//   // Calculate course accessibility for all courses
//   const getUpdatedCourses = () => {
//     return allCourses.map((course, index) => {
//       if (course.orderNumber === 1 || index === 0) {
//         return { ...course, isAccessible: true };
//       }
      
//       const previousCourse = allCourses.find(c => c.orderNumber === course.orderNumber - 1);
//       if (!previousCourse) {
//         const prevCourse = allCourses[index - 1];
//         const isAccessible = prevCourse ? (moduleProgress[prevCourse._id]?.isCompleted || false) : true;
//         return { ...course, isAccessible };
//       }
      
//       const isAccessible = moduleProgress[previousCourse._id]?.isCompleted || false;
//       return { ...course, isAccessible };
//     });
//   };

//   const updatedCourses = getUpdatedCourses();

//   const sidebarItems = [
//     { id: 'overview', label: 'Overview', icon: '📋' },
//     { id: 'pre-assess', label: 'Pre Assessment', icon: '📝' },
//     { id: 'video', label: 'Video', icon: '🎥' },
//     { id: 'post-assess', label: 'Post Assessment', icon: '✅' }
//   ];

//   // Check if a course is accessible
//   const isCourseAccessible = (course: Course) => {
//     if (course.orderNumber === 1) return true;
    
//     const previousCourse = allCourses.find(c => c.orderNumber === course.orderNumber - 1);
//     return previousCourse ? (moduleProgress[previousCourse._id]?.isCompleted || false) : true;
//   };

//   // Check if current course is completed
//   const isCurrentCourseCompleted = () => {
//     if (!courseId) return false;
//     const progress = moduleProgress[courseId];
//     return progress?.preAssessmentCompleted && progress?.videoWatched && progress?.postAssessmentCompleted;
//   };

//   // Get course status for display
//   const getCourseStatus = (course: Course) => {
//     const progress = moduleProgress[course._id];
//     if (progress?.isCompleted) {
//       return { icon: '✅', color: 'text-green-500' };
//     } else if (course._id === courseId) {
//       return { icon: '▶️', color: 'text-blue-500' };
//     } else if (isCourseAccessible(course)) {
//       return { icon: '🔓', color: 'text-gray-500' };
//     } else {
//       return { icon: '🔒', color: 'text-gray-400' };
//     }
//   };

//   // Handle course selection with URL update
//   const handleCourseSelect = (course: Course) => {
//     if (isCourseAccessible(course)) {
//       router.push(`/test-module/content/${course._id}`);
//     }
//   };

//   // Handle sidebar item click
//   const handleSidebarItemClick = (itemId: string) => {
//     setSelectedField(itemId);
//     setIsSidebarOpen(false);
//   };

//   // Toggle video watched status - now syncs with backend
//   const toggleVideoWatched = async () => {
//     if (!progressManager || !courseProgress) return;

//     try {
//       const videoContent = courseProgress.contents.find(c => c.type === 'video');
//       if (!videoContent) {
//         console.error('Video content not found');
//         return;
//       }

//       if (!isVideoWatched) {
//         // Mark video as completed in backend
//         await progressManager.markContentComplete(videoContent.contentId, 100); // 100% watch time
        
//         // Refresh progress from backend
//         await refreshProgress();
        
//         console.log('Video marked as watched');
//       } else {
//         // For now, we don't have an "unwatch" endpoint, so just update local state
//         // In a real app, you might want to add this functionality
//         console.log('Video unmarked (local only - backend still shows as completed)');
//         setIsVideoWatched(false);
//       }
//     } catch (error) {
//       console.error('Error updating video status:', error);
//       alert('Failed to update video status. Please try again.');
//     }
//   };

//   // Handle back to modules click
//   const handleBackToModules = () => {
//     router.push('/test-module');
//   };

//   // Get content accessibility based on backend data
//   const getContentAccessibility = (contentType: string): boolean => {
//     if (!courseProgress) return false;
    
//     const content = courseProgress.contents.find(c => c.type === contentType);
//     return content?.isAccessible || false;
//   };

//   // Get mock content for current course (fallback)
//   const getMockContent = () => {
//     if (!currentCourse) return null;
    
//     return {
//       overview: `This comprehensive ${currentCourse.title} course will teach you everything you need to know. From basic concepts to advanced techniques, you'll learn through practical examples and real-world projects. The course includes hands-on exercises, case studies, and best practices used by industry professionals.`,
//       videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
//       videoDuration: '45 Mins'
//     };
//   };

//   const renderContent = () => {
//     if (!currentCourse || !courseProgress) return null;
    
//     const mockContent = getMockContent();
//     const currentModuleProgress = moduleProgress[courseId];
    
//     switch (selectedField) {
//       case 'overview':
//         return (
//           <div className="p-4 sm:p-8 max-w-5xl mx-auto">
//             <div className="bg-orange-100 rounded-lg p-6 sm:p-12 mb-6">
//               <p className="text-black text-sm sm:text-md leading-relaxed mb-4">
//                 {mockContent?.overview}
//               </p>
//               <div className="mt-6 space-y-2">
//                 <p className="text-sm text-gray-600">
//                   <strong>Instructor:</strong> {currentCourse.instructor}
//                 </p>
//                 <p className="text-sm text-gray-600">
//                   <strong>Category:</strong> {currentCourse.category}
//                 </p>
//                 <p className="text-sm text-gray-600">
//                   <strong>Duration:</strong> {currentCourse.duration}
//                 </p>
//               </div>
//             </div>

//             {/* Course Progress Indicator - Now from backend */}
//             <div className="bg-blue-50 rounded-lg p-4 mb-6">
//               <h3 className="font-semibold text-gray-800 mb-3">Course Progress (Backend Synced)</h3>
//               <div className="space-y-2">
//                 {courseProgress.contents.map((content) => (
//                   <div key={content.contentId} className={`flex items-center gap-2 ${content.status === 'completed' ? 'text-green-600' : 'text-gray-500'}`}>
//                     {content.status === 'completed' ? '✅' : content.status === 'in_progress' ? '🔄' : '⏳'}
//                     <span className="text-sm">{content.title}</span>
//                     {content.score && (
//                       <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
//                         Score: {content.score}%
//                       </span>
//                     )}
//                   </div>
//                 ))}
//               </div>
//               {isCurrentCourseCompleted() && (
//                 <div className="mt-3 p-2 bg-green-100 rounded text-green-800 text-sm font-medium">
//                   🎉 Course Completed! Next course is now unlocked.
//                 </div>
//               )}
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
//         const preAssessmentContent = courseProgress.contents.find(c => c.type === 'pre_assessment');
//         return (
//           <div className="p-4 sm:p-8 max-w-5xl mx-auto">
//             <div className="bg-orange-100 rounded-t-lg overflow-hidden">
//               {/* Desktop/Tablet Grid Header */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">PRE ASSESSMENT</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">STATUS</div>
//               </div>

//               {/* Mobile Header */}
//               <div className="sm:hidden px-4 py-3 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">PRE ASSESSMENT</div>
//               </div>

//               {/* Content display */}
//               <div className="border border-blue-300 bg-white p-4">
//                 <div className="flex items-start gap-3 mb-4">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Pre-Assessment Quiz: {currentCourse.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                     <div className="mt-2 text-sm">
//                       <span className="text-gray-600">Status: </span>
//                       {preAssessmentContent?.status === 'completed' ? (
//                         <span className="text-green-600 font-semibold">✅ Completed</span>
//                       ) : preAssessmentContent?.status === 'in_progress' ? (
//                         <span className="text-blue-600 font-semibold">🔄 In Progress</span>
//                       ) : (
//                         <span className="text-gray-400">Not Started</span>
//                       )}
//                       {preAssessmentContent?.score && (
//                         <span className="ml-2 text-green-600 font-semibold">
//                           Score: {preAssessmentContent.score}%
//                         </span>
//                       )}
//                     </div>
//                     {!preAssessmentContent?.isAccessible && (
//                       <div className="mt-2 text-xs text-red-600">
//                         🔒 Complete previous content to unlock
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col sm:flex-row justify-center mt-8 gap-3 sm:gap-4">
//               <button
//                 onClick={() => router.push(`/test-module/content/pre-assessment/${courseId}`)}
//                 disabled={!preAssessmentContent?.isAccessible}
//                 className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
//                   preAssessmentContent?.isAccessible
//                     ? 'bg-blue-500 hover:bg-blue-600 text-white'
//                     : 'bg-gray-400 text-white cursor-not-allowed'
//                 }`}
//               >
//                 {preAssessmentContent?.status === 'completed' ? 'RETAKE QUIZ' : 'START QUIZ'}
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
//         const videoContent = courseProgress.contents.find(c => c.type === 'video');
//         return (
//           <div className='mb-4 max-w-5xl mx-auto'>
//             <div className="p-4 sm:p-6 rounded-lg max-w-4xl mx-auto my-4">
//               <div className='bg-orange-100 p-3 sm:p-2 rounded-lg mb-4'>
//                 <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
//                   <h3 className="text-sm sm:text-md font-semibold">Lessons With Video Content</h3>
//                   <div className="flex items-center gap-3">
//                     <span className="text-sm sm:text-md text-black">
//                       {mockContent?.videoDuration}
//                     </span>
//                     <div className="flex items-center gap-2">
//                       <span className={`w-3 h-3 rounded-full ${videoContent?.status === 'completed' ? 'bg-green-500' : 'bg-gray-300'}`}></span>
//                       <span className="text-xs text-gray-600">
//                         {videoContent?.status === 'completed' ? 'Watched' : 'Not Watched'}
//                       </span>
//                       {videoContent?.videoWatchTime && (
//                         <span className="text-xs text-blue-600">
//                           ({videoContent.videoWatchTime}s)
//                         </span>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//                 {!videoContent?.isAccessible && (
//                   <div className="mt-2 text-xs text-red-600">
//                     🔒 Complete previous content to unlock
//                   </div>
//                 )}
//               </div>

//               {videoContent?.isAccessible && (
//                 <>
//                   <div className="rounded-xl overflow-hidden mb-6">
//                     <video
//                       controls
//                       className="w-full sm:w-4/5 h-auto sm:h-2/3 rounded-xl mx-auto"
//                       poster="https://dummyimage.com/800x450/ccc/000&text=Video+Thumbnail"
//                     >
//                       <source 
//                         src={mockContent?.videoUrl} 
//                         type="video/mp4" 
//                       />
//                       Your browser does not support the video tag.
//                     </video>
//                   </div>

//                   <div className="bg-orange-100 p-4 sm:p-6 rounded-lg text-sm text-gray-800 mb-4">
//                     Welcome to your Guided Project for {currentCourse.title}. In this video content, 
//                     you'll learn step-by-step through practical examples. Have a question or want to 
//                     discuss your course content with peers, checkout our community discussion forums.
//                   </div>

//                   {/* Mark as Watched/Unwatched Button */}
//                   <div className="flex justify-center">
//                     <button
//                       onClick={toggleVideoWatched}
//                       className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2
//                         ${videoContent?.status === 'completed'
//                           ? 'bg-green-500 hover:bg-green-600 text-white' 
//                           : 'bg-gray-500 hover:bg-gray-600 text-white'
//                         }`}
//                     >
//                       {videoContent?.status === 'completed' ? (
//                         <>
//                           <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//                             <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                           </svg>
//                           Watched (Backend Synced)
//                         </>
//                       ) : (
//                         <>
//                           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
//                           </svg>
//                           Mark as Watched
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </>
//               )}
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
//         const postAssessmentContent = courseProgress.contents.find(c => c.type === 'post_assessment');
//         return (
//           <div className="p-4 sm:p-8 mb-2 max-w-5xl mx-auto">
//             <div className="bg-orange-100 rounded-t-lg border-gray-200 mb-2 overflow-hidden">
//               {/* Desktop/Tablet Grid Header */}
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">POST ASSESSMENT</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">STATUS</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">GRADE</div>
//               </div>

//               {/* Content display */}
//               <div className="border border-blue-300 bg-white p-4">
//                 <div className="flex items-start gap-3 mb-4">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Post-Assessment Quiz: {currentCourse.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                     <div className="mt-2 text-sm">
//                       <span className="text-gray-600">Status: </span>
//                       {postAssessmentContent?.status === 'completed' ? (
//                         <span className="text-green-600 font-semibold">✅ Completed</span>
//                       ) : postAssessmentContent?.status === 'in_progress' ? (
//                         <span className="text-blue-600 font-semibold">🔄 In Progress</span>
//                       ) : (
//                         <span className="text-gray-400">Not Started</span>
//                       )}
//                       {postAssessmentContent?.score && (
//                         <span className="ml-4 text-gray-600">Grade: </span>
//                       )}
//                       {postAssessmentContent?.score && (
//                         <span className="text-green-600 font-semibold">
//                           {postAssessmentContent.score >= 90 ? 'A+' : 
//                            postAssessmentContent.score >= 80 ? 'A' : 
//                            postAssessmentContent.score >= 70 ? 'B' : 
//                            postAssessmentContent.score >= 60 ? 'C' : 'D'} ({postAssessmentContent.score}%)
//                         </span>
//                       )}
//                     </div>
//                     {!postAssessmentContent?.isAccessible && (
//                       <div className="mt-2 text-xs text-red-600">
//                         🔒 Complete previous content to unlock
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-center mt-8 px-4">
//               <button
//                 onClick={() => router.push(`/test-module/content/post-assessment/${courseId}`)}
//                 disabled={!postAssessmentContent?.isAccessible}
//                 className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
//                   postAssessmentContent?.isAccessible
//                     ? 'bg-green-500 text-white hover:bg-green-600'
//                     : 'bg-gray-400 text-white cursor-not-allowed'
//                 }`}
//               >
//                 {postAssessmentContent?.status === 'completed' ? 'RETAKE QUIZ' : 'START QUIZ'}
//               </button>
//             </div>
            
//             {!postAssessmentContent?.isAccessible && (
//               <div className="text-center mt-4">
//                 <p className="text-sm text-gray-600">
//                   Complete the pre-assessment and watch the video to unlock the post-assessment.
//                 </p>
//               </div>
//             )}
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

//   // Show sign-in message if not authenticated
//   if (isLoaded && !userId) {
//     return (
//       <div className="min-h-screen bg-white flex items-center justify-center">
//         <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-md">
//           <svg className="w-16 h-16 text-blue-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
//             <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
//           </svg>
//           <h1 className="text-2xl font-bold text-gray-800 mb-4">Sign In Required</h1>
//           <p className="text-gray-600 mb-6">
//             Please sign in to access courses and track your progress.
//           </p>
//           <button
//             onClick={() => router.push('/sign-in')}
//             className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
//           >
//             Sign In
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // Show loading while Clerk loads
//   if (!isLoaded) {
//     return (
//       <div className="min-h-screen bg-white">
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
//       </div>
//     );
//   }

//   // Loading state
//   if (isLoading || progressLoading) {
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
//   if (error || progressError) {
//     return (
//       <div className="min-h-screen bg-white flex items-center justify-center">
//         <div className="max-w-md mx-auto text-center p-6">
//           <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Course</h2>
//           <p className="text-gray-600 mb-4">{error || progressError}</p>
//           <div className="space-y-2">
//             <button
//               onClick={() => {
//                 fetchCourseData(courseId);
//                 refreshProgress();
//               }}
//               className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors mr-2"
//             >
//               Try Again
//             </button>
//             <button
//               onClick={handleBackToModules}
//               className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
//             >
//               Back to Courses
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!currentCourse || !courseProgress) {
//     return (
//       <div className="min-h-screen bg-white flex items-center justify-center">
//         <div className="text-center">
//           <p className="text-gray-600">Course not found</p>
//           <button
//             onClick={handleBackToModules}
//             className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
//           >
//             Back to Courses
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div key={courseId} className="min-h-screen bg-white my-18">
//       {/* Backend Integration Banner */}
//       <div className="bg-green-100 border-b border-green-200 px-4 py-2 text-center">
//         <p className="text-green-800 text-xs sm:text-sm">
//           ✅ <strong>BACKEND INTEGRATED</strong> - Progress synced with database. Sequential access enabled.
//           <button 
//             onClick={handleBackToModules}
//             className="ml-2 text-blue-600 hover:text-blue-800 underline"
//           >
//             Back to Courses
//           </button>
//         </p>
//       </div>

//       {/* Header with gradient background */}
//       <div className="bg-gradient-to-r from-blue-500 to-white text-white">
//         <div className="px-4 sm:px-8 py-4">
//           <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm mb-2">
//             <span className="bg-orange-500 px-2 py-1 rounded text-xs font-medium w-fit">
//               {currentCourse.category?.toUpperCase()}
//             </span>
//             <span className="text-blue-100">by {currentCourse.instructor}</span>
//             {moduleProgress[courseId]?.isCompleted && (
//               <span className="bg-green-500 px-2 py-1 rounded text-xs font-medium w-fit">
//                 ✅ COMPLETED
//               </span>
//             )}
//           </div>
//           <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 break-words">
//             {currentCourse.title.toUpperCase()}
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
//               <h2 className="text-lg font-bold text-orange-500">COURSE {currentCourse.orderNumber}</h2>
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
//                 <h2 className="text-lg font-bold text-orange-500">COURSE {currentCourse.orderNumber}</h2>
//               </button>
//             </div>
//           </div>

//           {/* Course List - Updated Design with Toggle and Status Icons */}
//           {isModuleDropdownOpen && (
//             <div className="px-4 pb-4">
//               <div className="bg-orange-50 rounded-lg overflow-hidden">
//                 {updatedCourses.map((course) => {
//                   const status = getCourseStatus(course);
//                   return (
//                     <button
//                       key={course._id}
//                       onClick={() => handleCourseSelect(course)}
//                       disabled={!course.isAccessible}
//                       className={`w-full text-left px-4 py-3 text-sm border-b border-orange-100 last:border-b-0 transition-colors flex items-center justify-between ${
//                         courseId === course._id
//                           ? 'bg-orange-200 text-gray-900 font-semibold'
//                           : course.isAccessible
//                           ? 'text-gray-700 hover:bg-orange-100'
//                           : 'text-gray-400 cursor-not-allowed'
//                       }`}
//                     >
//                       <span className="truncate">Course {course.orderNumber}</span>
//                       <span className={status.color}>{status.icon}</span>
//                     </button>
//                   );
//                 })}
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
// import { useRouter, useParams } from 'next/navigation';
// import { useUser, useAuth } from '@clerk/nextjs'; // Fixed: Added useUser
// import Link from 'next/link';
// import Image from 'next/image';
// import axios from 'axios';

// // Define the course interface to match your backend
// interface Course {
//   status: string;
//   _id: string;
//   id: string;
//   title: string;
//   description: string;
//   orderNumber: number;
//   image?: string;
//   prerequisiteCourseId?: string;
//   prerequisiteTitle?: string;
//   category?: string;
//   instructor?: string;
//   duration?: string;
//   videoCount?: number;
//   quizCount?: number;
//   isAccessible?: boolean;
// }

// // Course progress from your backend
// interface CourseProgress {
//   courseId: string;
//   title: string;
//   description: string;
//   orderNumber: number;
//   image?: string;
//   isEnrolled: boolean;
//   isAccessible: boolean;
//   status: string;
//   completionPercentage: number;
// }

// // Module progress interface
// interface ModuleProgress {
//   preAssessmentCompleted: boolean;
//   videoWatched: boolean;
//   postAssessmentCompleted: boolean;
//   isCompleted: boolean;
// }

// type ProgressRecord = Record<string, ModuleProgress>;

// interface ModulePreviewPageProps {
//   params?: { id?: string };
// }

// export default function ModulePreviewPage({ params }: ModulePreviewPageProps) {
//   const router = useRouter();
//   const { user, isLoaded, isSignedIn } = useUser(); // Fixed: Use useUser
//   const { getToken } = useAuth(); // Fixed: Use getToken from useAuth
//   const routeParams = useParams();
  
//   // Get course ID from URL params
//   const paramId = params?.id || routeParams?.id || '1';
//   const courseId = paramId as string;
  
//   // State management
//   const [selectedField, setSelectedField] = useState('overview');
//   const [currentCourse, setCurrentCourse] = useState<Course | null>(null);
//   const [allCourses, setAllCourses] = useState<Course[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [isModuleDropdownOpen, setIsModuleDropdownOpen] = useState(false);
//   const [isSynced, setIsSynced] = useState(false);
//   const [syncError, setSyncError] = useState<string | null>(null);
  
//   // Module progress state
//   const [moduleProgress, setModuleProgress] = useState<ProgressRecord>({});
//   const [courseProgress, setCourseProgress] = useState<CourseProgress | null>(null);

//   // 🔥 USER SYNC LOGIC - Same as your other components
//   useEffect(() => {
//     const syncUserToDatabase = async () => {
//       if (!isLoaded || !isSignedIn || !user || isSynced) return;

//       try {
//         setSyncError(null);
        
//         const token = await getToken();
        
//         if (!token) {
//           setSyncError('Authentication token not available');
//           return;
//         }
        
//         // 🔧 FIXED: Send data exactly as your backend expects
//         const response = await axios.post('http://localhost:5000/api/users/sync', {
//           clerkId: user.id, // Your backend expects 'clerkId'
//           name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'New User', // Combined name
//           email: user.primaryEmailAddress?.emailAddress || `${user.id}@temp.com` // Fallback email
//         }, {
//           headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json'
//           }
//         });

//         console.log('✅ User synced to database from module preview:', response.data);
//         setIsSynced(true);
        
//         sessionStorage.setItem(`userSynced_${user.id}`, 'true');
        
//       } catch (error: any) {
//         console.error('❌ Failed to sync user from module preview:', error.response?.data || error.message);
//         setSyncError(error.response?.data?.error || 'Failed to sync user data');
//       }
//     };

//     // Check if already synced in this session
//     const alreadySynced = sessionStorage.getItem(`userSynced_${user?.id}`) === 'true';
//     if (alreadySynced) {
//       setIsSynced(true);
//       return;
//     }

//     syncUserToDatabase();
//   }, [isLoaded, isSignedIn, user, isSynced, getToken]);

//   // Fetch course data from your backend
//   const fetchCourseData = async (courseId: string) => {
//     try {
//       setIsLoading(true);
//       setError(null);

//       if (!user) {
//         setError('Please sign in to access courses');
//         return;
//       }

//       if (!isSynced) {
//         console.log('Waiting for user sync to complete...');
//         return;
//       }

//       const token = await getToken();
//       if (!token) {
//         setError('Authentication failed. Please sign in again.');
//         return;
//       }

//       const authHeaders = {
//         'Authorization': `Bearer ${token}`,
//         'Content-Type': 'application/json'
//       };

//       // 🔧 FIXED: Use your backend endpoint that includes access control
//       const coursesResponse = await axios.get('http://localhost:5000/api/courses/', {
//       // const coursesResponse = await axios.get('http://localhost:5000/api/users/courses/available', {
//         headers: authHeaders
//       });
      
//       if (coursesResponse.data && coursesResponse.data.courses) {
//         const coursesData = coursesResponse.data.courses.map((course: any) => ({
//           _id: course.courseId,
//           id: course.courseId,
//           title: course.title,
//           description: course.description,
//           orderNumber: course.orderNumber,
//           image: course.image || null,
//           category: course.category || 'General',
//           instructor: course.instructor || 'Course Instructor',
//           duration: course.duration || '2 Weeks',
//           videoCount: 6,
//           quizCount: 2,
//           isAccessible: course.isAccessible,
//           isEnrolled: course.isEnrolled,
//           status: course.status,
//           completionPercentage: course.completionPercentage
//         }));
        
//         setAllCourses(coursesData);
        
//         // Find current course
//         const course = coursesData.find((c: Course) => c._id === courseId);
//         if (course) {
//           setCurrentCourse(course);
          
//           // Set course progress for the current course
//           const currentCourseData = coursesResponse.data.courses.find((c: any) => c.courseId === courseId);
//           if (currentCourseData) {
//             setCourseProgress(currentCourseData);
            
//             // Create mock module progress for UI compatibility
//             const mockModuleProgress: ModuleProgress = {
//               preAssessmentCompleted: currentCourseData.status === 'completed' || currentCourseData.completionPercentage > 33,
//               videoWatched: currentCourseData.status === 'completed' || currentCourseData.completionPercentage > 66,
//               postAssessmentCompleted: currentCourseData.status === 'completed',
//               isCompleted: currentCourseData.status === 'completed'
//             };
            
//             setModuleProgress(prev => ({
//               ...prev,
//               [courseId]: mockModuleProgress
//             }));
//           }
//         } else {
//           setError('Course not found');
//           return;
//         }
//       }

//     } catch (err: any) {
//       console.error('Error fetching course data:', err);
//       if (err.response?.status === 403) {
//         setError('You do not have access to this course.');
//       } else if (err.response?.status === 401) {
//         setError('Please sign in to access this course');
//       } else if (err.response?.status === 404) {
//         setError('Course not found');
//       } else {
//         setError('Failed to load course data. Please try again later.');
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Load course data when courseId changes and user is synced
//   useEffect(() => {
//     if (isLoaded && isSignedIn && user && isSynced && courseId) {
//       fetchCourseData(courseId);
//       setSelectedField('overview');
//     } else if (isLoaded && !isSignedIn) {
//       setError('Please sign in to access courses');
//       setIsLoading(false);
//     }
//   }, [courseId, isLoaded, isSignedIn, user, isSynced]);

//   const sidebarItems = [
//     { id: 'overview', label: 'Overview', icon: '📋' },
//     { id: 'pre-assess', label: 'Pre Assessment', icon: '📝' },
//     { id: 'video', label: 'Video', icon: '🎥' },
//     { id: 'post-assess', label: 'Post Assessment', icon: '✅' }
//   ];

//   // Check if a course is accessible
//   const isCourseAccessible = (course: Course) => {
//     return course.isAccessible || course.orderNumber === 1;
//   };

//   // Check if current course is completed
//   const isCurrentCourseCompleted = () => {
//     if (!courseId) return false;
//     const progress = moduleProgress[courseId];
//     return progress?.isCompleted || courseProgress?.status === 'completed';
//   };

//   // Get course status for display
//   const getCourseStatus = (course: Course) => {
//     if (course.status === 'completed') {
//       return { icon: '✅', color: 'text-green-500' };
//     } else if (course._id === courseId) {
//       return { icon: '▶️', color: 'text-blue-500' };
//     } else if (course.isAccessible) {
//       return { icon: '🔓', color: 'text-gray-500' };
//     } else {
//       return { icon: '🔒', color: 'text-gray-400' };
//     }
//   };

//   // Handle course selection with URL update
//   const handleCourseSelect = (course: Course) => {
//     if (isCourseAccessible(course)) {
//       router.push(`/test-module/content/${course._id}`);
//     }
//   };

//   // Handle sidebar item click
//   const handleSidebarItemClick = (itemId: string) => {
//     setSelectedField(itemId);
//     setIsSidebarOpen(false);
//   };

//   // Handle back to modules click
//   const handleBackToModules = () => {
//     router.push('/test-module');
//   };

//   // Get mock content for current course
//   const getMockContent = () => {
//     if (!currentCourse) return null;
    
//     return {
//       overview: `This comprehensive ${currentCourse.title} course will teach you everything you need to know. From basic concepts to advanced techniques, you'll learn through practical examples and real-world projects. The course includes hands-on exercises, case studies, and best practices used by industry professionals.`,
//       videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
//       videoDuration: '45 Mins'
//     };
//   };

//   const renderContent = () => {
//     if (!currentCourse || !courseProgress) return null;
    
//     const mockContent = getMockContent();
//     const currentModuleProgress = moduleProgress[courseId];
    
//     switch (selectedField) {
//       case 'overview':
//         return (
//           <div className="p-4 sm:p-8 max-w-5xl mx-auto">
//             <div className="bg-orange-100 rounded-lg p-6 sm:p-12 mb-6">
//               <p className="text-black text-sm sm:text-md leading-relaxed mb-4">
//                 {mockContent?.overview}
//               </p>
//               <div className="mt-6 space-y-2">
//                 <p className="text-sm text-gray-600">
//                   <strong>Instructor:</strong> {currentCourse.instructor}
//                 </p>
//                 <p className="text-sm text-gray-600">
//                   <strong>Category:</strong> {currentCourse.category}
//                 </p>
//                 <p className="text-sm text-gray-600">
//                   <strong>Duration:</strong> {currentCourse.duration}
//                 </p>
//               </div>
//             </div>

//             {/* Course Progress Indicator */}
//             <div className="bg-blue-50 rounded-lg p-4 mb-6">
//               <h3 className="font-semibold text-gray-800 mb-3">Course Progress (Backend Synced)</h3>
//               <div className="space-y-2">
//                 <div className={`flex items-center gap-2 ${currentModuleProgress?.preAssessmentCompleted ? 'text-green-600' : 'text-gray-500'}`}>
//                   {currentModuleProgress?.preAssessmentCompleted ? '✅' : '⏳'}
//                   <span className="text-sm">Pre Assessment</span>
//                 </div>
//                 <div className={`flex items-center gap-2 ${currentModuleProgress?.videoWatched ? 'text-green-600' : 'text-gray-500'}`}>
//                   {currentModuleProgress?.videoWatched ? '✅' : '⏳'}
//                   <span className="text-sm">Video Content</span>
//                 </div>
//                 <div className={`flex items-center gap-2 ${currentModuleProgress?.postAssessmentCompleted ? 'text-green-600' : 'text-gray-500'}`}>
//                   {currentModuleProgress?.postAssessmentCompleted ? '✅' : '⏳'}
//                   <span className="text-sm">Post Assessment</span>
//                 </div>
//               </div>
//               <div className="mt-3">
//                 <div className="flex justify-between text-xs text-gray-600 mb-1">
//                   <span>Overall Progress</span>
//                   <span>{courseProgress.completionPercentage}%</span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2">
//                   <div 
//                     className="bg-blue-600 h-2 rounded-full transition-all duration-300"
//                     style={{ width: `${courseProgress.completionPercentage}%` }}
//                   ></div>
//                 </div>
//               </div>
//               {isCurrentCourseCompleted() && (
//                 <div className="mt-3 p-2 bg-green-100 rounded text-green-800 text-sm font-medium">
//                   🎉 Course Completed! Next course is now unlocked.
//                 </div>
//               )}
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
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">PRE ASSESSMENT</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">STATUS</div>
//               </div>

//               <div className="sm:hidden px-4 py-3 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">PRE ASSESSMENT</div>
//               </div>

//               <div className="border border-blue-300 bg-white p-4">
//                 <div className="flex items-start gap-3 mb-4">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Pre-Assessment Quiz: {currentCourse.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                     <div className="mt-2 text-sm">
//                       <span className="text-gray-600">Status: </span>
//                       {currentModuleProgress?.preAssessmentCompleted ? (
//                         <span className="text-green-600 font-semibold">✅ Completed</span>
//                       ) : (
//                         <span className="text-gray-400">Not Started</span>
//                       )}
//                     </div>
//                     {!courseProgress.isAccessible && (
//                       <div className="mt-2 text-xs text-red-600">
//                         🔒 Complete previous course to unlock
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col sm:flex-row justify-center mt-8 gap-3 sm:gap-4">
//               <button
//                 onClick={() => router.push(`/test-module/content/pre-assessment/${courseId}`)}
//                 disabled={!courseProgress.isAccessible}
//                 className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
//                   courseProgress.isAccessible
//                     ? 'bg-blue-500 hover:bg-blue-600 text-white'
//                     : 'bg-gray-400 text-white cursor-not-allowed'
//                 }`}
//               >
//                 {currentModuleProgress?.preAssessmentCompleted ? 'RETAKE QUIZ' : 'START QUIZ'}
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
//                       {mockContent?.videoDuration}
//                     </span>
//                     <div className="flex items-center gap-2">
//                       <span className={`w-3 h-3 rounded-full ${currentModuleProgress?.videoWatched ? 'bg-green-500' : 'bg-gray-300'}`}></span>
//                       <span className="text-xs text-gray-600">
//                         {currentModuleProgress?.videoWatched ? 'Watched' : 'Not Watched'}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//                 {!courseProgress.isAccessible && (
//                   <div className="mt-2 text-xs text-red-600">
//                     🔒 Complete previous course to unlock
//                   </div>
//                 )}
//               </div>

//               {courseProgress.isAccessible && (
//                 <>
//                   <div className="rounded-xl overflow-hidden mb-6">
//                     <video
//                       controls
//                       className="w-full sm:w-4/5 h-auto sm:h-2/3 rounded-xl mx-auto"
//                       poster="https://dummyimage.com/800x450/ccc/000&text=Video+Thumbnail"
//                     >
//                       <source 
//                         src={mockContent?.videoUrl} 
//                         type="video/mp4" 
//                       />
//                       Your browser does not support the video tag.
//                     </video>
//                   </div>

//                   <div className="bg-orange-100 p-4 sm:p-6 rounded-lg text-sm text-gray-800 mb-4">
//                     Welcome to your Guided Project for {currentCourse.title}. In this video content, 
//                     you'll learn step-by-step through practical examples. Have a question or want to 
//                     discuss your course content with peers, checkout our community discussion forums.
//                   </div>

//                   <div className="flex justify-center">
//                     <button
//                       className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2
//                         ${currentModuleProgress?.videoWatched
//                           ? 'bg-green-500 hover:bg-green-600 text-white' 
//                           : 'bg-gray-500 hover:bg-gray-600 text-white'
//                         }`}
//                     >
//                       {currentModuleProgress?.videoWatched ? (
//                         <>
//                           <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//                             <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                           </svg>
//                           Watched
//                         </>
//                       ) : (
//                         <>
//                           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
//                           </svg>
//                           Mark as Watched
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </>
//               )}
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
//               <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 border-b border-gray-200">
//                 <div className="font-semibold text-gray-800 text-sm">POST ASSESSMENT</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">STATUS</div>
//                 <div className="font-semibold text-gray-800 text-sm text-center">GRADE</div>
//               </div>

//               <div className="border border-blue-300 bg-white p-4">
//                 <div className="flex items-start gap-3 mb-4">
//                   <div className="w-5 h-5 mt-1 flex-shrink-0">
//                     <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="font-medium text-gray-800 text-sm mb-1">
//                       Post-Assessment Quiz: {currentCourse.title}
//                     </h3>
//                     <p className="text-xs text-blue-600">Graded Assignment</p>
//                     <div className="mt-2 text-sm">
//                       <span className="text-gray-600">Status: </span>
//                       {currentModuleProgress?.postAssessmentCompleted ? (
//                         <span className="text-green-600 font-semibold">✅ Completed</span>
//                       ) : (
//                         <span className="text-gray-400">Not Started</span>
//                       )}
//                     </div>
//                     {!courseProgress.isAccessible && (
//                       <div className="mt-2 text-xs text-red-600">
//                         🔒 Complete previous course to unlock
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-center mt-8 px-4">
//               <button
//                 onClick={() => router.push(`/test-module/content/post-assessment/${courseId}`)}
//                 disabled={!courseProgress.isAccessible}
//                 className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
//                   courseProgress.isAccessible
//                     ? 'bg-green-500 text-white hover:bg-green-600'
//                     : 'bg-gray-400 text-white cursor-not-allowed'
//                 }`}
//               >
//                 {currentModuleProgress?.postAssessmentCompleted ? 'RETAKE QUIZ' : 'START QUIZ'}
//               </button>
//             </div>
            
//             {!courseProgress.isAccessible && (
//               <div className="text-center mt-4">
//                 <p className="text-sm text-gray-600">
//                   Complete the previous course to unlock this assessment.
//                 </p>
//               </div>
//             )}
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

//   // Show sync error if exists
//   if (syncError) {
//     return (
//       <div className="min-h-screen bg-white flex items-center justify-center">
//         <div className="max-w-md mx-auto text-center p-6">
//           <h2 className="text-2xl font-bold text-red-600 mb-4">Sync Error</h2>
//           <p className="text-gray-600 mb-4">{syncError}</p>
//           <button
//             onClick={() => window.location.reload()}
//             className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // Show sign-in message if not authenticated
//   if (isLoaded && !isSignedIn) {
//     return (
//       <div className="min-h-screen bg-white flex items-center justify-center">
//         <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-md">
//           <svg className="w-16 h-16 text-blue-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
//             <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
//           </svg>
//           <h1 className="text-2xl font-bold text-gray-800 mb-4">Sign In Required</h1>
//           <p className="text-gray-600 mb-6">
//             Please sign in to access courses and track your progress.
//           </p>
//           <button
//             onClick={() => router.push('/sign-in')}
//             className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
//           >
//             Sign In
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // Show loading while Clerk loads or syncing
//   if (!isLoaded || (isSignedIn && !isSynced)) {
//     return (
//       <div className="min-h-screen bg-white">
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
        
//         {/* Show sync status */}
//         {isSignedIn && !isSynced && (
//           <div className="p-4 text-center">
//             <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 inline-block">
//               <div className="flex items-center gap-2">
//                 <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-600"></div>
//                 <span className="text-yellow-800 font-medium">Syncing your account...</span>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     );
//   }

//   // Loading state
//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-white">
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

//         <div className="flex">
//           <div className="hidden md:block w-48 bg-white shadow-sm border-r min-h-screen">
//             <div className="p-4 space-y-2">
//               {Array.from({ length: 4 }).map((_, i) => (
//                 <div key={`loading-${i}`} className="h-10 bg-gray-200 rounded animate-pulse"></div>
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
//       <div className="min-h-screen bg-white flex items-center justify-center">
//         <div className="max-w-md mx-auto text-center p-6">
//           <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Course</h2>
//           <p className="text-gray-600 mb-4">{error}</p>
//           <div className="space-y-2">
//             <button
//               onClick={() => fetchCourseData(courseId)}
//               className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors mr-2"
//             >
//               Try Again
//             </button>
//             <button
//               onClick={handleBackToModules}
//               className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
//             >
//               Back to Courses
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!currentCourse || !courseProgress) {
//     return (
//       <div className="min-h-screen bg-white flex items-center justify-center">
//         <div className="text-center">
//           <p className="text-gray-600">Course not found</p>
//           <button
//             onClick={handleBackToModules}
//             className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
//           >
//             Back to Courses
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div key={courseId} className="min-h-screen bg-white my-18">
//       {/* Backend Integration Banner */}
//       <div className="bg-green-100 border-b border-green-200 px-4 py-2 text-center">
//         <p className="text-green-800 text-xs sm:text-sm">
//           ✅ <strong>BACKEND INTEGRATED</strong> - Progress synced with database. Sequential access enabled.
//           <button 
//             onClick={handleBackToModules}
//             className="ml-2 text-blue-600 hover:text-blue-800 underline"
//           >
//             Back to Courses
//           </button>
//         </p>
//       </div>

//       {/* Header with gradient background */}
//       <div className="bg-gradient-to-r from-blue-500 to-white text-white">
//         <div className="px-4 sm:px-8 py-4">
//           <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm mb-2">
//             <span className="bg-orange-500 px-2 py-1 rounded text-xs font-medium w-fit">
//               {currentCourse.category?.toUpperCase()}
//             </span>
//             <span className="text-blue-100">by {currentCourse.instructor}</span>
//             {courseProgress.status === 'completed' && (
//               <span className="bg-green-500 px-2 py-1 rounded text-xs font-medium w-fit">
//                 ✅ COMPLETED
//               </span>
//             )}
//             {courseProgress.isEnrolled && (
//               <span className="bg-blue-500 px-2 py-1 rounded text-xs font-medium w-fit">
//                 📚 ENROLLED
//               </span>
//             )}
//           </div>
//           <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 break-words">
//             {currentCourse.title.toUpperCase()}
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
//               <h2 className="text-lg font-bold text-orange-500">COURSE {currentCourse.orderNumber}</h2>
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

//           {/* Desktop Header */}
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
//                 <h2 className="text-lg font-bold text-orange-500">COURSE {currentCourse.orderNumber}</h2>
//               </button>
//             </div>
//           </div>

//           {/* Course List */}
//           {isModuleDropdownOpen && (
//             <div className="px-4 pb-4">
//               <div className="bg-orange-50 rounded-lg overflow-hidden">
//                 {allCourses.map((course) => {
//                   const status = getCourseStatus(course);
//                   return (
//                     <button
//                       key={course._id}
//                       onClick={() => handleCourseSelect(course)}
//                       disabled={!course.isAccessible}
//                       className={`w-full text-left px-4 py-3 text-sm border-b border-orange-100 last:border-b-0 transition-colors flex items-center justify-between ${
//                         courseId === course._id
//                           ? 'bg-orange-200 text-gray-900 font-semibold'
//                           : course.isAccessible
//                           ? 'text-gray-700 hover:bg-orange-100'
//                           : 'text-gray-400 cursor-not-allowed'
//                       }`}
//                     >
//                       <span className="truncate">Course {course.orderNumber}</span>
//                       <span className={status.color}>{status.icon}</span>
//                     </button>
//                   );
//                 })}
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



'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation';
import { useUser, useAuth } from '@clerk/nextjs';
import Link from 'next/link';
import Image from 'next/image';
import axios from 'axios';

// Define the course interface
interface Course {
  status: string;
  _id: string;
  id: string;
  title: string;
  description: string;
  orderNumber: number;
  image?: string;
  prerequisiteCourseId?: string;
  prerequisiteTitle?: string;
  category?: string;
  instructor?: string;
  duration?: string;
  videoCount?: number;
  quizCount?: number;
  isAccessible?: boolean;
}

// Course progress interface
interface CourseProgress {
  courseId: string;
  title: string;
  description: string;
  orderNumber: number;
  image?: string;
  isEnrolled: boolean;
  isAccessible: boolean;
  status: string;
  completionPercentage: number;
}

// ✅ NEW: Content interfaces based on your backend
interface Content {
  _id: string;
  courseId: string;
  type: 'overview' | 'pre_assessment' | 'video' | 'post_assessment';
  title: string;
  description?: string;
  orderNumber: number;
  contentUrl?: string;
  passingScore?: number;
  isRequired: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ContentProgress {
  userId: string;
  contentId: string;
  status: 'not_started' | 'in_progress' | 'completed';
  score?: number;
  attemptCount: number;
  videoWatchTime?: number;
  completedAt?: string;
}

interface ContentWithProgress {
  content: Content;
  userProgress: ContentProgress;
  navigation: {
    previous: { id: string; title: string; type: string } | null;
    next: { id: string; title: string; type: string } | null;
  };
  course: {
    id: string;
    title: string;
    orderNumber: number;
  };
  isAccessible: boolean;
}

interface ModulePreviewPageProps {
  params?: { id?: string };
}

export default function ModulePreviewPage({ params }: ModulePreviewPageProps) {
  const router = useRouter();
  const { user, isLoaded, isSignedIn } = useUser();
  const { getToken } = useAuth();
  const routeParams = useParams();
  
  // Get course ID from URL params
  const paramId = params?.id || routeParams?.id || '1';
  const courseId = paramId as string;
  
  // State management
  const [selectedField, setSelectedField] = useState('overview');
  const [currentCourse, setCurrentCourse] = useState<Course | null>(null);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isModuleDropdownOpen, setIsModuleDropdownOpen] = useState(false);
  const [isSynced, setIsSynced] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  
  // ✅ NEW: Content-specific state
  const [courseContents, setCourseContents] = useState<Content[]>([]);
  const [currentContentData, setCurrentContentData] = useState<ContentWithProgress | null>(null);
  const [contentLoading, setContentLoading] = useState(false);
  const [courseProgress, setCourseProgress] = useState<CourseProgress | null>(null);

  // ✅ USER SYNC LOGIC - Same as before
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
        
        const response = await axios.post('http://localhost:5000/api/users/sync', {
          clerkId: user.id,
          name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'New User',
          email: user.primaryEmailAddress?.emailAddress || `${user.id}@temp.com`
        }, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        console.log('✅ User synced to database:', response.data);
        setIsSynced(true);
        
        sessionStorage.setItem(`userSynced_${user.id}`, 'true');
        
      } catch (error: any) {
        console.error('❌ Failed to sync user:', error.response?.data || error.message);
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

  // ✅ NEW: Fetch course contents from backend
  const fetchCourseContents = async (courseId: string) => {
    try {
      const token = await getToken();
      if (!token) {
        setError('Authentication failed. Please sign in again.');
        return;
      }

      // ✅ Using your backend endpoint to get contents by course
      const response = await axios.get(`http://localhost:5000/api/courses/${courseId}/content`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.data && response.data.contents) {
        setCourseContents(response.data.contents);
        return response.data.contents;
      }
    } catch (error: any) {
      console.error('Error fetching course contents:', error);
      // If no contents exist, create default ones
      if (error.response?.status === 404) {
        await createDefaultContents(courseId);
      }
    }
    return [];
  };

  // ✅ NEW: Create default contents if none exist
  const createDefaultContents = async (courseId: string) => {
    try {
      const token = await getToken();
      if (!token) return;

      const defaultContents = [
        { type: 'overview', title: 'Course Overview', orderNumber: 1 },
        { type: 'pre_assessment', title: 'Pre-Assessment', orderNumber: 2 },
        { type: 'video', title: 'Video Content', orderNumber: 3 },
        { type: 'post_assessment', title: 'Post-Assessment', orderNumber: 4 }
      ];

      const createPromises = defaultContents.map(content =>
        axios.post(`http://localhost:5000/api/content`, {
          courseId,
          ...content,
          description: `${content.title} for this course`,
          isRequired: true
        }, {
          headers: { 'Authorization': `Bearer ${token}` }
        })
      );

      await Promise.all(createPromises);
      
      // Fetch contents again after creation
      await fetchCourseContents(courseId);
      
    } catch (error) {
      console.error('Error creating default contents:', error);
    }
  };

  // ✅ NEW: Fetch specific content with progress
  const fetchContentWithProgress = async (contentId: string) => {
    try {
      setContentLoading(true);
      const token = await getToken();
      if (!token) {
        setError('Authentication failed. Please sign in again.');
        return;
      }

      // ✅ Using your backend endpoint to get content with progress
      const response = await axios.get(`http://localhost:5000/api/courses/${courseId}/content/${contentId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.data) {
        setCurrentContentData(response.data);
        return response.data;
      }
    } catch (error: any) {
      console.error('Error fetching content with progress:', error);
      if (error.response?.status === 403) {
        setError('Content not accessible. Complete previous content first.');
      } else if (error.response?.status === 404) {
        setError('Content not found');
      } else {
        setError('Failed to load content. Please try again.');
      }
    } finally {
      setContentLoading(false);
    }
    return null;
  };

  // ✅ UPDATED: Fetch course data
  const fetchCourseData = async (courseId: string) => {
    try {
      setIsLoading(true);
      setError(null);

      if (!user || !isSynced) {
        console.log('Waiting for user sync to complete...');
        return;
      }

      const token = await getToken();
      if (!token) {
        setError('Authentication failed. Please sign in again.');
        return;
      }

      const authHeaders = {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      };

      // Fetch courses
      const coursesResponse = await axios.get('http://localhost:5000/api/courses/', {
        headers: authHeaders
      });
      
      if (coursesResponse.data && coursesResponse.data.courses) {
        const coursesData = coursesResponse.data.courses.map((course: any) => ({
          _id: course.courseId,
          id: course.courseId,
          title: course.title,
          description: course.description,
          orderNumber: course.orderNumber,
          image: course.image || null,
          category: course.category || 'General',
          instructor: course.instructor || 'Course Instructor',
          duration: course.duration || '2 Weeks',
          videoCount: 6,
          quizCount: 2,
          isAccessible: course.isAccessible,
          isEnrolled: course.isEnrolled,
          status: course.status,
          completionPercentage: course.completionPercentage
        }));
        
        setAllCourses(coursesData);
        
        // Find current course
        const course = coursesData.find((c: Course) => c._id === courseId);
        if (course) {
          setCurrentCourse(course);
          
          // Set course progress
          const currentCourseData = coursesResponse.data.courses.find((c: any) => c.courseId === courseId);
          if (currentCourseData) {
            setCourseProgress(currentCourseData);
          }

          // ✅ NEW: Fetch course contents
          await fetchCourseContents(courseId);
          
        } else {
          setError('Course not found');
          return;
        }
      }

    } catch (err: any) {
      console.error('Error fetching course data:', err);
      if (err.response?.status === 403) {
        setError('You do not have access to this course.');
      } else if (err.response?.status === 401) {
        setError('Please sign in to access this course');
      } else if (err.response?.status === 404) {
        setError('Course not found');
      } else {
        setError('Failed to load course data. Please try again later.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ NEW: Fetch content when selectedField changes
  useEffect(() => {
    if (!courseId || !courseContents.length || !selectedField) return;

    const contentTypeMap: Record<string, string> = {
      'overview': 'overview',
      'pre-assess': 'pre_assessment',
      'video': 'video',
      'post-assess': 'post_assessment'
    };

    const contentType = contentTypeMap[selectedField];
    const content = courseContents.find(c => c.type === contentType);
    
    if (content) {
      fetchContentWithProgress(content._id);
    }
  }, [selectedField, courseContents, courseId]);

  // Load course data when courseId changes and user is synced
  useEffect(() => {
    if (isLoaded && isSignedIn && user && isSynced && courseId) {
      fetchCourseData(courseId);
      setSelectedField('overview');
    } else if (isLoaded && !isSignedIn) {
      setError('Please sign in to access courses');
      setIsLoading(false);
    }
  }, [courseId, isLoaded, isSignedIn, user, isSynced]);

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: '📋' },
    { id: 'pre-assess', label: 'Pre Assessment', icon: '📝' },
    { id: 'video', label: 'Video', icon: '🎥' },
    { id: 'post-assess', label: 'Post Assessment', icon: '✅' }
  ];

  // Check if a course is accessible
  const isCourseAccessible = (course: Course) => {
    return course.isAccessible || course.orderNumber === 1;
  };

  // Get course status for display
  const getCourseStatus = (course: Course) => {
    if (course.status === 'completed') {
      return { icon: '✅', color: 'text-green-500' };
    } else if (course._id === courseId) {
      return { icon: '▶️', color: 'text-blue-500' };
    } else if (course.isAccessible) {
      return { icon: '🔓', color: 'text-gray-500' };
    } else {
      return { icon: '🔒', color: 'text-gray-400' };
    }
  };

  // Handle course selection
  const handleCourseSelect = (course: Course) => {
    if (isCourseAccessible(course)) {
      router.push(`/test-module/content/${course._id}`);
    }
  };

  // Handle sidebar item click
  const handleSidebarItemClick = (itemId: string) => {
    setSelectedField(itemId);
    setIsSidebarOpen(false);
  };

  // Handle back to modules
  const handleBackToModules = () => {
    router.push('/test-module');
  };

  // ✅ NEW: Enhanced content rendering with backend data
  const renderContent = () => {
    if (!currentCourse || !courseProgress) return null;
    
    if (contentLoading) {
      return (
        <div className="p-8 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading content...</p>
        </div>
      );
    }

    const currentContent = currentContentData?.content;
    const userProgress = currentContentData?.userProgress;
    
    switch (selectedField) {
      case 'overview':
        return (
          <div className="p-4 sm:p-8 max-w-5xl mx-auto">
            <div className="bg-orange-100 rounded-lg p-6 sm:p-12 mb-6">
              <p className="text-black text-sm sm:text-md leading-relaxed mb-4">
                {currentContent?.description || `This comprehensive ${currentCourse.title} course will teach you everything you need to know. From basic concepts to advanced techniques, you'll learn through practical examples and real-world projects.`}
              </p>
              <div className="mt-6 space-y-2">
                <p className="text-sm text-gray-600">
                  <strong>Instructor:</strong> {currentCourse.instructor}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Category:</strong> {currentCourse.category}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Duration:</strong> {currentCourse.duration}
                </p>
              </div>
            </div>

            {/* ✅ NEW: Real progress from backend */}
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Course Progress (Backend Synced)</h3>
              <div className="space-y-2">
                {courseContents.map((content) => {
                  const isCompleted = content.type === userProgress?.contentId ? 
                    userProgress.status === 'completed' : false;
                  
                  return (
                    <div key={content._id} className={`flex items-center gap-2 ${
                      isCompleted ? 'text-green-600' : 'text-gray-500'
                    }`}>
                      {isCompleted ? '✅' : '⏳'}
                      <span className="text-sm">{content.title}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>Overall Progress</span>
                  <span>{courseProgress.completionPercentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${courseProgress.completionPercentage}%` }}
                  ></div>
                </div>
              </div>
              {courseProgress.status === 'completed' && (
                <div className="mt-3 p-2 bg-green-100 rounded text-green-800 text-sm font-medium">
                  🎉 Course Completed! Next course is now unlocked.
                </div>
              )}
            </div>

            <div className="flex justify-center">
              <button
                onClick={() => setSelectedField('pre-assess')}
                className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Next Page
              </button>
            </div>
          </div>
        );

      case 'pre-assess':
      case 'post-assess':
        const isPreAssessment = selectedField === 'pre-assess';
        const assessmentTitle = isPreAssessment ? 'PRE ASSESSMENT' : 'POST ASSESSMENT';
        
        return (
          <div className="p-4 sm:p-8 max-w-5xl mx-auto">
            <div className="bg-orange-100 rounded-t-lg overflow-hidden">
              <div className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 border-b border-gray-200">
                <div className="font-semibold text-gray-800 text-sm">{assessmentTitle}</div>
                <div className="font-semibold text-gray-800 text-sm text-center">STATUS</div>
                <div className="font-semibold text-gray-800 text-sm text-center">GRADE</div>
              </div>

              <div className="border border-blue-300 bg-white p-4">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-5 h-5 mt-1 flex-shrink-0">
                    <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-800 text-sm mb-1">
                      {currentContent?.title || `${assessmentTitle}: ${currentCourse.title}`}
                    </h3>
                    <p className="text-xs text-blue-600">Graded Assignment</p>
                    <div className="mt-2 text-sm">
                      <span className="text-gray-600">Status: </span>
                      {userProgress?.status === 'completed' ? (
                        <span className="text-green-600 font-semibold">✅ Completed</span>
                      ) : userProgress?.status === 'in_progress' ? (
                        <span className="text-yellow-600 font-semibold">🔄 In Progress</span>
                      ) : (
                        <span className="text-gray-400">Not Started</span>
                      )}
                    </div>
                    {userProgress?.score && (
                      <div className="mt-1 text-sm">
                        <span className="text-gray-600">Score: </span>
                        <span className={`font-semibold ${
                          userProgress.score >= (currentContent?.passingScore || 70) 
                            ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {userProgress.score}%
                        </span>
                      </div>
                    )}
                    {!currentContentData?.isAccessible && (
                      <div className="mt-2 text-xs text-red-600">
                        🔒 Complete previous content to unlock
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center mt-8 gap-3 sm:gap-4">
              <button
                onClick={() => router.push(`/test-module/content/${isPreAssessment ? 'pre-assessment' : 'post-assessment'}/${courseId}`)}
                disabled={!currentContentData?.isAccessible}
                className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentContentData?.isAccessible
                    ? 'bg-blue-500 hover:bg-blue-600 text-white'
                    : 'bg-gray-400 text-white cursor-not-allowed'
                }`}
              >
                {userProgress?.status === 'completed' ? 'RETAKE QUIZ' : 'START QUIZ'}
              </button>
              <button
                onClick={() => setSelectedField(isPreAssessment ? 'video' : 'overview')}
                className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                {isPreAssessment ? 'NEXT PAGE' : 'BACK TO OVERVIEW'}
              </button>
            </div>
          </div>
        );

      case 'video':
        return (
          <div className='mb-4 max-w-5xl mx-auto'>
            <div className="p-4 sm:p-6 rounded-lg max-w-4xl mx-auto my-4">
              <div className='bg-orange-100 p-3 sm:p-2 rounded-lg mb-4'>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <h3 className="text-sm sm:text-md font-semibold">
                    {currentContent?.title || 'Lessons With Video Content'}
                  </h3>
                  <div className="flex items-center gap-3">
                    <span className="text-sm sm:text-md text-black">45 Mins</span>
                    <div className="flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-full ${
                        userProgress?.status === 'completed' ? 'bg-green-500' : 'bg-gray-300'
                      }`}></span>
                      <span className="text-xs text-gray-600">
                        {userProgress?.status === 'completed' ? 'Watched' : 'Not Watched'}
                      </span>
                    </div>
                  </div>
                </div>
                {!currentContentData?.isAccessible && (
                  <div className="mt-2 text-xs text-red-600">
                    🔒 Complete previous content to unlock
                  </div>
                )}
              </div>

              {currentContentData?.isAccessible && (
                <>
                  <div className="rounded-xl overflow-hidden mb-6">
                    <video
                      controls
                      className="w-full sm:w-4/5 h-auto sm:h-2/3 rounded-xl mx-auto"
                      poster="https://dummyimage.com/800x450/ccc/000&text=Video+Thumbnail"
                    >
                      <source 
                        src={currentContent?.contentUrl || 'https://www.w3schools.com/html/mov_bbb.mp4'} 
                        type="video/mp4" 
                      />
                      Your browser does not support the video tag.
                    </video>
                  </div>

                  <div className="bg-orange-100 p-4 sm:p-6 rounded-lg text-sm text-gray-800 mb-4">
                    {currentContent?.description || `Welcome to your Guided Project for ${currentCourse.title}. In this video content, you'll learn step-by-step through practical examples.`}
                  </div>

                  <div className="flex justify-center">
                    <button
                      className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2
                        ${userProgress?.status === 'completed'
                          ? 'bg-green-500 hover:bg-green-600 text-white' 
                          : 'bg-gray-500 hover:bg-gray-600 text-white'
                        }`}
                    >
                      {userProgress?.status === 'completed' ? (
                        <>
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          Watched
                        </>
                      ) : (
                        <>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          Mark as Watched
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </div>
            <div className="flex justify-center px-4">
              <button
                onClick={() => setSelectedField('post-assess')}
                className="bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-600 px-4 sm:px-6 py-2 rounded-lg text-sm font-medium transition-colors mt-1"
              >
                NEXT PAGE
              </button>
            </div>
          </div>
        );

      default:
        return (
          <div className="p-6 text-center">
            <p className="text-gray-600">Select a section from the sidebar</p>
          </div>
        );
    }
  };

  // Show sync error if exists
  if (syncError) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="max-w-md mx-auto text-center p-6">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Sync Error</h2>
          <p className="text-gray-600 mb-4">{syncError}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Show sign-in message if not authenticated
  if (isLoaded && !isSignedIn) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-md">
          <svg className="w-16 h-16 text-blue-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Sign In Required</h1>
          <p className="text-gray-600 mb-6">
            Please sign in to access courses and track your progress.
          </p>
          <button
            onClick={() => router.push('/sign-in')}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  // Show loading while Clerk loads or syncing
  if (!isLoaded || (isSignedIn && !isSynced)) {
    return (
      <div className="min-h-screen bg-white">
        <div className="bg-gradient-to-r from-blue-500 to-white">
          <div className="px-4 sm:px-8 py-4">
            <div className="animate-pulse">
              <div className="h-6 bg-white/20 rounded w-32 mb-2"></div>
              <div className="h-6 sm:h-8 bg-white/30 rounded w-full sm:w-96 mb-3"></div>
              <div className="flex flex-wrap gap-2 sm:gap-4">
                <div className="h-4 bg-white/20 rounded w-20"></div>
                <div className="h-4 bg-white/20 rounded w-24"></div>
                <div className="h-4 bg-white/20 rounded w-20"></div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Show sync status */}
        {isSignedIn && !isSynced && (
          <div className="p-4 text-center">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 inline-block">
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-600"></div>
                <span className="text-yellow-800 font-medium">Syncing your account...</span>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="bg-gradient-to-r from-blue-500 to-white">
          <div className="px-4 sm:px-8 py-4">
            <div className="animate-pulse">
              <div className="h-6 bg-white/20 rounded w-32 mb-2"></div>
              <div className="h-6 sm:h-8 bg-white/30 rounded w-full sm:w-96 mb-3"></div>
              <div className="flex flex-wrap gap-2 sm:gap-4">
                <div className="h-4 bg-white/20 rounded w-20"></div>
                <div className="h-4 bg-white/20 rounded w-24"></div>
                <div className="h-4 bg-white/20 rounded w-20"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex">
          <div className="hidden md:block w-48 bg-white shadow-sm border-r min-h-screen">
            <div className="p-4 space-y-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={`loading-${i}`} className="h-10 bg-gray-200 rounded animate-pulse"></div>
              ))}
            </div>
          </div>
          <div className="flex-1 p-4 sm:p-8">
            <div className="max-w-4xl mx-auto space-y-4">
              <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="max-w-md mx-auto text-center p-6">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Course</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <div className="space-y-2">
            <button
              onClick={() => fetchCourseData(courseId)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors mr-2"
            >
              Try Again
            </button>
            <button
              onClick={handleBackToModules}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Back to Courses
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentCourse || !courseProgress) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Course not found</p>
          <button
            onClick={handleBackToModules}
            className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div key={courseId} className="min-h-screen bg-white my-18">
      {/* Backend Integration Banner */}
      <div className="bg-green-100 border-b border-green-200 px-4 py-2 text-center">
        <p className="text-green-800 text-xs sm:text-sm">
          ✅ <strong>BACKEND INTEGRATED</strong> - Content loaded from database with real progress tracking.
          <button 
            onClick={handleBackToModules}
            className="ml-2 text-blue-600 hover:text-blue-800 underline"
          >
            Back to Courses
          </button>
        </p>
      </div>

      {/* Header with gradient background */}
      <div className="bg-gradient-to-r from-blue-500 to-white text-white">
        <div className="px-4 sm:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm mb-2">
            <span className="bg-orange-500 px-2 py-1 rounded text-xs font-medium w-fit">
              {currentCourse.category?.toUpperCase()}
            </span>
            <span className="text-blue-100">by {currentCourse.instructor}</span>
            {courseProgress.status === 'completed' && (
              <span className="bg-green-500 px-2 py-1 rounded text-xs font-medium w-fit">
                ✅ COMPLETED
              </span>
            )}
            {courseProgress.isEnrolled && (
              <span className="bg-blue-500 px-2 py-1 rounded text-xs font-medium w-fit">
                📚 ENROLLED
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 break-words">
            {currentCourse.title.toUpperCase()}
          </h1>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden px-4 pb-4">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            Menu
          </button>
        </div>
      </div>

      <div className="flex relative">
        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div 
            className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-20"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div className={`
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:translate-x-0 transition-transform duration-300 ease-in-out
          fixed md:static top-0 left-0 z-30 md:z-auto
          w-64 md:w-48 bg-white shadow-lg md:shadow-sm border-r border-gray-200 min-h-screen
        `}>
          {/* Mobile Close Button */}
          <div className="md:hidden flex justify-between items-center p-4 border-b border-gray-200">
            <button
              onClick={() => setIsModuleDropdownOpen(!isModuleDropdownOpen)}
              className="flex items-center gap-2 hover:bg-orange-50 p-2 rounded-lg transition-colors"
            >
              <svg 
                className={`w-5 h-5 text-orange-500 transition-transform ${
                  isModuleDropdownOpen ? 'rotate-180' : ''
                }`} 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
              </svg>
              <h2 className="text-lg font-bold text-orange-500">COURSE {currentCourse.orderNumber}</h2>
            </button>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Desktop Header */}
          <div className="hidden md:block p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <button
                onClick={() => setIsModuleDropdownOpen(!isModuleDropdownOpen)}
                className="flex items-center gap-2 hover:bg-orange-50 p-2 rounded-lg transition-colors"
              >
                <svg 
                  className={`w-6 h-6 text-orange-500 transition-transform ${
                    isModuleDropdownOpen ? 'rotate-180' : ''
                  }`} 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
                </svg>
                <h2 className="text-lg font-bold text-orange-500">COURSE {currentCourse.orderNumber}</h2>
              </button>
            </div>
          </div>

          {/* Course List */}
          {isModuleDropdownOpen && (
            <div className="px-4 pb-4">
              <div className="bg-orange-50 rounded-lg overflow-hidden">
                {allCourses.map((course) => {
                  const status = getCourseStatus(course);
                  return (
                    <button
                      key={course._id}
                      onClick={() => handleCourseSelect(course)}
                      disabled={!course.isAccessible}
                      className={`w-full text-left px-4 py-3 text-sm border-b border-orange-100 last:border-b-0 transition-colors flex items-center justify-between ${
                        courseId === course._id
                          ? 'bg-orange-200 text-gray-900 font-semibold'
                          : course.isAccessible
                          ? 'text-gray-700 hover:bg-orange-100'
                          : 'text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <span className="truncate">Course {course.orderNumber}</span>
                      <span className={status.color}>{status.icon}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <nav className="py-2 mx-4">
            <ul className="space-y-1">
              {sidebarItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleSidebarItemClick(item.id)}
                    className={`w-full flex items-center justify-center px-4 py-3 md:py-2 text-sm rounded-lg transition-colors duration-200
                      ${selectedField === item.id
                        ? 'bg-[#E8EBF9] text-[#0072CE] font-semibold'
                        : 'text-gray-700 hover:bg-gray-50'
                      }`}
                  >
                    <span className="font-medium text-center">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 pt-4 sm:pt-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}