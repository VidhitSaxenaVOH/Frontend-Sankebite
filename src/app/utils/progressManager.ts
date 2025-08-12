// // Updated progress management utilities to sync with backend
// import { useState, useEffect, useCallback } from 'react';
// import { useRouter } from 'next/navigation';
// import { useAuth } from '@clerk/nextjs';
// import Link from 'next/link';
// import Image from 'next/image';
// import axios from 'axios';
// interface ContentProgress {
//   contentId: string;
//   type: 'overview' | 'pre_assessment' | 'video' | 'post_assessment';
//   title: string;
//   description?: string;
//   orderNumber: number;
//   isAccessible: boolean;
//   status: 'not_started' | 'in_progress' | 'completed';
//   score?: number;
//   completedAt?: string;
//   videoWatchTime?: number;
// }

// interface CourseProgress {
//   courseId: string;
//   enrollment: any;
//   contents: ContentProgress[];
// }

// interface ModuleProgress {
//   preAssessmentCompleted: boolean;
//   videoWatched: boolean;
//   postAssessmentCompleted: boolean;
//   isCompleted: boolean;
//   preAssessmentScore?: number;
//   postAssessmentScore?: number;
// }

// type ProgressRecord = Record<string, ModuleProgress>;

// // Enhanced Progress Manager with Backend Integration
// class ProgressManager {
//   private userId: string | null;
//   private getToken: () => Promise<string>;

//   constructor(userId: string | null, getToken: () => Promise<string>) {
//     this.userId = userId;
//     this.getToken = getToken;
//   }

//   // Get course progress from backend
//   async getCourseProgress(courseId: string): Promise<CourseProgress | null> {
//     if (!this.userId) return null;

//     try {
//       const token = await this.getToken();
//       const response = await axios.get(`http://localhost:5000/api/progress/course/${courseId}`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });

//       return response.data;
//     } catch (error) {
//       console.error('Failed to get course progress from backend:', error);
//       return null;
//     }
//   }

//   // Convert backend progress to frontend format
//   private convertBackendToFrontendProgress(courseProgressList: CourseProgress[]): ProgressRecord {
//     const frontendProgress: ProgressRecord = {};

//     courseProgressList.forEach(courseProgress => {
//       const { courseId, contents } = courseProgress;
      
//       const preAssessment = contents.find(c => c.type === 'pre_assessment');
//       const video = contents.find(c => c.type === 'video');
//       const postAssessment = contents.find(c => c.type === 'post_assessment');

//       frontendProgress[courseId] = {
//         preAssessmentCompleted: preAssessment?.status === 'completed' || false,
//         videoWatched: video?.status === 'completed' || false,
//         postAssessmentCompleted: postAssessment?.status === 'completed' || false,
//         isCompleted: contents.every(c => c.status === 'completed'),
//         preAssessmentScore: preAssessment?.score,
//         postAssessmentScore: postAssessment?.score
//       };
//     });

//     return frontendProgress;
//   }

//   // Get all user progress (for multiple courses)
//   async getAllProgress(): Promise<ProgressRecord> {
//     if (!this.userId) return {};

//     try {
//       // Get all enrolled courses and their progress
//       const token = await this.getToken();
//       const response = await axios.get('http://localhost:5000/api/courses', {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });

//       const courses = response.data.courses || [];
//       const courseProgressPromises = courses.map((course: any) => 
//         this.getCourseProgress(course._id)
//       );

//       const courseProgressList = await Promise.all(courseProgressPromises);
//       const validProgressList = courseProgressList.filter(p => p !== null) as CourseProgress[];
      
//       const frontendProgress = this.convertBackendToFrontendProgress(validProgressList);
      
//       // Update localStorage as cache
//       this.setLocalStorageProgress(frontendProgress);
      
//       return frontendProgress;
//     } catch (error) {
//       console.error('Failed to get all progress from backend:', error);
//       // Fallback to localStorage
//       return this.getLocalStorageProgress();
//     }
//   }

//   // Start content (notify backend that user has started content)
//   async startContent(contentId: string): Promise<void> {
//     if (!this.userId) return;

//     try {
//       const token = await this.getToken();
//       await axios.post(`http://localhost:5000/api/progress/content/${contentId}/start`, {}, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });
//     } catch (error) {
//       console.error('Failed to start content in backend:', error);
//     }
//   }

//   // Mark content as completed in backend
//   async markContentComplete(contentId: string, videoWatchTime?: number): Promise<void> {
//     if (!this.userId) return;

//     try {
//       const token = await this.getToken();
//       const payload: any = {};
      
//       if (videoWatchTime !== undefined) {
//         payload.videoWatchTime = videoWatchTime;
//       }

//       await axios.post(`http://localhost:5000/api/progress/content/${contentId}/complete`, payload, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });

//       console.log(`Content ${contentId} marked as completed in backend`);
//     } catch (error) {
//       console.error('Failed to mark content complete in backend:', error);
//       throw error; // Re-throw to handle in UI
//     }
//   }

//   // Update specific course progress and sync with backend
//   async updateCourseProgress(
//     courseId: string, 
//     updates: Partial<ModuleProgress>
//   ): Promise<void> {
//     if (!this.userId) return;

//     // First, update localStorage for immediate UI response
//     const currentProgress = this.getLocalStorageProgress();
//     const updatedProgress = {
//       ...currentProgress,
//       [courseId]: {
//         ...currentProgress[courseId],
//         ...updates
//       }
//     };

//     // Check if course is complete
//     const courseData = updatedProgress[courseId];
//     if (courseData) {
//       updatedProgress[courseId].isCompleted = 
//         courseData.preAssessmentCompleted && 
//         courseData.videoWatched && 
//         courseData.postAssessmentCompleted;
//     }

//     this.setLocalStorageProgress(updatedProgress);

//     // Dispatch immediate update event
//     window.dispatchEvent(new CustomEvent('moduleProgressUpdate', { 
//       detail: { progress: updatedProgress, userId: this.userId }
//     }));

//     // Note: Backend sync happens through specific endpoints (markContentComplete, assessment submissions)
//     // This method is mainly for local state management and UI updates
//   }

//   // Private localStorage methods for caching/offline support
//   private getLocalStorageProgress(): ProgressRecord {
//     if (typeof window !== 'undefined' && this.userId) {
//       try {
//         const stored = localStorage.getItem(`moduleProgress_${this.userId}`);
//         return stored ? JSON.parse(stored) : {};
//       } catch (error) {
//         console.error('Error loading progress from localStorage:', error);
//         return {};
//       }
//     }
//     return {};
//   }

//   private setLocalStorageProgress(progress: ProgressRecord): void {
//     if (typeof window !== 'undefined' && this.userId) {
//       try {
//         localStorage.setItem(`moduleProgress_${this.userId}`, JSON.stringify(progress));
//       } catch (error) {
//         console.error('Error saving progress to localStorage:', error);
//       }
//     }
//   }
// }

// // Hook for using progress manager
// export function useProgressManager() {
//   const { userId, getToken } = useAuth();
//   const [progressManager, setProgressManager] = useState<ProgressManager | null>(null);

//   useEffect(() => {
//     if (userId && getToken) {
//       // Ensure getToken always returns a string promise, even if it's null from Clerk
//       // This cast is safe because we expect a token to be present if userId exists for authenticated calls
//       // Alternatively, handle null token explicitly in ProgressManager methods
//       setProgressManager(new ProgressManager(userId, getToken));
//     }
//   }, [userId, getToken]);

//   return progressManager;
// }

// // Custom hook for course progress
// export function useCourseProgress(courseId: string) {
//   const progressManager = useProgressManager();
//   const [courseProgress, setCourseProgress] = useState<CourseProgress | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const refreshProgress = useCallback(async () => {
//     if (!progressManager || !courseId) return;

//     try {
//       setLoading(true);
//       setError(null);
//       const progress = await progressManager.getCourseProgress(courseId);
//       setCourseProgress(progress);
//     } catch (err) {
//       console.error('Error loading course progress:', err);
//       setError('Failed to load progress');
//     } finally {
//       setLoading(false);
//     }
//   }, [progressManager, courseId]);

//   useEffect(() => {
//     refreshProgress();
//   }, [refreshProgress]);

//   return { courseProgress, loading, error, refreshProgress };
// }

// // Export the classes and utilities
// export { ProgressManager, type ContentProgress, type CourseProgress, type ModuleProgress, type ProgressRecord };



// utils/progressManager.ts
// import { useState, useEffect, useCallback } from 'react';
// import { useAuth } from '@clerk/nextjs';
// import axios from 'axios';

// // TypeScript interfaces
// export interface ContentProgress {
//   contentId: string;
//   type: 'overview' | 'pre_assessment' | 'video' | 'post_assessment';
//   title: string;
//   description?: string;
//   orderNumber: number;
//   isAccessible: boolean;
//   status: 'not_started' | 'in_progress' | 'completed';
//   score?: number;
//   completedAt?: string;
//   videoWatchTime?: number;
// }

// export interface CourseProgress {
//   courseId: string;
//   enrollment: any;
//   contents: ContentProgress[];
// }

// export interface ModuleProgress {
//   preAssessmentCompleted: boolean;
//   videoWatched: boolean;
//   postAssessmentCompleted: boolean;
//   isCompleted: boolean;
//   preAssessmentScore?: number;
//   postAssessmentScore?: number;
// }

// export type ProgressRecord = Record<string, ModuleProgress>;

// // Enhanced Progress Manager with Backend Integration
// export class ProgressManager {
//   private userId: string | null;
//   private getToken: () => Promise<string | null>;
//   private baseUrl: string;

//   constructor(userId: string | null, getToken: () => Promise<string | null>, baseUrl: string = 'http://localhost:5000') {
//     this.userId = userId;
//     this.getToken = getToken;
//     this.baseUrl = baseUrl;
//   }

//   // Helper method to get token and handle null case
//   private async getValidToken(): Promise<string> {
//     const token = await this.getToken();
//     if (!token) {
//       throw new Error('Authentication token is not available');
//     }
//     return token;
//   }

//   // Get course progress from backend
//   async getCourseProgress(courseId: string): Promise<CourseProgress | null> {
//     if (!this.userId) return null;

//     try {
//       const token = await this.getValidToken();
//       const response = await axios.get(`${this.baseUrl}/api/progress/course/${courseId}`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });

//       return response.data;
//     } catch (error) {
//       console.error('Failed to get course progress from backend:', error);
//       return null;
//     }
//   }

//   // Convert backend progress to frontend format
//   private convertBackendToFrontendProgress(courseProgressList: CourseProgress[]): ProgressRecord {
//     const frontendProgress: ProgressRecord = {};

//     courseProgressList.forEach(courseProgress => {
//       const { courseId, contents } = courseProgress;
      
//       const preAssessment = contents.find(c => c.type === 'pre_assessment');
//       const video = contents.find(c => c.type === 'video');
//       const postAssessment = contents.find(c => c.type === 'post_assessment');

//       frontendProgress[courseId] = {
//         preAssessmentCompleted: preAssessment?.status === 'completed' || false,
//         videoWatched: video?.status === 'completed' || false,
//         postAssessmentCompleted: postAssessment?.status === 'completed' || false,
//         isCompleted: contents.every(c => c.status === 'completed'),
//         preAssessmentScore: preAssessment?.score,
//         postAssessmentScore: postAssessment?.score
//       };
//     });

//     return frontendProgress;
//   }

//   // Get all user progress (for multiple courses)
//   async getAllProgress(): Promise<ProgressRecord> {
//     if (!this.userId) return {};

//     try {
//       // Get all enrolled courses and their progress
//       const token = await this.getValidToken();
//       const response = await axios.get(`${this.baseUrl}/api/courses`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });

//       const courses = response.data.courses || [];
//       const courseProgressPromises = courses.map((course: any) => 
//         this.getCourseProgress(course._id)
//       );

//       const courseProgressList = await Promise.all(courseProgressPromises);
//       const validProgressList = courseProgressList.filter(p => p !== null) as CourseProgress[];
      
//       const frontendProgress = this.convertBackendToFrontendProgress(validProgressList);
      
//       // Update localStorage as cache
//       this.setLocalStorageProgress(frontendProgress);
      
//       return frontendProgress;
//     } catch (error) {
//       console.error('Failed to get all progress from backend:', error);
//       // Fallback to localStorage
//       return this.getLocalStorageProgress();
//     }
//   }

//   // Start content (notify backend that user has started content)
//   async startContent(contentId: string): Promise<void> {
//     if (!this.userId) return;

//     try {
//       const token = await this.getValidToken();
//       await axios.post(`${this.baseUrl}/api/progress/content/${contentId}/start`, {}, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });
//     } catch (error) {
//       console.error('Failed to start content in backend:', error);
//     }
//   }

//   // Mark content as completed in backend
//   async markContentComplete(contentId: string, videoWatchTime?: number): Promise<void> {
//     if (!this.userId) return;

//     try {
//       const token = await this.getValidToken();
//       const payload: any = {};
      
//       if (videoWatchTime !== undefined) {
//         payload.videoWatchTime = videoWatchTime;
//       }

//       await axios.post(`${this.baseUrl}/api/progress/content/${contentId}/complete`, payload, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });

//       console.log(`Content ${contentId} marked as completed in backend`);
//     } catch (error) {
//       console.error('Failed to mark content complete in backend:', error);
//       throw error; // Re-throw to handle in UI
//     }
//   }

//   // Update specific course progress and sync with backend
//   async updateCourseProgress(
//     courseId: string, 
//     updates: Partial<ModuleProgress>
//   ): Promise<void> {
//     if (!this.userId) return;

//     // First, update localStorage for immediate UI response
//     const currentProgress = this.getLocalStorageProgress();
//     const updatedProgress = {
//       ...currentProgress,
//       [courseId]: {
//         ...currentProgress[courseId],
//         ...updates
//       }
//     };

//     // Check if course is complete
//     const courseData = updatedProgress[courseId];
//     if (courseData) {
//       updatedProgress[courseId].isCompleted = 
//         courseData.preAssessmentCompleted && 
//         courseData.videoWatched && 
//         courseData.postAssessmentCompleted;
//     }

//     this.setLocalStorageProgress(updatedProgress);

//     // Dispatch immediate update event
//     window.dispatchEvent(new CustomEvent('moduleProgressUpdate', { 
//       detail: { progress: updatedProgress, userId: this.userId }
//     }));

//     // Note: Backend sync happens through specific endpoints (markContentComplete, assessment submissions)
//     // This method is mainly for local state management and UI updates
//   }

//   // Private localStorage methods for caching/offline support
//   private getLocalStorageProgress(): ProgressRecord {
//     if (typeof window !== 'undefined' && this.userId) {
//       try {
//         const stored = localStorage.getItem(`moduleProgress_${this.userId}`);
//         return stored ? JSON.parse(stored) : {};
//       } catch (error) {
//         console.error('Error loading progress from localStorage:', error);
//         return {};
//       }
//     }
//     return {};
//   }

//   private setLocalStorageProgress(progress: ProgressRecord): void {
//     if (typeof window !== 'undefined' && this.userId) {
//       try {
//         localStorage.setItem(`moduleProgress_${this.userId}`, JSON.stringify(progress));
//       } catch (error) {
//         console.error('Error saving progress to localStorage:', error);
//       }
//     }
//   }
// }

// // Hook for using progress manager
// export function useProgressManager(): ProgressManager | null {
//   const { userId, getToken } = useAuth();
//   const [progressManager, setProgressManager] = useState<ProgressManager | null>(null);

//   useEffect(() => {
//     if (userId && getToken) {
//       setProgressManager(new ProgressManager(userId, getToken));
//     }
//   }, [userId, getToken]);

//   return progressManager;
// }

// // Custom hook for course progress
// export function useCourseProgress(courseId: string) {
//   const progressManager = useProgressManager();
//   const [courseProgress, setCourseProgress] = useState<CourseProgress | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const refreshProgress = useCallback(async () => {
//     if (!progressManager || !courseId) return;

//     try {
//       setLoading(true);
//       setError(null);
//       const progress = await progressManager.getCourseProgress(courseId);
//       setCourseProgress(progress);
//     } catch (err) {
//       console.error('Error loading course progress:', err);
//       setError('Failed to load progress');
//     } finally {
//       setLoading(false);
//     }
//   }, [progressManager, courseId]);

//   useEffect(() => {
//     refreshProgress();
//   }, [refreshProgress]);

//   return { courseProgress, loading, error, refreshProgress };
// }

// // Custom hook for all user progress
// export function useAllProgress() {
//   const progressManager = useProgressManager();
//   const [allProgress, setAllProgress] = useState<ProgressRecord>({});
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const refreshAllProgress = useCallback(async () => {
//     if (!progressManager) return;

//     try {
//       setLoading(true);
//       setError(null);
//       const progress = await progressManager.getAllProgress();
//       setAllProgress(progress);
//     } catch (err) {
//       console.error('Error loading all progress:', err);
//       setError('Failed to load progress');
//     } finally {
//       setLoading(false);
//     }
//   }, [progressManager]);

//   useEffect(() => {
//     refreshAllProgress();
//   }, [refreshAllProgress]);

//   // Listen for progress updates
//   useEffect(() => {
//     const handleProgressUpdate = (event: CustomEvent<{ progress: ProgressRecord; userId: string }>) => {
//       setAllProgress(event.detail.progress);
//     };

//     if (typeof window !== 'undefined') {
//       window.addEventListener('moduleProgressUpdate', handleProgressUpdate as EventListener);
      
//       return () => {
//         window.removeEventListener('moduleProgressUpdate', handleProgressUpdate as EventListener);
//       };
//     }
//   }, []);

//   return { allProgress, loading, error, refreshAllProgress };
// }

// // Utility functions for backward compatibility
// export const getStoredProgress = (userId: string | null): ProgressRecord => {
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

// export const setStoredProgress = (progress: ProgressRecord, userId: string | null) => {
//   if (typeof window !== 'undefined' && userId) {
//     try {
//       localStorage.setItem(`moduleProgress_${userId}`, JSON.stringify(progress));
//       window.dispatchEvent(new CustomEvent('moduleProgressUpdate', { 
//         detail: { progress, userId }
//       }));
//     } catch (error) {
//       console.error('Error saving progress to localStorage:', error);
//     }
//   }
// };

// // Helper function to check if content is accessible
// export const checkContentAccessibility = (
//   courseProgress: CourseProgress | null,
//   contentType: string
// ): boolean => {
//   if (!courseProgress) return false;
  
//   const content = courseProgress.contents.find(c => c.type === contentType);
//   return content?.isAccessible || false;
// };

// // Helper function to get content by type
// export const getContentByType = (
//   courseProgress: CourseProgress | null,
//   contentType: string
// ): ContentProgress | undefined => {
//   if (!courseProgress) return undefined;
  
//   return courseProgress.contents.find(c => c.type === contentType);
// };

// // Helper function to calculate overall course completion percentage
// export const calculateCourseCompletionPercentage = (courseProgress: CourseProgress | null): number => {
//   if (!courseProgress || courseProgress.contents.length === 0) return 0;
  
//   const completedCount = courseProgress.contents.filter(c => c.status === 'completed').length;
//   return Math.round((completedCount / courseProgress.contents.length) * 100);
// };

// // Helper function to get next accessible content
// export const getNextAccessibleContent = (courseProgress: CourseProgress | null): ContentProgress | null => {
//   if (!courseProgress) return null;
  
//   // Sort by order number and find first accessible but not completed content
//   const sortedContents = [...courseProgress.contents].sort((a, b) => a.orderNumber - b.orderNumber);
  
//   return sortedContents.find(content => 
//     content.isAccessible && content.status !== 'completed'
//   ) || null;
// };

// // Helper function to convert frontend progress to display format
// export const getProgressDisplay = (moduleProgress: ModuleProgress) => {
//   const steps = [
//     { key: 'preAssessmentCompleted', label: 'Pre Assessment', icon: '📝' },
//     { key: 'videoWatched', label: 'Video', icon: '🎥' },
//     { key: 'postAssessmentCompleted', label: 'Post Assessment', icon: '✅' }
//   ];

//   return steps.map(step => ({
//     ...step,
//     completed: moduleProgress[step.key as keyof ModuleProgress] as boolean,
//     status: moduleProgress[step.key as keyof ModuleProgress] ? 'completed' : 'pending'
//   }));
// };

// // Error handling helper
// export const handleProgressError = (error: any, context: string) => {
//   console.error(`Progress error in ${context}:`, error);
  
//   if (error.response?.status === 401) {
//     return 'Please sign in to access this content';
//   } else if (error.response?.status === 403) {
//     return 'You do not have permission to access this content';
//   } else if (error.response?.status === 404) {
//     return 'Content not found';
//   } else {
//     return 'An error occurred while loading progress. Please try again.';
//   }
// };

// // Validation helper
// export const validateCourseProgress = (courseProgress: any): courseProgress is CourseProgress => {
//   return (
//     courseProgress &&
//     typeof courseProgress.courseId === 'string' &&
//     Array.isArray(courseProgress.contents) &&
//     courseProgress.contents.every((content: any) => 
//       typeof content.contentId === 'string' &&
//       typeof content.type === 'string' &&
//       typeof content.isAccessible === 'boolean' &&
//       ['not_started', 'in_progress', 'completed'].includes(content.status)
//     )
//   );
// };


// utils/progressManager.ts
// import { useState, useEffect, useCallback } from 'react';
// import { useAuth } from '@clerk/nextjs';
// import axios from 'axios';

// // TypeScript interfaces
// export interface ContentProgress {
//   contentId: string;
//   type: 'overview' | 'pre_assessment' | 'video' | 'post_assessment';
//   title: string;
//   description?: string;
//   orderNumber: number;
//   isAccessible: boolean;
//   status: 'not_started' | 'in_progress' | 'completed';
//   score?: number;
//   completedAt?: string;
//   videoWatchTime?: number;
// }

// export interface CourseProgress {
//   courseId: string;
//   contents: ContentProgress[];
//   lastAccessed?: string;
//   completionPercentage?: number;
// }

// export interface ModuleProgress {
//   preAssessmentCompleted: boolean;
//   videoWatched: boolean;
//   postAssessmentCompleted: boolean;
//   isCompleted: boolean;
//   preAssessmentScore?: number;
//   postAssessmentScore?: number;
//   lastUpdated?: string;
// }

// export type ProgressRecord = Record<string, ModuleProgress>;

// export class ProgressManager {
//   public userId: string | null; // Changed from private to public
//   private getToken: () => Promise<string | null>;
//   private baseUrl: string;
//   private isInitialized: boolean;

//   constructor(userId: string | null, getToken: () => Promise<string | null>, baseUrl: string = 'http://localhost:5000') {
//     this.userId = userId;
//     this.getToken = getToken;
//     this.baseUrl = baseUrl;
//     this.isInitialized = false;
//   }

//   // Initialize the manager (call this after instantiation)
//   async initialize(): Promise<void> {
//     if (!this.userId) {
//       throw new Error('User ID is required for initialization');
//     }
//     this.isInitialized = true;
//   }

//   // Helper method to get token and handle null case
//   private async getValidToken(): Promise<string> {
//     const token = await this.getToken();
//     if (!token) {
//       throw new Error('Authentication token is not available');
//     }
//     return token;
//   }

//   // Get course progress from backend with proper user context
//   async getCourseProgress(courseId: string): Promise<CourseProgress | null> {
//     this.validateUserContext();
    
//     try {
//       const token = await this.getValidToken();
//       const response = await axios.get(`${this.baseUrl}/api/users/${this.userId}/progress/${courseId}`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });

//       if (!validateCourseProgress(response.data)) {
//         console.error('Invalid course progress data received from server');
//         return null;
//       }

//       return response.data;
//     } catch (error) {
//       console.error('Failed to get course progress:', error);
//       return null;
//     }
//   }

//   // Get all progress for the current user
//   async getAllProgress(): Promise<ProgressRecord> {
//     this.validateUserContext();

//     try {
//       const token = await this.getValidToken();
//       const response = await axios.get(`${this.baseUrl}/api/users/${this.userId}/progress`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });

//       if (!Array.isArray(response.data?.courses)) {
//         console.error('Invalid progress data received from server');
//         return this.getLocalStorageProgress();
//       }

//       const progress = this.convertBackendToFrontendProgress(response.data.courses);
//       this.setLocalStorageProgress(progress);
//       return progress;
//     } catch (error) {
//       console.error('Failed to get all progress from backend:', error);
//       return this.getLocalStorageProgress();
//     }
//   }

//   // Start content (notify backend that user has started content)
//   async startContent(contentId: string): Promise<void> {
//     this.validateUserContext();

//     try {
//       const token = await this.getValidToken();
//       await axios.post(
//         `${this.baseUrl}/api/users/${this.userId}/progress/content/${contentId}/start`,
//         {},
//         {
//           headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json'
//           }
//         }
//       );
//     } catch (error) {
//       console.error('Failed to start content in backend:', error);
//       throw error;
//     }
//   }

//   // Mark content as completed in backend
//   async markContentComplete(contentId: string, videoWatchTime?: number): Promise<void> {
//     this.validateUserContext();

//     try {
//       const token = await this.getValidToken();
//       const payload: any = { userId: this.userId };
      
//       if (videoWatchTime !== undefined) {
//         payload.videoWatchTime = videoWatchTime;
//       }

//       await axios.post(
//         `${this.baseUrl}/api/users/${this.userId}/progress/content/${contentId}/complete`,
//         payload,
//         {
//           headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json'
//           }
//         }
//       );

//       console.log(`Content ${contentId} marked as completed for user ${this.userId}`);
//     } catch (error) {
//       console.error('Failed to mark content complete in backend:', error);
//       throw error;
//     }
//   }

//   // Update specific course progress and sync with backend
//   async updateCourseProgress(
//     courseId: string, 
//     updates: Partial<ModuleProgress>
//   ): Promise<void> {
//     this.validateUserContext();

//     // First, update localStorage for immediate UI response
//     const currentProgress = this.getLocalStorageProgress();
//     const updatedProgress = {
//       ...currentProgress,
//       [courseId]: {
//         ...currentProgress[courseId],
//         ...updates,
//         lastUpdated: new Date().toISOString()
//       }
//     };

//     // Check if course is complete
//     const courseData = updatedProgress[courseId];
//     if (courseData) {
//       updatedProgress[courseId].isCompleted = 
//         courseData.preAssessmentCompleted && 
//         courseData.videoWatched && 
//         courseData.postAssessmentCompleted;
//     }

//     this.setLocalStorageProgress(updatedProgress);
//     this.dispatchProgressUpdate(updatedProgress);
//   }

//   // Convert backend course progress to frontend format
//   private convertBackendToFrontendProgress(courseProgressList: CourseProgress[]): ProgressRecord {
//     const frontendProgress: ProgressRecord = {};

//     for (const courseProgress of courseProgressList) {
//       const { courseId, contents } = courseProgress;
      
//       const preAssessment = contents.find(c => c.type === 'pre_assessment');
//       const video = contents.find(c => c.type === 'video');
//       const postAssessment = contents.find(c => c.type === 'post_assessment');

//       frontendProgress[courseId] = {
//         preAssessmentCompleted: preAssessment?.status === 'completed' || false,
//         videoWatched: video?.status === 'completed' || false,
//         postAssessmentCompleted: postAssessment?.status === 'completed' || false,
//         isCompleted: contents.every(c => c.status === 'completed'),
//         preAssessmentScore: preAssessment?.score,
//         postAssessmentScore: postAssessment?.score,
//         lastUpdated: new Date().toISOString()
//       };
//     }

//     return frontendProgress;
//   }

//   // Private localStorage methods for caching/offline support
//   private getStorageKey(): string {
//     return `moduleProgress_${this.userId}`;
//   }

//   private getLocalStorageProgress(): ProgressRecord {
//     if (typeof window !== 'undefined' && this.userId) {
//       try {
//         const stored = localStorage.getItem(this.getStorageKey());
//         return stored ? JSON.parse(stored) : {};
//       } catch (error) {
//         console.error('Error loading progress from localStorage:', error);
//         return {};
//       }
//     }
//     return {};
//   }

//   private setLocalStorageProgress(progress: ProgressRecord): void {
//     if (typeof window !== 'undefined' && this.userId) {
//       try {
//         localStorage.setItem(this.getStorageKey(), JSON.stringify(progress));
//       } catch (error) {
//         console.error('Error saving progress to localStorage:', error);
//       }
//     }
//   }

//   private dispatchProgressUpdate(progress: ProgressRecord): void {
//     if (typeof window !== 'undefined' && this.userId) {
//       window.dispatchEvent(new CustomEvent('moduleProgressUpdate', { 
//         detail: { 
//           progress,
//           userId: this.userId 
//         }
//       }));
//     }
//   }

//   private validateUserContext(): void {
//     if (!this.userId) {
//       throw new Error('User context is required for progress operations');
//     }
//     if (!this.isInitialized) {
//       throw new Error('ProgressManager must be initialized before use');
//     }
//   }
// }

// // Custom hook for using progress manager
// export function useProgressManager(): ProgressManager | null {
//   const { userId, getToken } = useAuth();
//   const [progressManager, setProgressManager] = useState<ProgressManager | null>(null);

//   useEffect(() => {
//     if (userId && getToken) {
//       const manager = new ProgressManager(userId, getToken);
//       manager.initialize().then(() => {
//         setProgressManager(manager);
//       }).catch(error => {
//         console.error('Failed to initialize ProgressManager:', error);
//       });
//     } else {
//       setProgressManager(null);
//     }
//   }, [userId, getToken]);

//   return progressManager;
// }

// // Custom hook for course progress
// export function useCourseProgress(courseId: string) {
//   const progressManager = useProgressManager();
//   const [courseProgress, setCourseProgress] = useState<CourseProgress | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const refreshProgress = useCallback(async () => {
//     if (!progressManager || !courseId) return;

//     try {
//       setLoading(true);
//       setError(null);
//       const progress = await progressManager.getCourseProgress(courseId);
//       setCourseProgress(progress);
//     } catch (err) {
//       console.error('Error loading course progress:', err);
//       setError('Failed to load progress');
//     } finally {
//       setLoading(false);
//     }
//   }, [progressManager, courseId]);

//   useEffect(() => {
//     refreshProgress();
//   }, [refreshProgress]);

//   return { courseProgress, loading, error, refreshProgress };
// }

// // Custom hook for all user progress
// export function useAllProgress() {
//   const progressManager = useProgressManager();
//   const [allProgress, setAllProgress] = useState<ProgressRecord>({});
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const refreshAllProgress = useCallback(async () => {
//     if (!progressManager) return;

//     try {
//       setLoading(true);
//       setError(null);
//       const progress = await progressManager.getAllProgress();
//       setAllProgress(progress);
//     } catch (err) {
//       console.error('Error loading all progress:', err);
//       setError('Failed to load progress');
//     } finally {
//       setLoading(false);
//     }
//   }, [progressManager]);

//   useEffect(() => {
//     refreshAllProgress();
//   }, [refreshAllProgress]);

//   // Listen for progress updates
//   useEffect(() => {
//     const handleProgressUpdate = (event: CustomEvent<{ progress: ProgressRecord; userId: string }>) => {
//       const { userId: eventUserId, progress } = event.detail;
//       if (progressManager?.userId === eventUserId) {
//         setAllProgress(progress);
//       }
//     };

//     window.addEventListener('moduleProgressUpdate', handleProgressUpdate as EventListener);
//     return () => window.removeEventListener('moduleProgressUpdate', handleProgressUpdate as EventListener);
//   }, [progressManager]);

//   return { allProgress, loading, error, refreshAllProgress };
// }

// // Validation function for course progress
// function validateCourseProgress(data: any): data is CourseProgress {
//   return (
//     data &&
//     typeof data.courseId === 'string' &&
//     Array.isArray(data.contents) &&
//     data.contents.every((content: any) => 
//       typeof content.contentId === 'string' &&
//       typeof content.type === 'string' &&
//       typeof content.isAccessible === 'boolean' &&
//       ['not_started', 'in_progress', 'completed'].includes(content.status))
//   );
// }

// // Helper function to check if content is accessible
// export const checkContentAccessibility = (
//   courseProgress: CourseProgress | null,
//   contentType: string
// ): boolean => {
//   if (!courseProgress) return false;
  
//   const content = courseProgress.contents.find(c => c.type === contentType);
//   return content?.isAccessible || false;
// };

// // Helper function to get content by type
// export const getContentByType = (
//   courseProgress: CourseProgress | null,
//   contentType: string
// ): ContentProgress | undefined => {
//   if (!courseProgress) return undefined;
  
//   return courseProgress.contents.find(c => c.type === contentType);
// };

// // Helper function to calculate overall course completion percentage
// export const calculateCourseCompletionPercentage = (courseProgress: CourseProgress | null): number => {
//   if (!courseProgress || courseProgress.contents.length === 0) return 0;
  
//   const completedCount = courseProgress.contents.filter(c => c.status === 'completed').length;
//   return Math.round((completedCount / courseProgress.contents.length) * 100);
// };

// // Helper function to get next accessible content
// export const getNextAccessibleContent = (courseProgress: CourseProgress | null): ContentProgress | null => {
//   if (!courseProgress) return null;
  
//   const sortedContents = [...courseProgress.contents].sort((a, b) => a.orderNumber - b.orderNumber);
//   return sortedContents.find(content => 
//     content.isAccessible && content.status !== 'completed'
//   ) || null;
// };

// // Helper function to convert frontend progress to display format
// export const getProgressDisplay = (moduleProgress: ModuleProgress) => {
//   const steps = [
//     { key: 'preAssessmentCompleted', label: 'Pre Assessment', icon: '📝' },
//     { key: 'videoWatched', label: 'Video', icon: '🎥' },
//     { key: 'postAssessmentCompleted', label: 'Post Assessment', icon: '✅' }
//   ];

//   return steps.map(step => ({
//     ...step,
//     completed: moduleProgress[step.key as keyof ModuleProgress] as boolean,
//     status: moduleProgress[step.key as keyof ModuleProgress] ? 'completed' : 'pending'
//   }));
// };

// // Error handling helper
// export const handleProgressError = (error: any, context: string): string => {
//   console.error(`Progress error in ${context}:`, error);
  
//   if (error.response?.status === 401) {
//     return 'Please sign in to access this content';
//   } else if (error.response?.status === 403) {
//     return 'You do not have permission to access this content';
//   } else if (error.response?.status === 404) {
//     return 'Content not found';
//   } else {
//     return 'An error occurred while loading progress. Please try again.';
//   }
// };

// // Utility functions for backward compatibility
// export const getStoredProgress = (userId: string | null): ProgressRecord => {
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

// export const setStoredProgress = (progress: ProgressRecord, userId: string | null) => {
//   if (typeof window !== 'undefined' && userId) {
//     try {
//       localStorage.setItem(`moduleProgress_${userId}`, JSON.stringify(progress));
//       window.dispatchEvent(new CustomEvent('moduleProgressUpdate', { 
//         detail: { progress, userId }
//       }));
//     } catch (error) {
//       console.error('Error saving progress to localStorage:', error);
//     }
//   }
// };




// utils/progressManager.ts
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@clerk/nextjs';
import axios from 'axios';

// TypeScript interfaces
export interface ContentProgress {
  contentId: string;
  type: 'overview' | 'pre_assessment' | 'video' | 'post_assessment';
  title: string;
  description?: string;
  orderNumber: number;
  isAccessible: boolean;
  status: 'not_started' | 'in_progress' | 'completed';
  score?: number;
  completedAt?: string;
  videoWatchTime?: number;
}

export interface CourseProgress {
  courseId: string;
  enrollment: any;
  contents: ContentProgress[];
}

export interface ModuleProgress {
  preAssessmentCompleted: boolean;
  videoWatched: boolean;
  postAssessmentCompleted: boolean;
  isCompleted: boolean;
  preAssessmentScore?: number;
  postAssessmentScore?: number;
}

export type ProgressRecord = Record<string, ModuleProgress>;

// Enhanced Progress Manager with Backend Integration
export class ProgressManager {
  private userId: string | null;
  private getToken: () => Promise<string | null>;
  private baseUrl: string;

  constructor(userId: string | null, getToken: () => Promise<string | null>, baseUrl: string = 'http://localhost:5000') {
    this.userId = userId;
    this.getToken = getToken;
    this.baseUrl = baseUrl;
  }

  // Helper method to get token and handle null case
  private async getValidToken(): Promise<string> {
    const token = await this.getToken();
    if (!token) {
      throw new Error('Authentication token is not available');
    }
    return token;
  }

  // Get course progress from backend
  async getCourseProgress(courseId: string): Promise<CourseProgress | null> {
    if (!this.userId) return null;

    try {
      const token = await this.getValidToken();
      const response = await axios.get(`${this.baseUrl}/api/progress/course/${courseId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      return response.data;
    } catch (error) {
      console.error('Failed to get course progress from backend:', error);
      return null;
    }
  }

  // Convert backend progress to frontend format
  private convertBackendToFrontendProgress(courseProgressList: CourseProgress[]): ProgressRecord {
    const frontendProgress: ProgressRecord = {};

    courseProgressList.forEach(courseProgress => {
      const { courseId, contents } = courseProgress;
      
      const preAssessment = contents.find(c => c.type === 'pre_assessment');
      const video = contents.find(c => c.type === 'video');
      const postAssessment = contents.find(c => c.type === 'post_assessment');

      frontendProgress[courseId] = {
        preAssessmentCompleted: preAssessment?.status === 'completed' || false,
        videoWatched: video?.status === 'completed' || false,
        postAssessmentCompleted: postAssessment?.status === 'completed' || false,
        isCompleted: contents.every(c => c.status === 'completed'),
        preAssessmentScore: preAssessment?.score,
        postAssessmentScore: postAssessment?.score
      };
    });

    return frontendProgress;
  }

  // Get all user progress (for multiple courses)
  async getAllProgress(): Promise<ProgressRecord> {
    if (!this.userId) return {};

    try {
      // Get all enrolled courses and their progress
      const token = await this.getValidToken();
      const response = await axios.get(`${this.baseUrl}/api/courses`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const courses = response.data.courses || [];
      const courseProgressPromises = courses.map((course: any) => 
        this.getCourseProgress(course._id)
      );

      const courseProgressList = await Promise.all(courseProgressPromises);
      const validProgressList = courseProgressList.filter(p => p !== null) as CourseProgress[];
      
      const frontendProgress = this.convertBackendToFrontendProgress(validProgressList);
      
      // Update localStorage as cache
      this.setLocalStorageProgress(frontendProgress);
      
      return frontendProgress;
    } catch (error) {
      console.error('Failed to get all progress from backend:', error);
      // Fallback to localStorage
      return this.getLocalStorageProgress();
    }
  }

  // Start content (notify backend that user has started content)
  async startContent(contentId: string): Promise<void> {
    if (!this.userId) return;

    try {
      const token = await this.getValidToken();
      await axios.post(`${this.baseUrl}/api/progress/content/${contentId}/start`, {}, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
    } catch (error) {
      console.error('Failed to start content in backend:', error);
    }
  }

  // Mark content as completed in backend
  async markContentComplete(contentId: string, videoWatchTime?: number): Promise<void> {
    if (!this.userId) return;

    try {
      const token = await this.getValidToken();
      const payload: any = {};
      
      if (videoWatchTime !== undefined) {
        payload.videoWatchTime = videoWatchTime;
      }

      await axios.post(`${this.baseUrl}/api/progress/content/${contentId}/complete`, payload, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      console.log(`Content ${contentId} marked as completed in backend`);
    } catch (error) {
      console.error('Failed to mark content complete in backend:', error);
      throw error; // Re-throw to handle in UI
    }
  }

  // Update specific course progress and sync with backend
  async updateCourseProgress(
    courseId: string, 
    updates: Partial<ModuleProgress>
  ): Promise<void> {
    if (!this.userId) return;

    // First, update localStorage for immediate UI response
    const currentProgress = this.getLocalStorageProgress();
    const updatedProgress = {
      ...currentProgress,
      [courseId]: {
        ...currentProgress[courseId],
        ...updates
      }
    };

    // Check if course is complete
    const courseData = updatedProgress[courseId];
    if (courseData) {
      updatedProgress[courseId].isCompleted = 
        courseData.preAssessmentCompleted && 
        courseData.videoWatched && 
        courseData.postAssessmentCompleted;
    }

    this.setLocalStorageProgress(updatedProgress);

    // Dispatch immediate update event
    window.dispatchEvent(new CustomEvent('moduleProgressUpdate', { 
      detail: { progress: updatedProgress, userId: this.userId }
    }));

    // Note: Backend sync happens through specific endpoints (markContentComplete, assessment submissions)
    // This method is mainly for local state management and UI updates
  }

  // Private localStorage methods for caching/offline support
  private getLocalStorageProgress(): ProgressRecord {
    if (typeof window !== 'undefined' && this.userId) {
      try {
        const stored = localStorage.getItem(`moduleProgress_${this.userId}`);
        return stored ? JSON.parse(stored) : {};
      } catch (error) {
        console.error('Error loading progress from localStorage:', error);
        return {};
      }
    }
    return {};
  }

  private setLocalStorageProgress(progress: ProgressRecord): void {
    if (typeof window !== 'undefined' && this.userId) {
      try {
        localStorage.setItem(`moduleProgress_${this.userId}`, JSON.stringify(progress));
      } catch (error) {
        console.error('Error saving progress to localStorage:', error);
      }
    }
  }
}

// Hook for using progress manager
export function useProgressManager(): ProgressManager | null {
  const { userId, getToken } = useAuth();
  const [progressManager, setProgressManager] = useState<ProgressManager | null>(null);

  useEffect(() => {
    if (userId && getToken) {
      setProgressManager(new ProgressManager(userId, getToken));
    }
  }, [userId, getToken]);

  return progressManager;
}

// Custom hook for course progress
export function useCourseProgress(courseId: string) {
  const progressManager = useProgressManager();
  const [courseProgress, setCourseProgress] = useState<CourseProgress | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshProgress = useCallback(async () => {
    if (!progressManager || !courseId) return;

    try {
      setLoading(true);
      setError(null);
      const progress = await progressManager.getCourseProgress(courseId);
      setCourseProgress(progress);
    } catch (err) {
      console.error('Error loading course progress:', err);
      setError('Failed to load progress');
    } finally {
      setLoading(false);
    }
  }, [progressManager, courseId]);

  useEffect(() => {
    refreshProgress();
  }, [refreshProgress]);

  return { courseProgress, loading, error, refreshProgress };
}

// Custom hook for all user progress
export function useAllProgress() {
  const progressManager = useProgressManager();
  const [allProgress, setAllProgress] = useState<ProgressRecord>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshAllProgress = useCallback(async () => {
    if (!progressManager) return;

    try {
      setLoading(true);
      setError(null);
      const progress = await progressManager.getAllProgress();
      setAllProgress(progress);
    } catch (err) {
      console.error('Error loading all progress:', err);
      setError('Failed to load progress');
    } finally {
      setLoading(false);
    }
  }, [progressManager]);

  useEffect(() => {
    refreshAllProgress();
  }, [refreshAllProgress]);

  // Listen for progress updates
  useEffect(() => {
    const handleProgressUpdate = (event: CustomEvent<{ progress: ProgressRecord; userId: string }>) => {
      setAllProgress(event.detail.progress);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('moduleProgressUpdate', handleProgressUpdate as EventListener);
      
      return () => {
        window.removeEventListener('moduleProgressUpdate', handleProgressUpdate as EventListener);
      };
    }
  }, []);

  return { allProgress, loading, error, refreshAllProgress };
}

// Utility functions for backward compatibility
export const getStoredProgress = (userId: string | null): ProgressRecord => {
  if (typeof window !== 'undefined' && userId) {
    try {
      const stored = localStorage.getItem(`moduleProgress_${userId}`);
      return stored ? JSON.parse(stored) : {};
    } catch (error) {
      console.error('Error loading progress from localStorage:', error);
      return {};
    }
  }
  return {};
};

export const setStoredProgress = (progress: ProgressRecord, userId: string | null) => {
  if (typeof window !== 'undefined' && userId) {
    try {
      localStorage.setItem(`moduleProgress_${userId}`, JSON.stringify(progress));
      window.dispatchEvent(new CustomEvent('moduleProgressUpdate', { 
        detail: { progress, userId }
      }));
    } catch (error) {
      console.error('Error saving progress to localStorage:', error);
    }
  }
};

// Helper function to check if content is accessible
export const checkContentAccessibility = (
  courseProgress: CourseProgress | null,
  contentType: string
): boolean => {
  if (!courseProgress) return false;
  
  const content = courseProgress.contents.find(c => c.type === contentType);
  return content?.isAccessible || false;
};

// Helper function to get content by type
export const getContentByType = (
  courseProgress: CourseProgress | null,
  contentType: string
): ContentProgress | undefined => {
  if (!courseProgress) return undefined;
  
  return courseProgress.contents.find(c => c.type === contentType);
};

// Helper function to calculate overall course completion percentage
export const calculateCourseCompletionPercentage = (courseProgress: CourseProgress | null): number => {
  if (!courseProgress || courseProgress.contents.length === 0) return 0;
  
  const completedCount = courseProgress.contents.filter(c => c.status === 'completed').length;
  return Math.round((completedCount / courseProgress.contents.length) * 100);
};

// Helper function to get next accessible content
export const getNextAccessibleContent = (courseProgress: CourseProgress | null): ContentProgress | null => {
  if (!courseProgress) return null;
  
  // Sort by order number and find first accessible but not completed content
  const sortedContents = [...courseProgress.contents].sort((a, b) => a.orderNumber - b.orderNumber);
  
  return sortedContents.find(content => 
    content.isAccessible && content.status !== 'completed'
  ) || null;
};

// Helper function to convert frontend progress to display format
export const getProgressDisplay = (moduleProgress: ModuleProgress) => {
  const steps = [
    { key: 'preAssessmentCompleted', label: 'Pre Assessment', icon: '📝' },
    { key: 'videoWatched', label: 'Video', icon: '🎥' },
    { key: 'postAssessmentCompleted', label: 'Post Assessment', icon: '✅' }
  ];

  return steps.map(step => ({
    ...step,
    completed: moduleProgress[step.key as keyof ModuleProgress] as boolean,
    status: moduleProgress[step.key as keyof ModuleProgress] ? 'completed' : 'pending'
  }));
};

// Error handling helper
export const handleProgressError = (error: any, context: string) => {
  console.error(`Progress error in ${context}:`, error);
  
  if (error.response?.status === 401) {
    return 'Please sign in to access this content';
  } else if (error.response?.status === 403) {
    return 'You do not have permission to access this content';
  } else if (error.response?.status === 404) {
    return 'Content not found';
  } else {
    return 'An error occurred while loading progress. Please try again.';
  }
};

// Validation helper
export const validateCourseProgress = (courseProgress: any): courseProgress is CourseProgress => {
  return (
    courseProgress &&
    typeof courseProgress.courseId === 'string' &&
    Array.isArray(courseProgress.contents) &&
    courseProgress.contents.every((content: any) => 
      typeof content.contentId === 'string' &&
      typeof content.type === 'string' &&
      typeof content.isAccessible === 'boolean' &&
      ['not_started', 'in_progress', 'completed'].includes(content.status)
    )
  );
};