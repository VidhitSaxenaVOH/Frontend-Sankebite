// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// class ApiService {
//   async makeRequest(endpoint, options = {}) {
//     const url = `${API_BASE_URL}${endpoint}`;
//     const config = {
//       headers: {
//         'Content-Type': 'application/json',
//         ...options.headers,
//       },
//       ...options,
//     };

//     try {
//       const response = await fetch(url, config);
//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || `HTTP error! status: ${response.status}`);
//       }

//       return data;
//     } catch (error) {
//       console.error('API Request failed:', error);
//       throw error;
//     }
//   }

//   // course APIs
//   async getAllcourses() {
//     return this.makeRequest('/api/courses');
//   }

//   async getcourse(courseId) {
//     return this.makeRequest(`/api/courses/${courseId}`);
//   }

//   async updateProgress(courseId, progressData) {
//     return this.makeRequest(`/api/courses/${courseid}/progress`, {
//       method: 'POST',
//       body: JSON.stringify(progressData),
//     });
//   }

//   async getUserProgress(courseId, userId) {
//     return this.makeRequest(`/api/courses/${courseId}/progress?userId=${userId}`);
//   }

//   // Assessment APIs
//   async getAssessment(courseId, type) {
//     return this.makeRequest(`/api/assessments/course/${courseId}/${type}`);
//   }

//   async submitAssessment(assessmentData) {
//     return this.makeRequest('/api/assessments/submit', {
//       method: 'POST',
//       body: JSON.stringify(assessmentData),
//     });
//   }

//   async getUserAllProgress(userId) {
//     return this.makeRequest(`/api/users/${userId}/progress`);
//   }
// }

// export const apiService = new ApiService();

// services/api.js - Updated with Better Error Handling
// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// class ApiService {
//   async makeRequest(endpoint, options = {}) {
//     const url = `${API_BASE_URL}${endpoint}`;

//     console.log('🚀 Making API request to:', url);
//     console.log('🔧 Request options:', options);

//     const config = {
//       headers: {
//         'Content-Type': 'application/json',
//         ...options.headers,
//       },
//       ...options,
//     };

//     try {
//       const response = await fetch(url, config);

//       console.log('📡 Response status:', response.status);
//       console.log('📡 Response headers:', response.headers);

//       // Check if response is actually JSON
//       const contentType = response.headers.get('content-type');
//       if (!contentType || !contentType.includes('application/json')) {
//         const textResponse = await response.text();
//         console.error('❌ Expected JSON but got:', contentType);
//         console.error('❌ Response body:', textResponse.substring(0, 200) + '...');

//         // Check if it's an HTML error page
//         if (textResponse.includes('<!DOCTYPE') || textResponse.includes('<html>')) {
//           throw new Error(`Server returned HTML instead of JSON. Check if backend is running on ${API_BASE_URL}`);
//         }

//         throw new Error(`Server returned ${contentType} instead of JSON`);
//       }

//       const data = await response.json();

//       if (!response.ok) {
//         console.error('❌ API Error:', data);
//         throw new Error(data.message || `HTTP error! status: ${response.status}`);
//       }

//       console.log('✅ API Success:', data);
//       return data;
//     } catch (error) {
//       console.error('🔥 API Request failed:', {
//         url,
//         error: error.message,
//         stack: error.stack
//       });

//       // Provide more helpful error messages
//       if (error.message.includes('Failed to fetch')) {
//         throw new Error(`Cannot connect to backend server at ${API_BASE_URL}. Make sure your backend is running.`);
//       }

//       throw error;
//     }
//   }

//   // course APIs with better error handling
//   async getAllcourses() {
//     try {
//       return await this.makeRequest('/api/courses');
//     } catch (error) {
//       console.error('Error fetching courses:', error);
//       throw new Error(`Failed to load courses: ${error.message}`);
//     }
//   }

//   async getcourse(courseId) {
//     if (!courseId) {
//       throw new Error('course ID is required');
//     }

//     try {
//       return await this.makeRequest(`/api/courses/${courseId}`);
//     } catch (error) {
//       console.error(`Error fetching course ${courseId}:`, error);
//       throw new Error(`Failed to load course: ${error.message}`);
//     }
//   }

//   async updateProgress(courseId, progressData) {
//     if (!courseId || !progressData) {
//       throw new Error('course ID and progress data are required');
//     }

//     try {
//       return await this.makeRequest(`/api/courses/${courseId}/progress`, {
//         method: 'POST',
//         body: JSON.stringify(progressData),
//       });
//     } catch (error) {
//       console.error('Error updating progress:', error);
//       throw new Error(`Failed to update progress: ${error.message}`);
//     }
//   }

//   async getUserProgress(courseId, userId) {
//     if (!courseId || !userId) {
//       throw new Error('course ID and User ID are required');
//     }

//     try {
//       return await this.makeRequest(`/api/courses/${courseId}/progress?userId=${userId}`);
//     } catch (error) {
//       console.error('Error fetching user progress:', error);
//       // Don't throw error for progress - return empty progress instead
//       return { progress: null };
//     }
//   }

//   // Assessment APIs
//   async getAssessment(courseId, type) {
//     if (!courseId || !type) {
//       throw new Error('course ID and assessment type are required');
//     }

//     try {
//       return await this.makeRequest(`/api/assessments/course/${courseId}/${type}`);
//     } catch (error) {
//       console.error('Error fetching assessment:', error);
//       throw new Error(`Failed to load ${type} assessment: ${error.message}`);
//     }
//   }

//   async submitAssessment(assessmentData) {
//     if (!assessmentData) {
//       throw new Error('Assessment data is required');
//     }

//     try {
//       return await this.makeRequest('/api/assessments/submit', {
//         method: 'POST',
//         body: JSON.stringify(assessmentData),
//       });
//     } catch (error) {
//       console.error('Error submitting assessment:', error);
//       throw new Error(`Failed to submit assessment: ${error.message}`);
//     }
//   }

//   async getUserAllProgress(userId) {
//     if (!userId) {
//       throw new Error('User ID is required');
//     }

//     try {
//       return await this.makeRequest(`/api/users/${userId}/progress`);
//     } catch (error) {
//       console.error('Error fetching user progress:', error);
//       // Return empty progress instead of throwing error
//       return { progress: [] };
//     }
//   }

//   // Health check method
//   async checkBackendHealth() {
//     try {
//       const response = await fetch(`${API_BASE_URL}/api/courses`);
//       return {
//         isHealthy: response.ok,
//         status: response.status,
//         statusText: response.statusText
//       };
//     } catch (error) {
//       return {
//         isHealthy: false,
//         error: error.message
//       };
//     }
//   }
// }

// export const apiService = new ApiService();

// // services/api.js - Updated for Courses Backend
// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// class ApiService {
//   async makeRequest(endpoint, options = {}) {
//     const url = `${API_BASE_URL}${endpoint}`;

//     console.log('🚀 Making API request to:', url);

//     const config = {
//       headers: {
//         'Content-Type': 'application/json',
//         ...options.headers,
//       },
//       ...options,
//     };

//     try {
//       const response = await fetch(url, config);

//       console.log('📡 Response status:', response.status);

//       // Check if response is actually JSON
//       const contentType = response.headers.get('content-type');
//       if (!contentType || !contentType.includes('application/json')) {
//         const textResponse = await response.text();
//         console.error('❌ Expected JSON but got:', contentType);
//         console.error('❌ Response body:', textResponse.substring(0, 200) + '...');

//         // Check if it's an HTML error page
//         if (textResponse.includes('<!DOCTYPE') || textResponse.includes('<html>')) {
//           throw new Error(`Server returned HTML instead of JSON. Check if backend is running on ${API_BASE_URL}`);
//         }

//         throw new Error(`Server returned ${contentType} instead of JSON`);
//       }

//       const data = await response.json();

//       if (!response.ok) {
//         console.error('❌ API Error:', data);
//         throw new Error(data.message || `HTTP error! status: ${response.status}`);
//       }

//       console.log('✅ API Success:', data);
//       return data;
//     } catch (error) {
//       console.error('🔥 API Request failed:', {
//         url,
//         error: error.message
//       });

//       // Provide more helpful error messages
//       if (error.message.includes('Failed to fetch')) {
//         throw new Error(`Cannot connect to backend server at ${API_BASE_URL}. Make sure your backend is running.`);
//       }

//       throw error;
//     }
//   }

//   // ✅ UPDATED: Course APIs (instead of Module APIs)
//   async getAllModules() {
//     try {
//       return await this.makeRequest('/api/courses'); // ✅ Changed from /api/modules
//     } catch (error) {
//       console.error('Error fetching courses:', error);
//       throw new Error(`Failed to load courses: ${error.message}`);
//     }
//   }

//   async getModule(courseId) {
//     if (!courseId) {
//       throw new Error('Course ID is required');
//     }

//     try {
//       return await this.makeRequest(`/api/courses/${courseId}/content`); // ✅ Changed from /api/modules
//     } catch (error) {
//       console.error(`Error fetching course ${courseId}:`, error);
//       throw new Error(`Failed to load course: ${error.message}`);
//     }
//   }

//   async updateProgress(courseId, progressData) {
//     if (!courseId || !progressData) {
//       throw new Error('Course ID and progress data are required');
//     }

//     try {
//       return await this.makeRequest(`/api/courses/${courseId}/progress`, { // ✅ Changed from /api/modules
//         method: 'POST',
//         body: JSON.stringify(progressData),
//       });
//     } catch (error) {
//       console.error('Error updating progress:', error);
//       throw new Error(`Failed to update progress: ${error.message}`);
//     }
//   }

//   async getUserProgress(courseId, userId) {
//     if (!courseId || !userId) {
//       throw new Error('Course ID and User ID are required');
//     }

//     try {
//       return await this.makeRequest(`/api/courses/${courseId}/progress?userId=${userId}`); // ✅ Changed from /api/modules
//     } catch (error) {
//       console.error('Error fetching user progress:', error);
//       // Don't throw error for progress - return empty progress instead
//       return { progress: null };
//     }
//   }

//   // Assessment APIs
//   async getAssessment(courseId, type) {
//     if (!courseId || !type) {
//       throw new Error('Course ID and assessment type are required');
//     }

//     try {
//       return await this.makeRequest(`/api/course/${courseId}/assessments/${type}`); // ✅ Changed from /api/assessments/module
//     } catch (error) {
//       console.error('Error fetching assessment:', error);
//       throw new Error(`Failed to load ${type} assessment: ${error.message}`);
//     }
//   }

//   async submitAssessment(assessmentData) {
//     if (!assessmentData) {
//       throw new Error('Assessment data is required');
//     }

//     try {
//       return await this.makeRequest('/api/assessments/submit', {
//         method: 'POST',
//         body: JSON.stringify(assessmentData),
//       });
//     } catch (error) {
//       console.error('Error submitting assessment:', error);
//       throw new Error(`Failed to submit assessment: ${error.message}`);
//     }
//   }

//   async getUserAllProgress(userId) {
//     if (!userId) {
//       throw new Error('User ID is required');
//     }

//     try {
//       return await this.makeRequest(`/api/users/${userId}/progress`);
//     } catch (error) {
//       console.error('Error fetching user progress:', error);
//       // Return empty progress instead of throwing error
//       return { progress: [] };
//     }
//   }
// }

// // ✅ Export the instance
// export const apiService = new ApiService();


// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// class ApiService {
//   async makeRequest(endpoint, options = {}) {
//     const url = `${API_BASE_URL}${endpoint}`;

//     console.log('🚀 Making API request to:', url);

//     const config = {
//       headers: {
//         'Content-Type': 'application/json',
//         ...options.headers,
//       },
//       ...options,
//     };

//     try {
//       const response = await fetch(url, config);

//       console.log('📡 Response status:', response.status);

//       // Check if response is actually JSON
//       const contentType = response.headers.get('content-type');
//       if (!contentType || !contentType.includes('application/json')) {
//         const textResponse = await response.text();
//         console.error('❌ Expected JSON but got:', contentType);
//         console.error('❌ Response body:', textResponse.substring(0, 200) + '...');

//         // Check if it's an HTML error page
//         if (textResponse.includes('<!DOCTYPE') || textResponse.includes('<html>')) {
//           throw new Error(`Server returned HTML instead of JSON. Check if backend is running on ${API_BASE_URL}`);
//         }

//         throw new Error(`Server returned ${contentType} instead of JSON`);
//       }

//       const data = await response.json();

//       if (!response.ok) {
//         console.error('❌ API Error:', data);
//         throw new Error(data.message || `HTTP error! status: ${response.status}`);
//       }

//       console.log('✅ API Success:', data);
//       return data;
//     } catch (error) {
//       console.error('🔥 API Request failed:', {
//         url,
//         error: error.message
//       });

//       // Provide more helpful error messages
//       if (error.message.includes('Failed to fetch')) {
//         throw new Error(`Cannot connect to backend server at ${API_BASE_URL}. Make sure your backend is running.`);
//       }

//       throw error;
//     }
//   }

//   // ✅ COURSE APIs - Matching your backend routes
//   async getAllModules() {
//     try {
//       console.log('📚 Fetching all courses from /api/courses');
//       return await this.makeRequest('/api/users/courses/available'); // ✅ Matches: router.get('/', courseController.getAllCourses)
//     } catch (error) {
//       console.error('Error fetching courses:', error);
//       throw new Error(`Failed to load courses: ${error.message}`);
//     }
//   }

//   async getModule(courseId) {
//     if (!courseId) {
//       throw new Error('Course ID is required');
//     }

//     try {
//       console.log(`📚 Fetching course content for courseId: ${courseId}`);
//       // ✅ Using course content endpoint since you don't have individual course route
//       return await this.makeRequest(`/api/users/courses/${courseId}/content`); // ✅ Matches: router.get('/:courseId/content', courseController.getCourseContent)
//     } catch (error) {
//       console.error(`Error fetching course ${courseId}:`, error);
//       throw new Error(`Failed to load course: ${error.message}`);
//     }
//   }

//   async createCourse(courseData) {
//     try {
//       return await this.makeRequest('/api/courses', { // ✅ Matches: router.post('/', requireAuth(), courseController.createCourse)
//         method: 'POST',
//         body: JSON.stringify(courseData),
//         headers: {
//           // Add auth headers if needed
//         }
//       });
//     } catch (error) {
//       console.error('Error creating course:', error);
//       throw new Error(`Failed to create course: ${error.message}`);
//     }
//   }

//   async updateCourse(courseId, courseData) {
//     try {
//       return await this.makeRequest(`/api/courses/${courseId}`, { // ✅ Matches: router.put('/:courseId', requireAuth(), courseController.updateCourse)  
//         method: 'PUT',
//         body: JSON.stringify(courseData),
//       });
//     } catch (error) {
//       console.error('Error updating course:', error);
//       throw new Error(`Failed to update course: ${error.message}`);
//     }
//   }

//   async createCourseContent(courseId, contentData) {
//     try {
//       return await this.makeRequest(`/api/courses/${courseId}/content`, { // ✅ Matches: router.post('/:courseId/content', requireAuth(), courseController.createCourseContent)
//         method: 'POST',
//         body: JSON.stringify(contentData),
//       });
//     } catch (error) {
//       console.error('Error creating course content:', error);
//       throw new Error(`Failed to create course content: ${error.message}`);
//     }
//   }

//   async getCourseContent(courseId) {
//     if (!courseId) {
//       throw new Error('Course ID is required');
//     }

//     try {
//       return await this.makeRequest(`/api/courses/${courseId}/content`); // ✅ Matches: router.get('/:courseId/content', courseController.getCourseContent)
//     } catch (error) {
//       console.error(`Error fetching course content ${courseId}:`, error);
//       throw new Error(`Failed to load course content: ${error.message}`);
//     }
//   }

//   async getCourseLearningPath() {
//     try {
//       return await this.makeRequest('/api/courses/learning-path'); // ✅ Matches: router.get('/learning-path', courseController.getCourseLearningPath)
//     } catch (error) {
//       console.error('Error fetching learning path:', error);
//       throw new Error(`Failed to load learning path: ${error.message}`);
//     }
//   }

//   // ✅ PROGRESS & ASSESSMENT APIs (You'll need to add these routes to your backend)
//   async updateProgress(courseId, progressData) {
//     if (!courseId || !progressData) {
//       throw new Error('Course ID and progress data are required');
//     }

//     try {
//       // Note: This route doesn't exist in your backend yet - you'll need to add it
//       return await this.makeRequest(`/api/courses/${courseId}/progress`, {
//         method: 'POST',
//         body: JSON.stringify(progressData),
//       });
//     } catch (error) {
//       console.error('Error updating progress:', error);
//       throw new Error(`Failed to update progress: ${error.message}`);
//     }
//   }

//   async getUserProgress(courseId, userId) {
//     if (!courseId || !userId) {
//       throw new Error('Course ID and User ID are required');
//     }

//     try {
//       // Note: This route doesn't exist in your backend yet - you'll need to add it
//       return await this.makeRequest(`/api/courses/${courseId}/progress?userId=${userId}`);
//     } catch (error) {
//       console.error('Error fetching user progress:', error);
//       // Don't throw error for progress - return empty progress instead
//       return { progress: null };
//     }
//   }

//   // Assessment APIs (You'll need to add these routes to your backend)
//   async getAssessment(courseId, type) {
//     if (!courseId || !type) {
//       throw new Error('Course ID and assessment type are required');
//     }

//     try {
//       // Note: This route doesn't exist in your backend yet - you'll need to add it
//       return await this.makeRequest(`/api/assessments/course/${courseId}/${type}`);
//     } catch (error) {
//       console.error('Error fetching assessment:', error);
//       throw new Error(`Failed to load ${type} assessment: ${error.message}`);
//     }
//   }

//   async submitAssessment(assessmentData) {
//     if (!assessmentData) {
//       throw new Error('Assessment data is required');
//     }

//     try {
//       // Note: This route doesn't exist in your backend yet - you'll need to add it
//       return await this.makeRequest('/api/assessments/submit', {
//         method: 'POST',
//         body: JSON.stringify(assessmentData),
//       });
//     } catch (error) {
//       console.error('Error submitting assessment:', error);
//       throw new Error(`Failed to submit assessment: ${error.message}`);
//     }
//   }

//   async getUserAllProgress(userId) {
//     if (!userId) {
//       throw new Error('User ID is required');
//     }

//     try {
//       // Note: This route doesn't exist in your backend yet - you'll need to add it
//       return await this.makeRequest(`/api/users/${userId}/progress`);
//     } catch (error) {
//       console.error('Error fetching user progress:', error);
//       // Return empty progress instead of throwing error
//       return { progress: [] };
//     }
//   }

//   // Health check method
//   async checkBackendHealth() {
//     try {
//       const response = await fetch(`${API_BASE_URL}/api/courses`);
//       return {
//         isHealthy: response.ok,
//         status: response.status,
//         statusText: response.statusText
//       };
//     } catch (error) {
//       return {
//         isHealthy: false,
//         error: error.message
//       };
//     }
//   }
// }

// // ✅ Export the instance
// export const apiService = new ApiService();

// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// class ApiService {
//     async makeRequest(endpoint, options = {}) {
//         const url = `${API_BASE_URL}${endpoint}`;

//         console.log('🚀 Making API request to:', url);

//         const config = {
//             headers: {
//                 'Content-Type': 'application/json',
//                 ...options.headers,
//             },
//             ...options,
//         };

//         try {
//             const response = await fetch(url, config);

//             console.log('📡 Response status:', response.status);

//             // Check if response is actually JSON
//             const contentType = response.headers.get('content-type');
//             if (!contentType || !contentType.includes('application/json')) {
//                 const textResponse = await response.text();
//                 console.error('❌ Expected JSON but got:', contentType);
//                 console.error('❌ Response body:', textResponse.substring(0, 200) + '...');

//                 // Check if it's an HTML error page
//                 if (textResponse.includes('<!DOCTYPE') || textResponse.includes('<html>')) {
//                     throw new Error(`Server returned HTML instead of JSON. Check if backend is running on ${API_BASE_URL}`);
//                 }

//                 throw new Error(`Server returned ${contentType} instead of JSON`);
//             }

//             const data = await response.json();

//             if (!response.ok) {
//                 console.error('❌ API Error:', data);
//                 throw new Error(data.message || `HTTP error! status: ${response.status}`);
//             }

//             console.log('✅ API Success:', data);
//             return data;
//         } catch (error) {
//             console.error('🔥 API Request failed:', {
//                 url,
//                 error: error.message
//             });

//             // Provide more helpful error messages
//             if (error.message.includes('Failed to fetch')) {
//                 throw new Error(`Cannot connect to backend server at ${API_BASE_URL}. Make sure your backend is running.`);
//             }

//             throw error;
//         }
//     }

//     // ✅ COURSE APIs - Fixed to match your backend routes
//       async getAllModules() {
//         try {
//           console.log('📚 Fetching all available courses from /api/users/courses/available');
//           // ✅ FIXED: This now correctly matches your userRoutes.js
//           return await this.makeRequest('/api/users/courses/available');
//         } catch (error) {
//           console.error('Error fetching courses:', error);
//           throw new Error(`Failed to load courses: ${error.message}`);
//         }
//       }

//     async getAllCourses() {
//         try {
//             console.log('📚 Fetching all available courses from /api/users/courses/available');
//             return await this.makeRequest('/api/users/courses/available');
//         } catch (error) {
//             console.error('Error fetching courses:', error);
//             throw new Error(`Failed to load courses: ${error.message}`);
//         }
//     }
//     async getModule(courseId) {
//         if (!courseId) {
//             throw new Error('Course ID is required');
//         }

//         try {
//             console.log(`📚 Fetching course content for courseId: ${courseId}`);
//             // ✅ Using course content endpoint - this should work if you have course routes
//             return await this.makeRequest(`/api/courses/${courseId}/content`);
//         } catch (error) {
//             console.error(`Error fetching course ${courseId}:`, error);
//             throw new Error(`Failed to load course: ${error.message}`);
//         }
//     }
//       async getCourse(courseId) {
//     if (!courseId) throw new Error('Course ID is required');
//     try {
//       console.log(`📚 Fetching course content for courseId: ${courseId}`);
//       return await this.makeRequest(`/api/courses/${courseId}/content`);
//     } catch (error) {
//       console.error(`Error fetching course ${courseId}:`, error);
//       throw new Error(`Failed to load course: ${error.message}`);
//     }
//   }

//     // ✅ USER ENROLLMENT APIs - Matching your userRoutes.js
//     async enrollInCourse(courseId) {
//         if (!courseId) {
//             throw new Error('Course ID is required');
//         }

//         try {
//             console.log(`👤 Enrolling user in course: ${courseId}`);
//             return await this.makeRequest('/api/users/enroll', {
//                 method: 'POST',
//                 body: JSON.stringify({ courseId }),
//             });
//         } catch (error) {
//             console.error('Error enrolling in course:', error);
//             throw new Error(`Failed to enroll in course: ${error.message}`);
//         }
//     }

//     async getUserEnrollments() {
//         try {
//             console.log('👤 Fetching user enrollments');
//             return await this.makeRequest('/api/users/enrollments', {
//                 method: 'GET',
//             });
//         } catch (error) {
//             console.error('Error fetching enrollments:', error);
//             throw new Error(`Failed to load enrollments: ${error.message}`);
//         }
//     }

//     async getUserLearningProgress() {
//         try {
//             console.log('📊 Fetching user learning progress');
//             return await this.makeRequest('/api/users/progress');
//         } catch (error) {
//             console.error('Error fetching user progress:', error);
//             // Return empty progress instead of throwing error
//             return { progress: [] };
//         }
//     }

//     async syncUser(userData) {
//         try {
//             console.log('👤 Syncing user data');
//             return await this.makeRequest('/api/users/sync', {
//                 method: 'POST',
//                 body: JSON.stringify(userData),
//             });
//         } catch (error) {
//             console.error('Error syncing user:', error);
//             throw new Error(`Failed to sync user: ${error.message}`);
//         }
//     }

//     // ✅ COURSE MANAGEMENT APIs (if you have course routes)
//     async createCourse(courseData) {
//         try {
//             console.log('📚 Creating new course');
//             return await this.makeRequest('/api/courses', {
//                 method: 'POST',
//                 body: JSON.stringify(courseData),
//             });
//         } catch (error) {
//             console.error('Error creating course:', error);
//             throw new Error(`Failed to create course: ${error.message}`);
//         }
//     }

//     async updateCourse(courseId, courseData) {
//         if (!courseId) {
//             throw new Error('Course ID is required');
//         }

//         try {
//             console.log(`📚 Updating course: ${courseId}`);
//             return await this.makeRequest(`/api/courses/${courseId}`, {
//                 method: 'PUT',
//                 body: JSON.stringify(courseData),
//             });
//         } catch (error) {
//             console.error('Error updating course:', error);
//             throw new Error(`Failed to update course: ${error.message}`);
//         }
//     }

//     async createCourseContent(courseId, contentData) {
//         if (!courseId) {
//             throw new Error('Course ID is required');
//         }

//         try {
//             console.log(`📚 Creating content for course: ${courseId}`);
//             return await this.makeRequest(`/api/courses/${courseId}/content`, {
//                 method: 'POST',
//                 body: JSON.stringify(contentData),
//             });
//         } catch (error) {
//             console.error('Error creating course content:', error);
//             throw new Error(`Failed to create course content: ${error.message}`);
//         }
//     }

//     async getModuleContent(courseId) {
//         if (!courseId) {
//             throw new Error('Course ID is required');
//         }

//         try {
//             console.log(`📚 Fetching content for course: ${courseId}`);
//             return await this.makeRequest(`/api/courses/${courseId}/content/${contentId}`);
//         } catch (error) {
//             console.error(`Error fetching course content ${courseId}:`, error);
//             throw new Error(`Failed to load course content: ${error.message}`);
//         }
//     }
//     // async getCourseContent(courseId) {
//     //     if (!courseId) {
//     //         throw new Error('Course ID is required');
//     //     }

//     //     try {
//     //         console.log(`📚 Fetching content for course: ${courseId}`);
//     //         return await this.makeRequest(`/api/courses/${courseId}/content`);
//     //     } catch (error) {
//     //         console.error(`Error fetching course content ${courseId}:`, error);
//     //         throw new Error(`Failed to load course content: ${error.message}`);
//     //     }
//     // }

//     async getCourseLearningPath() {
//         try {
//             console.log('📚 Fetching course learning path');
//             return await this.makeRequest('/api/courses/learning-path');
//         } catch (error) {
//             console.error('Error fetching learning path:', error);
//             throw new Error(`Failed to load learning path: ${error.message}`);
//         }
//     }

//     // ✅ PROGRESS & ASSESSMENT APIs (For future implementation)
//     async updateProgress(courseId, progressData) {
//         if (!courseId || !progressData) {
//             throw new Error('Course ID and progress data are required');
//         }

//         try {
//             console.log(`📊 Updating progress for course: ${courseId}`);
//             // Note: You'll need to add this route to your backend
//             return await this.makeRequest(`/api/courses/${courseId}/progress`, {
//                 method: 'POST',
//                 body: JSON.stringify(progressData),
//             });
//         } catch (error) {
//             console.error('Error updating progress:', error);
//             throw new Error(`Failed to update progress: ${error.message}`);
//         }
//     }

//     async getUserProgress(courseId, userId) {
//         if (!courseId || !userId) {
//             throw new Error('Course ID and User ID are required');
//         }

//         try {
//             console.log(`📊 Fetching progress for course: ${courseId}, user: ${userId}`);
//             // Note: You'll need to add this route to your backend
//             return await this.makeRequest(`/api/courses/${courseId}/progress?userId=${userId}`);
//         } catch (error) {
//             console.error('Error fetching user progress:', error);
//             // Don't throw error for progress - return empty progress instead
//             return { progress: null };
//         }
//     }

//     // Assessment APIs (For future implementation)
//     async getAssessment(courseId, type) {
//         if (!courseId || !type) {
//             throw new Error('Course ID and assessment type are required');
//         }

//         try {
//             console.log(`📝 Fetching ${type} assessment for course: ${courseId}`);
//             // Note: You'll need to add this route to your backend
//             return await this.makeRequest(`/api/assessments/course/${courseId}/${type}`);
//         } catch (error) {
//             console.error('Error fetching assessment:', error);
//             throw new Error(`Failed to load ${type} assessment: ${error.message}`);
//         }
//     }

//     async submitAssessment(assessmentData) {
//         if (!assessmentData) {
//             throw new Error('Assessment data is required');
//         }

//         try {
//             console.log('📝 Submitting assessment');
//             // Note: You'll need to add this route to your backend
//             return await this.makeRequest('/api/assessments/submit', {
//                 method: 'POST',
//                 body: JSON.stringify(assessmentData),
//             });
//         } catch (error) {
//             console.error('Error submitting assessment:', error);
//             throw new Error(`Failed to submit assessment: ${error.message}`);
//         }
//     }

//     // Health check method
//     async checkBackendHealth() {
//         try {
//             console.log('🏥 Checking backend health');
//             const response = await fetch(`${API_BASE_URL}/api/users/courses/available`);
//             return {
//                 isHealthy: response.ok,
//                 status: response.status,
//                 statusText: response.statusText
//             };
//         } catch (error) {
//             return {
//                 isHealthy: false,
//                 error: error.message
//             };
//         }
//     }
// }

// // ✅ Export the instance
// export const apiService = new ApiService();


// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// class ApiService {
//     async makeRequest(endpoint, options = {}) {
//         const url = `${API_BASE_URL}${endpoint}`;

//         console.log('🚀 Making API request to:', url);

//         const config = {
//             headers: {
//                 'Content-Type': 'application/json',
//                 ...options.headers,
//             },
//             ...options,
//         };

//         try {
//             const response = await fetch(url, config);

//             console.log('📡 Response status:', response.status);

//             // Check if response is actually JSON
//             const contentType = response.headers.get('content-type');
//             if (!contentType || !contentType.includes('application/json')) {
//                 const textResponse = await response.text();
//                 console.error('❌ Expected JSON but got:', contentType);
//                 console.error('❌ Response body:', textResponse.substring(0, 200) + '...');

//                 // Check if it's an HTML error page
//                 if (textResponse.includes('<!DOCTYPE') || textResponse.includes('<html>')) {
//                     throw new Error(`Server returned HTML instead of JSON. Check if backend is running on ${API_BASE_URL}`);
//                 }

//                 throw new Error(`Server returned ${contentType} instead of JSON`);
//             }

//             const data = await response.json();

//             if (!response.ok) {
//                 console.error('❌ API Error:', data);
//                 throw new Error(data.message || `HTTP error! status: ${response.status}`);
//             }

//             console.log('✅ API Success:', data);
//             return data;
//         } catch (error) {
//             console.error('🔥 API Request failed:', {
//                 url,
//                 error: error.message
//             });

//             // Provide more helpful error messages
//             if (error.message.includes('Failed to fetch')) {
//                 throw new Error(`Cannot connect to backend server at ${API_BASE_URL}. Make sure your backend is running.`);
//             }

//             throw error;
//         }
//     }

//     // ✅ COURSE APIs - Fixed to match your backend routes
//     async getAllModules() {
//         try {
//             console.log('📚 Fetching all available courses from /api/users/courses/available');
//             return await this.makeRequest('/api/users/courses/available');
//         } catch (error) {
//             console.error('Error fetching courses:', error);
//             throw new Error(`Failed to load courses: ${error.message}`);
//         }
//     }

//     async getAllCourses() {
//         try {
//             console.log('📚 Fetching all available courses from /api/users/courses/available');
//             return await this.makeRequest('/api/users/courses/available');
//         } catch (error) {
//             console.error('Error fetching courses:', error);
//             throw new Error(`Failed to load courses: ${error.message}`);
//         }
//     }

//     // ✅ FIXED: Get single module/course data
//     async getModule(courseId) {
//         if (!courseId) {
//             throw new Error('Course ID is required');
//         }

//         try {
//             console.log(`📚 Fetching course data for courseId: ${courseId}`);
//             // First, get the course basic info from available courses
//             const courses = await this.getAllModules();
//             const course = courses.find(c => (c._id || c.id) === courseId);
            
//             if (!course) {
//                 throw new Error('Course not found');
//             }
            
//             return course;
//         } catch (error) {
//             console.error(`Error fetching course ${courseId}:`, error);
//             throw new Error(`Failed to load course: ${error.message}`);
//         }
//     }

//     async getCourse(courseId) {
//         return this.getModule(courseId);
//     }

//     // ✅ FIXED: Get module content - this was the main issue
//     async getModuleContent(courseId) {
//         if (!courseId) {
//             throw new Error('Course ID is required');
//         }

//         try {
//             console.log(`📚 Fetching all content for course: ${courseId}`);
            
//             // Since your backend has courses/:courseId/content/:contentId structure,
//             // we need to fetch all content types for this course
//             const contentTypes = ['overview', 'pre_assessment', 'video', 'post_assessment'];
//             const contentPromises = contentTypes.map(async (contentType) => {
//                 try {
//                     const content = await this.makeRequest(`/api/courses/${courseId}/content/${contentType}`);
//                     return { ...content, type: contentType };
//                 } catch (error) {
//                     console.warn(`Content ${contentType} not found for course ${courseId}:`, error.message);
//                     return null; // Return null if content doesn't exist
//                 }
//             });

//             const allContent = await Promise.all(contentPromises);
//             // Filter out null values (content that doesn't exist)
//             return allContent.filter(content => content !== null);
//         } catch (error) {
//             console.error(`Error fetching course content ${courseId}:`, error);
//             throw new Error(`Failed to load course content: ${error.message}`);
//         }
//     }

//     // Alternative method if you want to fetch content by specific type
//     async getCourseContentByType(courseId, contentType) {
//         if (!courseId || !contentType) {
//             throw new Error('Course ID and content type are required');
//         }

//         try {
//             console.log(`📚 Fetching ${contentType} content for course: ${courseId}`);
//             return await this.makeRequest(`/api/courses/${courseId}/content/${contentType}`);
//         } catch (error) {
//             console.error(`Error fetching ${contentType} content for course ${courseId}:`, error);
//             throw new Error(`Failed to load ${contentType} content: ${error.message}`);
//         }
//     }

//     // ✅ USER ENROLLMENT APIs - Matching your userRoutes.js
//     async enrollInCourse(courseId) {
//         if (!courseId) {
//             throw new Error('Course ID is required');
//         }

//         try {
//             console.log(`👤 Enrolling user in course: ${courseId}`);
//             return await this.makeRequest('/api/users/enroll', {
//                 method: 'POST',
//                 body: JSON.stringify({ courseId }),
//             });
//         } catch (error) {
//             console.error('Error enrolling in course:', error);
//             throw new Error(`Failed to enroll in course: ${error.message}`);
//         }
//     }

//     async getUserEnrollments() {
//         try {
//             console.log('👤 Fetching user enrollments');
//             return await this.makeRequest('/api/users/enrollments', {
//                 method: 'GET',
//             });
//         } catch (error) {
//             console.error('Error fetching enrollments:', error);
//             throw new Error(`Failed to load enrollments: ${error.message}`);
//         }
//     }

//     async getUserLearningProgress() {
//         try {
//             console.log('📊 Fetching user learning progress');
//             return await this.makeRequest('/api/users/progress');
//         } catch (error) {
//             console.error('Error fetching user progress:', error);
//             // Return empty progress instead of throwing error
//             return { progress: [] };
//         }
//     }

//     async syncUser(userData) {
//         try {
//             console.log('👤 Syncing user data');
//             return await this.makeRequest('/api/users/sync', {
//                 method: 'POST',
//                 body: JSON.stringify(userData),
//             });
//         } catch (error) {
//             console.error('Error syncing user:', error);
//             throw new Error(`Failed to sync user: ${error.message}`);
//         }
//     }

//     // ✅ COURSE MANAGEMENT APIs
//     async createCourse(courseData) {
//         try {
//             console.log('📚 Creating new course');
//             return await this.makeRequest('/api/courses', {
//                 method: 'POST',
//                 body: JSON.stringify(courseData),
//             });
//         } catch (error) {
//             console.error('Error creating course:', error);
//             throw new Error(`Failed to create course: ${error.message}`);
//         }
//     }

//     async updateCourse(courseId, courseData) {
//         if (!courseId) {
//             throw new Error('Course ID is required');
//         }

//         try {
//             console.log(`📚 Updating course: ${courseId}`);
//             return await this.makeRequest(`/api/courses/${courseId}`, {
//                 method: 'PUT',
//                 body: JSON.stringify(courseData),
//             });
//         } catch (error) {
//             console.error('Error updating course:', error);
//             throw new Error(`Failed to update course: ${error.message}`);
//         }
//     }

//     async createCourseContent(courseId, contentData) {
//         if (!courseId) {
//             throw new Error('Course ID is required');
//         }

//         try {
//             console.log(`📚 Creating content for course: ${courseId}`);
//             return await this.makeRequest(`/api/courses/${courseId}/content`, {
//                 method: 'POST',
//                 body: JSON.stringify(contentData),
//             });
//         } catch (error) {
//             console.error('Error creating course content:', error);
//             throw new Error(`Failed to create course content: ${error.message}`);
//         }
//     }

//     async getCourseLearningPath() {
//         try {
//             console.log('📚 Fetching course learning path');
//             return await this.makeRequest('/api/courses/learning-path');
//         } catch (error) {
//             console.error('Error fetching learning path:', error);
//             throw new Error(`Failed to load learning path: ${error.message}`);
//         }
//     }

//     // ✅ PROGRESS & ASSESSMENT APIs
//     async updateProgress(courseId, progressData) {
//         if (!courseId || !progressData) {
//             throw new Error('Course ID and progress data are required');
//         }

//         try {
//             console.log(`📊 Updating progress for course: ${courseId}`);
//             return await this.makeRequest(`/api/progress/courses/${courseId}`, {
//                 method: 'POST',
//                 body: JSON.stringify(progressData),
//             });
//         } catch (error) {
//             console.error('Error updating progress:', error);
//             throw new Error(`Failed to update progress: ${error.message}`);
//         }
//     }

//     async getUserProgress(courseId, userId) {
//         if (!courseId || !userId) {
//             throw new Error('Course ID and User ID are required');
//         }

//         try {
//             console.log(`📊 Fetching progress for course: ${courseId}, user: ${userId}`);
//             return await this.makeRequest(`/api/progress?userId=${userId}/courses/${courseId}`);
//         } catch (error) {
//             console.error('Error fetching user progress:', error);
//             // Don't throw error for progress - return empty progress instead
//             return { progress: null };
//         }
//     }

//     // Assessment APIs
//     async getAssessment(courseId, type) {
//         if (!courseId || !type) {
//             throw new Error('Course ID and assessment type are required');
//         }

//         try {
//             console.log(`📝 Fetching ${type} assessment for course: ${courseId}`);
//             return await this.makeRequest(`/api/assessments/course/${courseId}/${type}`);
//         } catch (error) {
//             console.error('Error fetching assessment:', error);
//             throw new Error(`Failed to load ${type} assessment: ${error.message}`);
//         }
//     }

//     async submitAssessment(assessmentData) {
//         if (!assessmentData) {
//             throw new Error('Assessment data is required');
//         }

//         try {
//             console.log('📝 Submitting assessment');
//             return await this.makeRequest('/api/assessments/submit', {
//                 method: 'POST',
//                 body: JSON.stringify(assessmentData),
//             });
//         } catch (error) {
//             console.error('Error submitting assessment:', error);
//             throw new Error(`Failed to submit assessment: ${error.message}`);
//         }
//     }

//     // Health check method
//     async checkBackendHealth() {
//         try {
//             console.log('🏥 Checking backend health');
//             const response = await fetch(`${API_BASE_URL}/api/users/courses/available`);
//             return {
//                 isHealthy: response.ok,
//                 status: response.status,
//                 statusText: response.statusText
//             };
//         } catch (error) {
//             return {
//                 isHealthy: false,
//                 error: error.message
//             };
//         }
//     }
// }

// // ✅ Export the instance
// export const apiService = new ApiService();




// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// class ApiService {
//     async makeRequest(endpoint, options = {}) {
//         const url = `${API_BASE_URL}${endpoint}`;

//         console.log('🚀 Making API request to:', url);

//         const config = {
//             headers: {
//                 'Content-Type': 'application/json',
//                 ...options.headers,
//             },
//             ...options,
//         };

//         try {
//             const response = await fetch(url, config);

//             console.log('📡 Response status:', response.status);

//             // Check if response is actually JSON
//             const contentType = response.headers.get('content-type');
//             if (!contentType || !contentType.includes('application/json')) {
//                 const textResponse = await response.text();
//                 console.error('❌ Expected JSON but got:', contentType);
//                 console.error('❌ Response body:', textResponse.substring(0, 200) + '...');

//                 // Check if it's an HTML error page
//                 if (textResponse.includes('<!DOCTYPE') || textResponse.includes('<html>')) {
//                     throw new Error(`Server returned HTML instead of JSON. Check if backend is running on ${API_BASE_URL}`);
//                 }

//                 throw new Error(`Server returned ${contentType} instead of JSON`);
//             }

//             const data = await response.json();

//             if (!response.ok) {
//                 console.error('❌ API Error:', data);
//                 throw new Error(data.message || `HTTP error! status: ${response.status}`);
//             }

//             console.log('✅ API Success:', data);
//             return data;
//         } catch (error) {
//             console.error('🔥 API Request failed:', {
//                 url,
//                 error: error.message
//             });

//             // Provide more helpful error messages
//             if (error.message.includes('Failed to fetch')) {
//                 throw new Error(`Cannot connect to backend server at ${API_BASE_URL}. Make sure your backend is running.`);
//             }

//             throw error;
//         }
//     }

//     // ✅ COURSE APIs - Fixed to match your backend routes
//     async getAllModules() {
//         try {
//             console.log('📚 Fetching all available courses from /api/users/courses/available');
//             return await this.makeRequest('/api/users/courses/available');
//         } catch (error) {
//             console.error('Error fetching courses:', error);
//             throw new Error(`Failed to load courses: ${error.message}`);
//         }
//     }
//     //     async getAllModules() {
//     //     const res = await fetch('}/api/users/courses/available');
//     //     const data = await res.json();
//     //     return data.modules; // Ensure this is an array
//     // }



//     async getAllCourses() {
//         try {
//             console.log('📚 Fetching all available courses from /api/users/courses/available');
//             return await this.makeRequest('/api/users/courses/available');
//         } catch (error) {
//             console.error('Error fetching courses:', error);
//             throw new Error(`Failed to load courses: ${error.message}`);
//         }
//     }

//     // ✅ FIXED: Get single module/course data
//     // async getModule(courseId) {
//     //     if (!courseId) {
//     //         throw new Error('Course ID is required');
//     //     }

//     //     try {
//     //         console.log(`📚 Fetching course data for courseId: ${courseId}`);
//     //         // First, get the course basic info from available courses
//     //         const modules = await this.getAllModules();
//     //         const course = modules.find(c => (c._id || c.id) === courseId);
            
//     //         if (!course) {
//     //             throw new Error('Course not found');
//     //         }
            
//     //         return course;
//     //     } catch (error) {
//     //         console.error(`Error fetching course ${courseId}:`, error);
//     //         throw new Error(`Failed to load course: ${error.message}`);
//     //     }
//     // }
//     async getModule(courseId) {
//     if (!courseId) {
//         throw new Error('Course ID is required');
//     }

//     try {
//         console.log(`📚 Fetching course data for courseId: ${courseId}`);

//         // Get all modules
//         const courses = await this.getAllModules();

//         // Make sure courses is an array
//         if (!Array.isArray(courses)) {
//             throw new Error('getAllModules did not return an array');
//         }

//         // Find the course by id
//         const course = courses.find(c => (c._id || c.id) === courseId);

//         if (!course) {
//             throw new Error('Course not found');
//         }

//         return course;
//     } catch (error) {
//         console.error(`Error fetching course ${courseId}:`, error);
//         throw new Error(`Failed to load course: ${error.message}`);
//     }
// }


//     async getCourse(courseId) {
//         return this.getModule(courseId);
//     }

//     // ✅ FIXED: Get module content - updated to match your backend structure
//     async getModuleContent(courseId) {
//         if (!courseId) {
//             throw new Error('Course ID is required');
//         }

//         try {
//             console.log(`📚 Fetching all content for course: ${courseId}`);
            
//             // First, we need to get the course data to find associated content IDs
//             // This assumes your course data includes content references
//             const course = await this.getModule(courseId);
            
//             if (!course || !course.content || !Array.isArray(course.content)) {
//                 console.warn(`No content found for course ${courseId}`);
//                 return [];
//             }

//             // Fetch each content item by its ID
//             const contentPromises = course.content.map(async (contentRef) => {
//                 try {
//                     // contentRef could be an ID string or an object with _id
//                     const contentId = typeof contentRef === 'string' ? contentRef : (contentRef._id || contentRef.id);
                    
//                     if (!contentId) {
//                         console.warn('Invalid content reference:', contentRef);
//                         return null;
//                     }

//                     console.log(`📚 Fetching content: ${contentId}`);
//                     const content = await this.makeRequest(`/api/content/${contentId}`);
//                     return content;
//                 } catch (error) {
//                     console.warn(`Content not found:`, error.message);
//                     return null;
//                 }
//             });

//             const allContent = await Promise.all(contentPromises);
//             // Filter out null values (content that doesn't exist)
//             return allContent.filter(content => content !== null);
//         } catch (error) {
//             console.error(`Error fetching course content ${courseId}:`, error);
//             throw new Error(`Failed to load course content: ${error.message}`);
//         }
//     }

//     // ✅ NEW: Get specific content by ID (matching your backend)
//     async getContentById(contentId) {
//         if (!contentId) {
//             throw new Error('Content ID is required');
//         }

//         try {
//             console.log(`📚 Fetching content: ${contentId}`);
//             return await this.makeRequest(`/api/content/${contentId}`);
//         } catch (error) {
//             console.error(`Error fetching content ${contentId}:`, error);
//             throw new Error(`Failed to load content: ${error.message}`);
//         }
//     }

//     // ✅ NEW: Alternative approach - if your course doesn't have content references
//     // You might need a backend endpoint to get content by courseId and type
//     async getModuleContentAlternative(courseId) {
//         if (!courseId) {
//             throw new Error('Course ID is required');
//         }

//         try {
//             console.log(`📚 Fetching content by course filter: ${courseId}`);
            
//             // This would require a new backend endpoint like:
//             // GET /api/content?courseId=${courseId}
//             return await this.makeRequest(`/api/content?courseId=${courseId}`);
//         } catch (error) {
//             console.error(`Error fetching course content ${courseId}:`, error);
//             throw new Error(`Failed to load course content: ${error.message}`);
//         }
//     }

//     // ✅ USER ENROLLMENT APIs - Matching your userRoutes.js
//     async enrollInCourse(courseId) {
//         if (!courseId) {
//             throw new Error('Course ID is required');
//         }

//         try {
//             console.log(`👤 Enrolling user in course: ${courseId}`);
//             return await this.makeRequest('/api/users/enroll', {
//                 method: 'POST',
//                 body: JSON.stringify({ courseId }),
//             });
//         } catch (error) {
//             console.error('Error enrolling in course:', error);
//             throw new Error(`Failed to enroll in course: ${error.message}`);
//         }
//     }

//     async getUserEnrollments() {
//         try {
//             console.log('👤 Fetching user enrollments');
//             return await this.makeRequest('/api/users/enrollments', {
//                 method: 'GET',
//             });
//         } catch (error) {
//             console.error('Error fetching enrollments:', error);
//             throw new Error(`Failed to load enrollments: ${error.message}`);
//         }
//     }

//     async getUserLearningProgress() {
//         try {
//             console.log('📊 Fetching user learning progress');
//             return await this.makeRequest('/api/users/progress');
//         } catch (error) {
//             console.error('Error fetching user progress:', error);
//             // Return empty progress instead of throwing error
//             return { progress: [] };
//         }
//     }

//     async syncUser(userData) {
//         try {
//             console.log('👤 Syncing user data');
//             return await this.makeRequest('/api/users/sync', {
//                 method: 'POST',
//                 body: JSON.stringify(userData),
//             });
//         } catch (error) {
//             console.error('Error syncing user:', error);
//             throw new Error(`Failed to sync user: ${error.message}`);
//         }
//     }

//     // ✅ COURSE MANAGEMENT APIs
//     async createCourse(courseData) {
//         try {
//             console.log('📚 Creating new course');
//             return await this.makeRequest('/api/courses', {
//                 method: 'POST',
//                 body: JSON.stringify(courseData),
//             });
//         } catch (error) {
//             console.error('Error creating course:', error);
//             throw new Error(`Failed to create course: ${error.message}`);
//         }
//     }

//     async updateCourse(courseId, courseData) {
//         if (!courseId) {
//             throw new Error('Course ID is required');
//         }

//         try {
//             console.log(`📚 Updating course: ${courseId}`);
//             return await this.makeRequest(`/api/courses/${courseId}`, {
//                 method: 'PUT',
//                 body: JSON.stringify(courseData),
//             });
//         } catch (error) {
//             console.error('Error updating course:', error);
//             throw new Error(`Failed to update course: ${error.message}`);
//         }
//     }

//     async createCourseContent(courseId, contentData) {
//         if (!courseId) {
//             throw new Error('Course ID is required');
//         }

//         try {
//             console.log(`📚 Creating content for course: ${courseId}`);
//             return await this.makeRequest(`/api/courses/${courseId}/content`, {
//                 method: 'POST',
//                 body: JSON.stringify(contentData),
//             });
//         } catch (error) {
//             console.error('Error creating course content:', error);
//             throw new Error(`Failed to create course content: ${error.message}`);
//         }
//     }

//     async getCourseLearningPath() {
//         try {
//             console.log('📚 Fetching course learning path');
//             return await this.makeRequest('/api/courses/learning-path');
//         } catch (error) {
//             console.error('Error fetching learning path:', error);
//             throw new Error(`Failed to load learning path: ${error.message}`);
//         }
//     }

//     // ✅ PROGRESS & ASSESSMENT APIs - Fixed to match your progress routes
//     async updateProgress(courseId, progressData) {
//         if (!courseId || !progressData) {
//             throw new Error('Course ID and progress data are required');
//         }

//         try {
//             console.log(`📊 Updating progress for course: ${courseId}`);
//             // Using your progress routes structure
//             return await this.makeRequest(`/api/progress/course/${courseId}`, {
//                 method: 'POST',
//                 body: JSON.stringify(progressData),
//             });
//         } catch (error) {
//             console.error('Error updating progress:', error);
//             throw new Error(`Failed to update progress: ${error.message}`);
//         }
//     }

//     async getUserProgress(courseId, userId) {
//         if (!courseId) {
//             throw new Error('Course ID is required');
//         }

//         try {
//             console.log(`📊 Fetching progress for course: ${courseId}`);
//             // Using your progress routes - user ID comes from auth middleware
//             return await this.makeRequest(`/api/progress/course/${courseId}`);
//         } catch (error) {
//             console.error('Error fetching user progress:', error);
//             // Don't throw error for progress - return empty progress instead
//             return { progress: null };
//         }
//     }

//     // ✅ NEW: Content-specific progress methods to match your backend
//     async startContent(contentId) {
//         if (!contentId) {
//             throw new Error('Content ID is required');
//         }

//         try {
//             console.log(`📊 Starting content: ${contentId}`);
//             return await this.makeRequest(`/api/progress/content/${contentId}/start`, {
//                 method: 'POST',
//             });
//         } catch (error) {
//             console.error('Error starting content:', error);
//             throw new Error(`Failed to start content: ${error.message}`);
//         }
//     }

//     async markContentComplete(contentId, completionData = {}) {
//         if (!contentId) {
//             throw new Error('Content ID is required');
//         }

//         try {
//             console.log(`📊 Marking content complete: ${contentId}`);
//             return await this.makeRequest(`/api/progress/content/${contentId}/complete`, {
//                 method: 'POST',
//                 body: JSON.stringify(completionData),
//             });
//         } catch (error) {
//             console.error('Error marking content complete:', error);
//             throw new Error(`Failed to mark content complete: ${error.message}`);
//         }
//     }

//     // ✅ Video-specific progress method for your video watched functionality
//     async updateVideoProgress(contentId, isWatched) {
//         try {
//             console.log(`📹 Updating video progress for content: ${contentId}, watched: ${isWatched}`);
            
//             if (isWatched) {
//                 // Mark video as complete
//                 return await this.markContentComplete(contentId, { 
//                     type: 'video',
//                     videoWatched: true 
//                 });
//             } else {
//                 // Start video (mark as in progress)
//                 return await this.startContent(contentId);
//             }
//         } catch (error) {
//             console.error('Error updating video progress:', error);
//             throw new Error(`Failed to update video progress: ${error.message}`);
//         }
//     }

//     // Assessment APIs
//     async getAssessment(courseId, type) {
//         if (!courseId || !type) {
//             throw new Error('Course ID and assessment type are required');
//         }

//         try {
//             console.log(`📝 Fetching ${type} assessment for course: ${courseId}`);
//             return await this.makeRequest(`/api/assessments/course/${courseId}/${type}`);
//         } catch (error) {
//             console.error('Error fetching assessment:', error);
//             throw new Error(`Failed to load ${type} assessment: ${error.message}`);
//         }
//     }

//     async submitAssessment(assessmentData) {
//         if (!assessmentData) {
//             throw new Error('Assessment data is required');
//         }

//         try {
//             console.log('📝 Submitting assessment');
//             return await this.makeRequest('/api/assessments/submit', {
//                 method: 'POST',
//                 body: JSON.stringify(assessmentData),
//             });
//         } catch (error) {
//             console.error('Error submitting assessment:', error);
//             throw new Error(`Failed to submit assessment: ${error.message}`);
//         }
//     }

//     // Health check method
//     async checkBackendHealth() {
//         try {
//             console.log('🏥 Checking backend health');
//             const response = await fetch(`${API_BASE_URL}/api/users/courses/available`);
//             return {
//                 isHealthy: response.ok,
//                 status: response.status,
//                 statusText: response.statusText
//             };
//         } catch (error) {
//             return {
//                 isHealthy: false,
//                 error: error.message
//             };
//         }
//     }
// }

// // ✅ Export the instance
// export const apiService = new ApiService();




// services/api.js - Complete API service for backend integration

import axios from 'axios';
import { auth } from '@clerk/nextjs';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    try {
      // For client-side requests
      if (typeof window !== 'undefined') {
        const { getToken } = await import('@clerk/nextjs');
        const token = await getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
    } catch (error) {
      console.error('Error getting auth token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    
    // Handle specific error cases
    if (error.response?.status === 401) {
      console.error('Authentication failed');
      // Optionally redirect to login
    } else if (error.response?.status === 403) {
      console.error('Access forbidden');
    } else if (error.response?.status >= 500) {
      console.error('Server error');
    }
    
    return Promise.reject(error);
  }
);

// Module API methods
export const moduleAPI = {
  // Get all modules (public)
  getAllModules: async () => {
    try {
      const response = await api.get('/modules');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch modules');
    }
  },
  
  // Get modules with user progress (requires auth)
  getModulesWithProgress: async () => {
    try {
      const response = await api.get('/modules/with-progress/all');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch modules with progress');
    }
  },
  
  // Get single module by ID
  getModuleById: async (id) => {
    try {
      const response = await api.get(`/modules/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch module');
    }
  },
  
  // Get module with user progress
  getModuleWithProgress: async (id) => {
    try {
      const response = await api.get(`/modules/${id}/with-progress`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch module with progress');
    }
  },
};

// User Progress API methods
export const progressAPI = {
  // Get all user progress
  getAllProgress: async () => {
    try {
      const response = await api.get('/user-progress');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch user progress');
    }
  },
  
  // Get completion statistics
  getCompletionStats: async () => {
    try {
      const response = await api.get('/user-progress/stats');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch completion stats');
    }
  },
  
  // Get progress for specific module
  getModuleProgress: async (moduleId) => {
    try {
      const response = await api.get(`/user-progress/${moduleId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch module progress');
    }
  },
  
  // Update video watched status
  updateVideoProgress: async (moduleId, watched, additionalData = {}) => {
    try {
      const response = await api.put(`/user-progress/${moduleId}/video`, {
        watched,
        ...additionalData
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update video progress');
    }
  },
  
  // Update last accessed time
  updateLastAccessed: async (moduleId) => {
    try {
      const response = await api.put(`/user-progress/${moduleId}/access`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update last accessed');
    }
  },
  
  // Reset all progress (demo)
  resetAllProgress: async () => {
    try {
      const response = await api.delete('/user-progress/reset/all');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to reset progress');
    }
  },
  
  // Reset specific module progress
  resetModuleProgress: async (moduleId) => {
    try {
      const response = await api.delete(`/user-progress/${moduleId}/reset`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to reset module progress');
    }
  },
};

// Assessment API methods
export const assessmentAPI = {
  // Get assessment questions
  getAssessment: async (moduleId, type) => {
    try {
      const response = await api.get(`/assessments/${moduleId}/${type}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch assessment');
    }
  },
  
  // Submit assessment answers
  submitAssessment: async (moduleId, type, data) => {
    try {
      const response = await api.post(`/assessments/${moduleId}/${type}/submit`, data);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to submit assessment');
    }
  },
  
  // Get assessment history
  getAssessmentHistory: async (params = {}) => {
    try {
      const response = await api.get('/assessments/history', { params });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch assessment history');
    }
  },
  
  // Get specific submission details
  getSubmissionDetails: async (submissionId) => {
    try {
      const response = await api.get(`/assessments/submissions/${submissionId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch submission details');
    }
  },
};

// Admin API methods (for future use)
export const adminAPI = {
  // Create module
  createModule: async (moduleData) => {
    try {
      const response = await api.post('/modules', moduleData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create module');
    }
  },
  
  // Update module
  updateModule: async (id, moduleData) => {
    try {
      const response = await api.put(`/modules/${id}`, moduleData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update module');
    }
  },
  
  // Create assessment
  createAssessment: async (assessmentData) => {
    try {
      const response = await api.post('/assessments', assessmentData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create assessment');
    }
  },
};

// Utility functions
export const apiUtils = {
  // Handle API errors consistently
  handleError: (error, fallbackMessage = 'An error occurred') => {
    console.error('API Error:', error);
    
    if (error.response) {
      // Server responded with error status
      return error.response.data?.message || fallbackMessage;
    } else if (error.request) {
      // Network error
      return 'Network error. Please check your connection.';
    } else {
      // Other error
      return error.message || fallbackMessage;
    }
  },
  
  // Check if user is authenticated
  isAuthenticated: () => {
    return typeof window !== 'undefined' && window.Clerk?.user;
  },
  
  // Format error for user display
  formatErrorMessage: (error) => {
    const message = apiUtils.handleError(error);
    return {
      title: 'Error',
      message,
      type: 'error'
    };
  }
};

export default api;