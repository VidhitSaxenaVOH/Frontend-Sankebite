// 'use client'

// import { useState, useEffect } from 'react'
// import { useRouter } from 'next/navigation';

// // Sample MCQ questions for different modules
// const assessmentQuestions: Record<number, {
//   title: string;
//   questions: {
//     id: number;
//     question: string;
//     options: string[];
//     correctAnswer: number;
//   }[];
// }> = {
//   1: {
//     title: 'Figma UI/UX Design Pre-Assessment',
//     questions: [
//       {
//         id: 1,
//         question: 'What is the primary purpose of wireframing in UI/UX design?',
//         options: [
//           'To add colors and visual styling',
//           'To create the basic structure and layout',
//           'To write code for the interface',
//           'To test user interactions'
//         ],
//         correctAnswer: 1
//       },
//       {
//         id: 2,
//         question: 'Which Figma feature allows you to create reusable design elements?',
//         options: [
//           'Layers',
//           'Components',
//           'Frames',
//           'Pages'
//         ],
//         correctAnswer: 1
//       },
//       {
//         id: 3,
//         question: 'What does UX stand for in design?',
//         options: [
//           'User Experience',
//           'User Extension',
//           'Universal Experience',
//           'Unified Extension'
//         ],
//         correctAnswer: 0
//       }
//     ]
//   },
//   2: {
//     title: 'React Fundamentals Pre-Assessment',
//     questions: [
//       {
//         id: 1,
//         question: 'What is React primarily used for?',
//         options: [
//           'Backend server development',
//           'Database management',
//           'Building user interfaces',
//           'Mobile app testing'
//         ],
//         correctAnswer: 2
//       },
//       {
//         id: 2,
//         question: 'What is JSX in React?',
//         options: [
//           'A database query language',
//           'A syntax extension for JavaScript',
//           'A CSS framework',
//           'A testing library'
//         ],
//         correctAnswer: 1
//       },
//       {
//         id: 3,
//         question: 'Which hook is used to manage state in functional components?',
//         options: [
//           'useEffect',
//           'useState',
//           'useContext',
//           'useReducer'
//         ],
//         correctAnswer: 1
//       }
//     ]
//   },
//   3: {
//     title: 'Python Data Science Pre-Assessment',
//     questions: [
//       {
//         id: 1,
//         question: 'Which library is commonly used for data manipulation in Python?',
//         options: [
//           'NumPy',
//           'Pandas',
//           'Matplotlib',
//           'Seaborn'
//         ],
//         correctAnswer: 1
//       },
//       {
//         id: 2,
//         question: 'What does CSV stand for?',
//         options: [
//           'Computer System Values',
//           'Comma Separated Values',
//           'Central Server Variables',
//           'Code Structure Verification'
//         ],
//         correctAnswer: 1
//       },
//       {
//         id: 3,
//         question: 'Which Python library is primarily used for numerical computing?',
//         options: [
//           'Pandas',
//           'Matplotlib',
//           'NumPy',
//           'Seaborn'
//         ],
//         correctAnswer: 2
//       }
//     ]
//   }
// };

// // Add more modules as needed (4, 5, 6) with similar structure

// // Utility functions for localStorage management
// const getStoredProgress = () => {
//   if (typeof window !== 'undefined') {
//     try {
//       const stored = localStorage.getItem('moduleProgress');
//       return stored ? JSON.parse(stored) : {};
//     } catch (error) {
//       console.error('Error loading progress from localStorage:', error);
//       return {};
//     }
//   }
//   return {};
// };

// const setStoredProgress = (progress: any) => {
//   if (typeof window !== 'undefined') {
//     try {
//       localStorage.setItem('moduleProgress', JSON.stringify(progress));
//       window.dispatchEvent(new CustomEvent('moduleProgressUpdate', { 
//         detail: progress 
//       }));
//     } catch (error) {
//       console.error('Error saving progress to localStorage:', error);
//     }
//   }
// };

// interface PreAssessmentPageProps {
//   params: { id: string };
// }

// export default function PreAssessmentPage({ params }: PreAssessmentPageProps) {
//   const router = useRouter();
//   const moduleId = parseInt(params.id);
  
//   const [answers, setAnswers] = useState<Record<number, number>>({});
//   const [submitted, setSubmitted] = useState(false);
//   const [score, setScore] = useState(0);
//   const [showResults, setShowResults] = useState(false);
//   const [moduleProgress, setModuleProgress] = useState<any>({});
//   const [timeRemaining, setTimeRemaining] = useState(600); // 10 minutes
//   const [isTimerActive, setIsTimerActive] = useState(true);

//   const currentAssessment = assessmentQuestions[moduleId];

//   // Load progress and check if already completed
//   useEffect(() => {
//     const storedProgress = getStoredProgress();
//     setModuleProgress(storedProgress);
    
//     if (storedProgress[moduleId]?.preAssessmentCompleted) {
//       setSubmitted(true);
//       setShowResults(true);
//       setIsTimerActive(false);
//     }
//   }, [moduleId]);

//   // Timer countdown
//   useEffect(() => {
//     if (!isTimerActive || submitted) return;

//     const timer = setInterval(() => {
//       setTimeRemaining((prev) => {
//         if (prev <= 1) {
//           handleSubmit();
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [isTimerActive, submitted]);

//   // Format time display
//   const formatTime = (seconds: number) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs.toString().padStart(2, '0')}`;
//   };

//   // Handle answer selection
//   const handleAnswerSelect = (questionId: number, answerIndex: number) => {
//     if (submitted) return;
//     setAnswers(prev => ({
//       ...prev,
//       [questionId]: answerIndex
//     }));
//   };

//   // Calculate score
//   const calculateScore = () => {
//     if (!currentAssessment) return 0;
    
//     let correct = 0;
//     currentAssessment.questions.forEach(question => {
//       if (answers[question.id] === question.correctAnswer) {
//         correct++;
//       }
//     });
//     return Math.round((correct / currentAssessment.questions.length) * 100);
//   };

//   // Handle quiz submission
//   const handleSubmit = () => {
//     if (submitted) return;

//     const finalScore = calculateScore();
//     setScore(finalScore);
//     setSubmitted(true);
//     setShowResults(true);
//     setIsTimerActive(false);

//     // Update progress in localStorage
//     const updatedProgress = {
//       ...moduleProgress,
//       [moduleId]: {
//         ...moduleProgress[moduleId],
//         preAssessmentCompleted: true,
//         preAssessmentScore: finalScore
//       }
//     };

//     // Check if module is now complete
//     const moduleData = updatedProgress[moduleId];
//     if (moduleData) {
//       updatedProgress[moduleId].isCompleted = 
//         moduleData.preAssessmentCompleted && 
//         moduleData.videoWatched && 
//         moduleData.postAssessmentCompleted;
//     }

//     setModuleProgress(updatedProgress);
//     setStoredProgress(updatedProgress);
//   };

//   // Navigate back to module content
//   const handleBackToModule = () => {
//     router.push(`/test-module/content/${moduleId}`);
//   };

//   // Navigate to next section
//   const handleContinue = () => {
//     router.push(`/test-module/content/${moduleId}`);
//   };

//   if (!currentAssessment) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <h1 className="text-2xl font-bold text-gray-800 mb-4">Assessment Not Found</h1>
//           <p className="text-gray-600 mb-4">Module {moduleId} assessment is not available.</p>
//           <button
//             onClick={() => router.push('/test-module')}
//             className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
//           >
//             Back to Modules
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 mt-16">
//       {/* Header */}
//       <div className="bg-blue-600 text-white py-6">
//         <div className="max-w-4xl mx-auto px-4">
//           <div className="flex justify-between items-center">
//             <div>
//               <h1 className="text-2xl font-bold">{currentAssessment.title}</h1>
//               <p className="text-blue-100">Module {moduleId} Pre-Assessment</p>
//             </div>
//             {!submitted && (
//               <div className="bg-blue-700 px-4 py-2 rounded-lg">
//                 <div className="text-sm">Time Remaining</div>
//                 <div className="text-xl font-bold">{formatTime(timeRemaining)}</div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       <div className="max-w-4xl mx-auto px-4 py-8">
//         {!showResults ? (
//           // Quiz Questions
//           <div className="space-y-6">
//             {currentAssessment.questions.map((question, index) => (
//               <div key={question.id} className="bg-white rounded-lg shadow-md p-6">
//                 <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                   {index + 1}. {question.question}
//                 </h3>
//                 <div className="space-y-3">
//                   {question.options.map((option, optionIndex) => (
//                     <label
//                       key={optionIndex}
//                       className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-colors ${
//                         answers[question.id] === optionIndex
//                           ? 'border-blue-500 bg-blue-50'
//                           : 'border-gray-200 hover:border-gray-300'
//                       }`}
//                     >
//                       <input
//                         type="radio"
//                         name={`question-${question.id}`}
//                         value={optionIndex}
//                         checked={answers[question.id] === optionIndex}
//                         onChange={() => handleAnswerSelect(question.id, optionIndex)}
//                         className="mr-3"
//                         disabled={submitted}
//                       />
//                       <span className="text-gray-700">{option}</span>
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             ))}

//             {/* Submit Button */}
//             <div className="flex justify-center space-x-4">
//               <button
//                 onClick={handleBackToModule}
//                 className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium"
//               >
//                 Back to Module
//               </button>
//               <button
//                 onClick={handleSubmit}
//                 disabled={Object.keys(answers).length !== currentAssessment.questions.length}
//                 className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium"
//               >
//                 Submit Assessment
//               </button>
//             </div>
//           </div>
//         ) : (
//           // Results Display
//           <div className="bg-white rounded-lg shadow-md p-8 text-center">
//             <div className="mb-6">
//               {score >= 70 ? (
//                 <div className="text-green-600">
//                   <svg className="w-16 h-16 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
//                     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//                   </svg>
//                   <h2 className="text-2xl font-bold text-green-600">Great Job!</h2>
//                 </div>
//               ) : (
//                 <div className="text-orange-600">
//                   <svg className="w-16 h-16 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
//                     <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//                   </svg>
//                   <h2 className="text-2xl font-bold text-orange-600">Keep Learning!</h2>
//                 </div>
//               )}
//             </div>

//             <div className="mb-6">
//               <div className="text-4xl font-bold text-gray-800 mb-2">{score}%</div>
//               <p className="text-gray-600">
//                 You scored {score}% on the pre-assessment
//               </p>
//               {score >= 70 ? (
//                 <p className="text-green-600 mt-2">Excellent! You're ready for the module content.</p>
//               ) : (
//                 <p className="text-orange-600 mt-2">Review the module content to improve your understanding.</p>
//               )}
//             </div>

//             {/* Detailed Results */}
//             <div className="mb-6 text-left">
//               <h3 className="text-lg font-semibold mb-4">Question Review:</h3>
//               <div className="space-y-3">
//                 {currentAssessment.questions.map((question, index) => {
//                   const userAnswer = answers[question.id];
//                   const isCorrect = userAnswer === question.correctAnswer;
//                   return (
//                     <div key={question.id} className={`p-3 rounded-lg border ${isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
//                       <div className="flex items-start gap-2">
//                         {isCorrect ? (
//                           <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
//                             <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                           </svg>
//                         ) : (
//                           <svg className="w-5 h-5 text-red-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
//                             <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
//                           </svg>
//                         )}
//                         <div className="flex-1">
//                           <p className="font-medium text-gray-800">Q{index + 1}: {question.question}</p>
//                           <p className={`text-sm mt-1 ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
//                             Your answer: {question.options[userAnswer]}
//                           </p>
//                           {!isCorrect && (
//                             <p className="text-sm text-green-700 mt-1">
//                               Correct answer: {question.options[question.correctAnswer]}
//                             </p>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>

//             <div className="flex justify-center space-x-4">
//               <button
//                 onClick={handleBackToModule}
//                 className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium"
//               >
//                 Back to Module
//               </button>
//               <button
//                 onClick={handleContinue}
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium"
//               >
//                 Continue to Module Content
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


// 'use client'

// import { useState, useEffect } from 'react'
// import { useRouter } from 'next/navigation';

// // Sample MCQ questions for different modules
// const assessmentQuestions: Record<number, {
//   title: string;
//   questions: {
//     id: number;
//     question: string;
//     options: string[];
//     correctAnswer: number;
//   }[];
// }> = {
//   1: {
//     title: 'Figma UI/UX Design Pre-Assessment',
//     questions: [
//       {
//         id: 1,
//         question: 'What is the primary purpose of wireframing in UI/UX design?',
//         options: [
//           'To add colors and visual styling',
//           'To create the basic structure and layout',
//           'To write code for the interface',
//           'To test user interactions'
//         ],
//         correctAnswer: 1
//       },
//       {
//         id: 2,
//         question: 'Which Figma feature allows you to create reusable design elements?',
//         options: [
//           'Layers',
//           'Components',
//           'Frames',
//           'Pages'
//         ],
//         correctAnswer: 1
//       },
//       {
//         id: 3,
//         question: 'What does UX stand for in design?',
//         options: [
//           'User Experience',
//           'User Extension',
//           'Universal Experience',
//           'Unified Extension'
//         ],
//         correctAnswer: 0
//       }
//     ]
//   },
//   2: {
//     title: 'React Fundamentals Pre-Assessment',
//     questions: [
//       {
//         id: 1,
//         question: 'What is React primarily used for?',
//         options: [
//           'Backend server development',
//           'Database management',
//           'Building user interfaces',
//           'Mobile app testing'
//         ],
//         correctAnswer: 2
//       },
//       {
//         id: 2,
//         question: 'What is JSX in React?',
//         options: [
//           'A database query language',
//           'A syntax extension for JavaScript',
//           'A CSS framework',
//           'A testing library'
//         ],
//         correctAnswer: 1
//       },
//       {
//         id: 3,
//         question: 'Which hook is used to manage state in functional components?',
//         options: [
//           'useEffect',
//           'useState',
//           'useContext',
//           'useReducer'
//         ],
//         correctAnswer: 1
//       }
//     ]
//   },
//   3: {
//     title: 'Python Data Science Pre-Assessment',
//     questions: [
//       {
//         id: 1,
//         question: 'Which library is commonly used for data manipulation in Python?',
//         options: [
//           'NumPy',
//           'Pandas',
//           'Matplotlib',
//           'Seaborn'
//         ],
//         correctAnswer: 1
//       },
//       {
//         id: 2,
//         question: 'What does CSV stand for?',
//         options: [
//           'Computer System Values',
//           'Comma Separated Values',
//           'Central Server Variables',
//           'Code Structure Verification'
//         ],
//         correctAnswer: 1
//       },
//       {
//         id: 3,
//         question: 'Which Python library is primarily used for numerical computing?',
//         options: [
//           'Pandas',
//           'Matplotlib',
//           'NumPy',
//           'Seaborn'
//         ],
//         correctAnswer: 2
//       }
//     ]
//   }
// };

// // Utility functions for localStorage management
// const getStoredProgress = () => {
//   if (typeof window !== 'undefined') {
//     try {
//       const stored = localStorage.getItem('moduleProgress');
//       return stored ? JSON.parse(stored) : {};
//     } catch (error) {
//       console.error('Error loading progress from localStorage:', error);
//       return {};
//     }
//   }
//   return {};
// };

// const setStoredProgress = (progress: any) => {
//   if (typeof window !== 'undefined') {
//     try {
//       localStorage.setItem('moduleProgress', JSON.stringify(progress));
//       window.dispatchEvent(new CustomEvent('moduleProgressUpdate', { 
//         detail: progress 
//       }));
//     } catch (error) {
//       console.error('Error saving progress to localStorage:', error);
//     }
//   }
// };

// interface PreAssessmentPageProps {
//   params: { id: string };
// }

// export default function PreAssessmentPage({ params }: PreAssessmentPageProps) {
//   const router = useRouter();
//   const moduleId = parseInt(params.id);
  
//   const [answers, setAnswers] = useState<Record<number, number>>({});
//   const [submitted, setSubmitted] = useState(false);
//   const [score, setScore] = useState(0);
//   const [showResults, setShowResults] = useState(false);
//   const [moduleProgress, setModuleProgress] = useState<any>({});
//   const [timeRemaining, setTimeRemaining] = useState(600); // 10 minutes
//   const [isTimerActive, setIsTimerActive] = useState(true);
//   const [showDetailedReview, setShowDetailedReview] = useState(false);

//   const currentAssessment = assessmentQuestions[moduleId];

//   // Load progress and check if already completed
//   useEffect(() => {
//     const storedProgress = getStoredProgress();
//     setModuleProgress(storedProgress);
    
//     if (storedProgress[moduleId]?.preAssessmentCompleted) {
//       setSubmitted(true);
//       setShowResults(true);
//       setIsTimerActive(false);
//     }
//   }, [moduleId]);

//   // Timer countdown
//   useEffect(() => {
//     if (!isTimerActive || submitted) return;

//     const timer = setInterval(() => {
//       setTimeRemaining((prev) => {
//         if (prev <= 1) {
//           handleSubmit();
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [isTimerActive, submitted]);

//   // Format time display
//   const formatTime = (seconds: number) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs.toString().padStart(2, '0')}`;
//   };

//   // Handle answer selection
//   const handleAnswerSelect = (questionId: number, answerIndex: number) => {
//     if (submitted) return;
//     setAnswers(prev => ({
//       ...prev,
//       [questionId]: answerIndex
//     }));
//   };

//   // Calculate score and stats
//   const calculateResults = () => {
//     if (!currentAssessment) return { score: 0, correct: 0, incorrect: 0, total: 0 };
    
//     let correct = 0;
//     currentAssessment.questions.forEach(question => {
//       if (answers[question.id] === question.correctAnswer) {
//         correct++;
//       }
//     });
    
//     const total = currentAssessment.questions.length;
//     const incorrect = total - correct;
//     const score = Math.round((correct / total) * 100);
    
//     return { score, correct, incorrect, total };
//   };

//   // Handle quiz submission
//   const handleSubmit = () => {
//     if (submitted) return;

//     const results = calculateResults();
//     setScore(results.score);
//     setSubmitted(true);
//     setShowResults(true);
//     setIsTimerActive(false);

//     // Update progress in localStorage
//     const updatedProgress = {
//       ...moduleProgress,
//       [moduleId]: {
//         ...moduleProgress[moduleId],
//         preAssessmentCompleted: true,
//         preAssessmentScore: results.score
//       }
//     };

//     // Check if module is now complete
//     const moduleData = updatedProgress[moduleId];
//     if (moduleData) {
//       updatedProgress[moduleId].isCompleted = 
//         moduleData.preAssessmentCompleted && 
//         moduleData.videoWatched && 
//         moduleData.postAssessmentCompleted;
//     }

//     setModuleProgress(updatedProgress);
//     setStoredProgress(updatedProgress);
//   };

//   // Navigate back to module content
//   const handleBackToModule = () => {
//     router.push(`/test-module/content/${moduleId}`);
//   };

//   // Navigate to next section
//   const handleContinue = () => {
//     router.push(`/test-module/content/${moduleId}`);
//   };

//   // Get performance level and message
//   const getPerformanceInfo = (score: number) => {
//     if (score >= 90) {
//       return {
//         level: 'Excellent',
//         message: 'Outstanding performance! You have excellent knowledge of the fundamentals.',
//         color: 'text-green-600',
//         bgColor: 'bg-green-50',
//         borderColor: 'border-green-200'
//       };
//     } else if (score >= 80) {
//       return {
//         level: 'Very Good',
//         message: 'Great job! You have a strong understanding of the key concepts.',
//         color: 'text-blue-600',
//         bgColor: 'bg-blue-50',
//         borderColor: 'border-blue-200'
//       };
//     } else if (score >= 70) {
//       return {
//         level: 'Good',
//         message: 'Well done! You have a good grasp of the basics.',
//         color: 'text-indigo-600',
//         bgColor: 'bg-indigo-50',
//         borderColor: 'border-indigo-200'
//       };
//     } else if (score >= 60) {
//       return {
//         level: 'Fair',
//         message: 'Not bad! You understand some concepts but could benefit from more study.',
//         color: 'text-yellow-600',
//         bgColor: 'bg-yellow-50',
//         borderColor: 'border-yellow-200'
//       };
//     } else {
//       return {
//         level: 'Needs Improvement',
//         message: 'Keep learning! Review the module content to strengthen your understanding.',
//         color: 'text-orange-600',
//         bgColor: 'bg-orange-50',
//         borderColor: 'border-orange-200'
//       };
//     }
//   };

//   if (!currentAssessment) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <h1 className="text-2xl font-bold text-gray-800 mb-4">Assessment Not Found</h1>
//           <p className="text-gray-600 mb-4">Module {moduleId} assessment is not available.</p>
//           <button
//             onClick={() => router.push('/test-module')}
//             className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
//           >
//             Back to Modules
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 mt-16">
//       {/* Header */}
//       <div className="bg-blue-600 text-white py-6">
//         <div className="max-w-4xl mx-auto px-4">
//           <div className="flex justify-between items-center">
//             <div>
//               <h1 className="text-2xl font-bold">{currentAssessment.title}</h1>
//               <p className="text-blue-100">Module {moduleId} Pre-Assessment</p>
//             </div>
//             {!submitted && (
//               <div className="bg-blue-700 px-4 py-2 rounded-lg">
//                 <div className="text-sm">Time Remaining</div>
//                 <div className="text-xl font-bold">{formatTime(timeRemaining)}</div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       <div className="max-w-4xl mx-auto px-4 py-8">
//         {!showResults ? (
//           // Quiz Questions
//           <div className="space-y-6">
//             {currentAssessment.questions.map((question, index) => (
//               <div key={question.id} className="bg-white rounded-lg shadow-md p-6">
//                 <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                   {index + 1}. {question.question}
//                 </h3>
//                 <div className="space-y-3">
//                   {question.options.map((option, optionIndex) => (
//                     <label
//                       key={optionIndex}
//                       className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-colors ${
//                         answers[question.id] === optionIndex
//                           ? 'border-blue-500 bg-blue-50'
//                           : 'border-gray-200 hover:border-gray-300'
//                       }`}
//                     >
//                       <input
//                         type="radio"
//                         name={`question-${question.id}`}
//                         value={optionIndex}
//                         checked={answers[question.id] === optionIndex}
//                         onChange={() => handleAnswerSelect(question.id, optionIndex)}
//                         className="mr-3"
//                         disabled={submitted}
//                       />
//                       <span className="text-gray-700">{option}</span>
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             ))}

//             {/* Submit Button */}
//             <div className="flex justify-center space-x-4">
//               <button
//                 onClick={handleBackToModule}
//                 className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium"
//               >
//                 Back to Module
//               </button>
//               <button
//                 onClick={handleSubmit}
//                 disabled={Object.keys(answers).length !== currentAssessment.questions.length}
//                 className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium"
//               >
//                 Submit Assessment
//               </button>
//             </div>
//           </div>
//         ) : (
//           // Results Display - User Focused
//           <div className="bg-white rounded-lg shadow-md overflow-hidden">
//             {/* Results Header */}
//             <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-8 text-center">
//               <div className="mb-4">
//                 <svg className="w-20 h-20 mx-auto mb-4 opacity-90" fill="currentColor" viewBox="0 0 20 20">
//                   <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//               </div>
//               <h2 className="text-3xl font-bold mb-2">Assessment Complete!</h2>
//               <p className="text-blue-100 text-lg">Here's how you performed</p>
//             </div>

//             {/* Score Display */}
//             <div className="p-8">
//               <div className="text-center mb-8">
//                 <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white mb-6">
//                   <span className="text-4xl font-bold">{score}%</span>
//                 </div>
                
//                 {(() => {
//                   const results = calculateResults();
//                   const perfInfo = getPerformanceInfo(score);
//                   return (
//                     <div>
//                       <h3 className={`text-2xl font-bold mb-2 ${perfInfo.color}`}>
//                         {perfInfo.level}
//                       </h3>
//                       <p className="text-gray-600 text-lg mb-6">
//                         {perfInfo.message}
//                       </p>
                      
//                       {/* Performance Stats */}
//                       <div className={`inline-block ${perfInfo.bgColor} ${perfInfo.borderColor} border rounded-lg p-6 mb-6`}>
//                         <div className="grid grid-cols-3 gap-6 text-center">
//                           <div>
//                             <div className="text-2xl font-bold text-green-600">{results.correct}</div>
//                             <div className="text-sm text-gray-600">Correct</div>
//                           </div>
//                           <div>
//                             <div className="text-2xl font-bold text-red-500">{results.incorrect}</div>
//                             <div className="text-sm text-gray-600">Incorrect</div>
//                           </div>
//                           <div>
//                             <div className="text-2xl font-bold text-gray-700">{results.total}</div>
//                             <div className="text-sm text-gray-600">Total</div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })()}

//                 {/* Next Steps */}
//                 <div className="bg-gray-50 rounded-lg p-6 mb-6">
//                   <h4 className="font-semibold text-gray-800 mb-3">What's Next?</h4>
//                   {score >= 70 ? (
//                     <p className="text-gray-600">
//                       You're ready to proceed with the module content. Continue to the video lessons to deepen your understanding.
//                     </p>
//                   ) : (
//                     <p className="text-gray-600">
//                       Consider reviewing the module materials before continuing. The video content will help reinforce these concepts.
//                     </p>
//                   )}
//                 </div>

//                 {/* Optional Detailed Review */}
//                 <div className="text-center mb-6">
//                   <button
//                     onClick={() => setShowDetailedReview(!showDetailedReview)}
//                     className="text-blue-600 hover:text-blue-700 font-medium text-sm"
//                   >
//                     {showDetailedReview ? 'Hide' : 'Show'} Question Review
//                   </button>
//                 </div>

//                 {/* Detailed Review - Collapsible */}
//                 {showDetailedReview && (
//                   <div className="text-left border-t pt-6">
//                     <h3 className="text-lg font-semibold mb-4">Detailed Question Review:</h3>
//                     <div className="space-y-3">
//                       {currentAssessment.questions.map((question, index) => {
//                         const userAnswer = answers[question.id];
//                         const isCorrect = userAnswer === question.correctAnswer;
//                         return (
//                           <div key={question.id} className={`p-3 rounded-lg border ${isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
//                             <div className="flex items-start gap-2">
//                               {isCorrect ? (
//                                 <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//                                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                                 </svg>
//                               ) : (
//                                 <svg className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//                                   <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
//                                 </svg>
//                               )}
//                               <div className="flex-1">
//                                 <p className="font-medium text-gray-800 text-sm">Q{index + 1}: {question.question}</p>
//                                 <p className={`text-xs mt-1 ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
//                                   Your answer: {question.options[userAnswer]}
//                                 </p>
//                                 {!isCorrect && (
//                                   <p className="text-xs text-green-700 mt-1">
//                                     Correct answer: {question.options[question.correctAnswer]}
//                                   </p>
//                                 )}
//                               </div>
//                             </div>
//                           </div>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Action Buttons */}
//               <div className="flex justify-center space-x-4">
//                 <button
//                   onClick={handleBackToModule}
//                   className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-medium"
//                 >
//                   Back to Module
//                 </button>
//                 <button
//                   onClick={handleContinue}
//                   className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium"
//                 >
//                   Continue Learning
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }





// 'use client'

// import { useState, useEffect } from 'react'
// import { useRouter } from 'next/navigation';
// import axios from 'axios';

// // Define interfaces for TypeScript support
// interface Question {
//   _id: string;
//   questionText: string;
//   options: string[];
//   questionType: 'multiple_choice' | 'true_false' | 'short_answer';
// }

// interface Assessment {
//   _id: string;
//   title: string;
//   description?: string;
//   questions: Question[];
//   passingScore: number;
//   timeLimit?: number;
//   remainingAttempts: number;
//   totalAttempts: number;
// }

// interface SubmissionResult {
//   score: number;
//   passed: boolean;
//   correctAnswers: number;
//   totalQuestions: number;
//   passingScore: number;
//   attemptNumber: number;
//   remainingAttempts: number;
//   timeSpent: number;
// }

// interface QuestionResult {
//   questionId: string;
//   questionText: string;
//   correctAnswer: string;
//   selectedAnswer: string;
//   isCorrect: boolean;
// }

// interface ModuleProgress {
//   preAssessmentCompleted: boolean;
//   videoWatched: boolean;
//   postAssessmentCompleted: boolean;
//   isCompleted: boolean;
//   preAssessmentScore?: number;
// }

// type ProgressRecord = Record<string, ModuleProgress>;

// // Utility functions for localStorage management
// const getStoredProgress = (): ProgressRecord => {
//   if (typeof window !== 'undefined') {
//     try {
//       const stored = localStorage.getItem('moduleProgress');
//       return stored ? JSON.parse(stored) : {};
//     } catch (error) {
//       console.error('Error loading progress from localStorage:', error);
//       return {};
//     }
//   }
//   return {};
// };

// const setStoredProgress = (progress: ProgressRecord) => {
//   if (typeof window !== 'undefined') {
//     try {
//       localStorage.setItem('moduleProgress', JSON.stringify(progress));
//       window.dispatchEvent(new CustomEvent('moduleProgressUpdate', { 
//         detail: progress 
//       }));
//     } catch (error) {
//       console.error('Error saving progress to localStorage:', error);
//     }
//   }
// };

// interface PreAssessmentPageProps {
//   params: { id: string };
// }

// export default function PreAssessmentPage({ params }: PreAssessmentPageProps) {
//   const router = useRouter();
//   const courseId = params.id; // Using courseId instead of moduleId
  
//   // State management
//   const [assessment, setAssessment] = useState<Assessment | null>(null);
//   const [answers, setAnswers] = useState<Record<string, string>>({});
//   const [submitted, setSubmitted] = useState(false);
//   const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null);
//   const [questionResults, setQuestionResults] = useState<QuestionResult[]>([]);
//   const [showResults, setShowResults] = useState(false);
//   const [moduleProgress, setModuleProgress] = useState<ProgressRecord>({});
//   const [timeRemaining, setTimeRemaining] = useState(600); // 10 minutes default
//   const [isTimerActive, setIsTimerActive] = useState(true);
//   const [showDetailedReview, setShowDetailedReview] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [submitting, setSubmitting] = useState(false);

//   // Fetch assessment data from backend
//   const fetchAssessment = async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       // First, get course content to find pre-assessment content
//       const contentResponse = await axios.get(`http://localhost:5000/api/courses/${courseId}/content`);
//       const preAssessmentContent = contentResponse.data.contents?.find(
//         (content: any) => content.type === 'pre_assessment'
//       );

//       if (!preAssessmentContent) {
//         setError('Pre-assessment not found for this course');
//         return;
//       }

//       // Get assessments for this content
//       const assessmentsResponse = await axios.get(`http://localhost:5000/api/assessments/content/${preAssessmentContent._id}`);
      
//       if (!assessmentsResponse.data.assessments || assessmentsResponse.data.assessments.length === 0) {
//         setError('No assessments found for this content');
//         return;
//       }

//       // Get the first assessment (assuming one per content)
//       const assessmentId = assessmentsResponse.data.assessments[0]._id;
      
//       // Get detailed assessment data
//       const assessmentResponse = await axios.get(`http://localhost:5000/api/assessments/${assessmentId}`, {
//         headers: {
//           'Authorization': `Bearer ${getAuthToken()}` // You'll need to implement this
//         }
//       });

//       const assessmentData = assessmentResponse.data.assessment;
//       setAssessment(assessmentData);
      
//       // Set timer based on assessment time limit (10 minutes default for pre-assessment)
//       if (assessmentData.timeLimit) {
//         setTimeRemaining(assessmentData.timeLimit * 60); // Convert minutes to seconds
//       }

//     } catch (err: any) {
//       console.error('Error fetching assessment:', err);
//       if (err.response?.status === 403) {
//         setError('You do not have access to this assessment.');
//       } else if (err.response?.status === 404) {
//         setError('Assessment not found');
//       } else {
//         setError('Failed to load assessment. Please try again.');
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Get auth token (implement based on your auth system)
//   const getAuthToken = () => {
//     // Replace with your actual auth token retrieval logic
//     // This could be from localStorage, cookies, or auth context
//     return localStorage.getItem('authToken') || '';
//   };

//   // Load assessment and progress on component mount
//   useEffect(() => {
//     fetchAssessment();
    
//     const storedProgress = getStoredProgress();
//     setModuleProgress(storedProgress);
    
//     // Check if already completed
//     if (storedProgress[courseId]?.preAssessmentCompleted) {
//       setSubmitted(true);
//       setShowResults(true);
//       setIsTimerActive(false);
//     }
//   }, [courseId]);

//   // Timer countdown
//   useEffect(() => {
//     if (!isTimerActive || submitted) return;

//     const timer = setInterval(() => {
//       setTimeRemaining((prev) => {
//         if (prev <= 1) {
//           handleSubmit();
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [isTimerActive, submitted]);

//   // Format time display
//   const formatTime = (seconds: number) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs.toString().padStart(2, '0')}`;
//   };

//   // Handle answer selection
//   const handleAnswerSelect = (questionId: string, selectedAnswer: string) => {
//     if (submitted) return;
//     setAnswers(prev => ({
//       ...prev,
//       [questionId]: selectedAnswer
//     }));
//   };

//   // Handle quiz submission
//   const handleSubmit = async () => {
//     if (submitted || submitting || !assessment) return;

//     try {
//       setSubmitting(true);

//       // Calculate time spent
//       const timeSpent = assessment.timeLimit ? (assessment.timeLimit * 60) - timeRemaining : 600 - timeRemaining;

//       // Format answers for backend
//       const formattedAnswers = Object.entries(answers).map(([questionId, selectedAnswer]) => ({
//         questionId,
//         selectedAnswer
//       }));

//       // Submit to backend
//       const response = await axios.post(`http://localhost:5000/api/assessments/${assessment._id}/submit`, {
//         answers: formattedAnswers,
//         timeSpent
//       }, {
//         headers: {
//           'Authorization': `Bearer ${getAuthToken()}`
//         }
//       });

//       const result = response.data;
      
//       // Update state with results
//       setSubmissionResult(result.attempt);
//       setQuestionResults(result.results || []);
//       setSubmitted(true);
//       setShowResults(true);
//       setIsTimerActive(false);

//       // Update localStorage progress
//       const updatedProgress = {
//         ...moduleProgress,
//         [courseId]: {
//           ...moduleProgress[courseId],
//           preAssessmentCompleted: true,
//           preAssessmentScore: result.attempt.score
//         }
//       };

//       // Check if course is now complete
//       const courseData = updatedProgress[courseId];
//       if (courseData) {
//         updatedProgress[courseId].isCompleted = 
//           courseData.preAssessmentCompleted && 
//           courseData.videoWatched && 
//           courseData.postAssessmentCompleted;
//       }

//       setModuleProgress(updatedProgress);
//       setStoredProgress(updatedProgress);

//     } catch (err: any) {
//       console.error('Error submitting assessment:', err);
//       setError('Failed to submit assessment. Please try again.');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Navigate back to module content
//   const handleBackToModule = () => {
//     router.push(`/test-module/content/${courseId}`);
//   };

//   // Navigate to continue learning
//   const handleContinue = () => {
//     router.push(`/test-module/content/${courseId}`);
//   };

//   // Get performance level and message
//   const getPerformanceInfo = (score: number) => {
//     if (score >= 90) {
//       return {
//         level: 'Excellent',
//         message: 'Outstanding performance! You have excellent knowledge of the fundamentals.',
//         color: 'text-green-600',
//         bgColor: 'bg-green-50',
//         borderColor: 'border-green-200',
//         icon: '🌟'
//       };
//     } else if (score >= 80) {
//       return {
//         level: 'Very Good',
//         message: 'Great job! You have a strong understanding of the key concepts.',
//         color: 'text-blue-600',
//         bgColor: 'bg-blue-50',
//         borderColor: 'border-blue-200',
//         icon: '👍'
//       };
//     } else if (score >= 70) {
//       return {
//         level: 'Good',
//         message: 'Well done! You have a good grasp of the basics.',
//         color: 'text-indigo-600',
//         bgColor: 'bg-indigo-50',
//         borderColor: 'border-indigo-200',
//         icon: '📚'
//       };
//     } else if (score >= 60) {
//       return {
//         level: 'Fair',
//         message: 'Not bad! You understand some concepts but could benefit from more study.',
//         color: 'text-yellow-600',
//         bgColor: 'bg-yellow-50',
//         borderColor: 'border-yellow-200',
//         icon: '💡'
//       };
//     } else {
//       return {
//         level: 'Needs Improvement',
//         message: 'Keep learning! Review the module content to strengthen your understanding.',
//         color: 'text-orange-600',
//         bgColor: 'bg-orange-50',
//         borderColor: 'border-orange-200',
//         icon: '💪'
//       };
//     }
//   };

//   // Loading state
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center mt-16">
//         <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-md">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
//           <h2 className="text-xl font-semibold text-gray-800 mb-2">Loading Assessment</h2>
//           <p className="text-gray-600">Please wait while we prepare your pre-assessment...</p>
//         </div>
//       </div>
//     );
//   }

//   // Error state
//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center mt-16">
//         <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-md">
//           <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
//             <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//           </svg>
//           <h1 className="text-2xl font-bold text-gray-800 mb-4">Unable to Load Assessment</h1>
//           <p className="text-gray-600 mb-6">{error}</p>
//           <div className="flex gap-3 justify-center">
//             <button
//               onClick={() => fetchAssessment()}
//               className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
//             >
//               Try Again
//             </button>
//             <button
//               onClick={handleBackToModule}
//               className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg"
//             >
//               Back to Module
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!assessment) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center mt-16">
//         <div className="text-center">
//           <h1 className="text-2xl font-bold text-gray-800 mb-4">Assessment Not Found</h1>
//           <button
//             onClick={() => router.push('/test-module')}
//             className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
//           >
//             Back to Modules
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 mt-16">
//       {/* Header */}
//       <div className="bg-blue-600 text-white py-6">
//         <div className="max-w-4xl mx-auto px-4">
//           <div className="flex justify-between items-center">
//             <div>
//               <h1 className="text-2xl font-bold">{assessment.title}</h1>
//               <p className="text-blue-100">Course Pre-Assessment</p>
//             </div>
//             {!submitted && (
//               <div className="bg-blue-700 px-4 py-2 rounded-lg">
//                 <div className="text-sm">Time Remaining</div>
//                 <div className="text-xl font-bold">{formatTime(timeRemaining)}</div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       <div className="max-w-4xl mx-auto px-4 py-8">
//         {!showResults ? (
//           // Quiz Questions
//           <div className="space-y-6">
//             {assessment.description && (
//               <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
//                 <p className="text-blue-800">{assessment.description}</p>
//               </div>
//             )}

//             {assessment.questions.map((question, index) => (
//               <div key={question._id} className="bg-white rounded-lg shadow-md p-6">
//                 <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                   {index + 1}. {question.questionText}
//                 </h3>
//                 <div className="space-y-3">
//                   {question.options.map((option, optionIndex) => (
//                     <label
//                       key={optionIndex}
//                       className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-colors ${
//                         answers[question._id] === option
//                           ? 'border-blue-500 bg-blue-50'
//                           : 'border-gray-200 hover:border-gray-300'
//                       }`}
//                     >
//                       <input
//                         type="radio"
//                         name={`question-${question._id}`}
//                         value={option}
//                         checked={answers[question._id] === option}
//                         onChange={() => handleAnswerSelect(question._id, option)}
//                         className="mr-3"
//                         disabled={submitted}
//                       />
//                       <span className="text-gray-700">{option}</span>
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             ))}

//             {/* Submit Button */}
//             <div className="flex justify-center space-x-4">
//               <button
//                 onClick={handleBackToModule}
//                 className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium"
//                 disabled={submitting}
//               >
//                 Back to Module
//               </button>
//               <button
//                 onClick={handleSubmit}
//                 disabled={Object.keys(answers).length !== assessment.questions.length || submitting}
//                 className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2"
//               >
//                 {submitting && (
//                   <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
//                 )}
//                 {submitting ? 'Submitting...' : 'Submit Assessment'}
//               </button>
//             </div>
//           </div>
//         ) : (
//           // Results Display
//           <div className="bg-white rounded-lg shadow-md overflow-hidden">
//             {/* Results Header */}
//             <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-8 text-center">
//               <div className="mb-4">
//                 <svg className="w-20 h-20 mx-auto mb-4 opacity-90" fill="currentColor" viewBox="0 0 20 20">
//                   <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//               </div>
//               <h2 className="text-3xl font-bold mb-2">Assessment Complete!</h2>
//               <p className="text-blue-100 text-lg">Here's how you performed</p>
//             </div>

//             {/* Score Display */}
//             <div className="p-8">
//               <div className="text-center mb-8">
//                 <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white mb-6">
//                   <span className="text-4xl font-bold">{submissionResult?.score}%</span>
//                 </div>
                
//                 {submissionResult && (() => {
//                   const perfInfo = getPerformanceInfo(submissionResult.score);
//                   return (
//                     <div>
//                       <div className="flex items-center justify-center gap-2 mb-4">
//                         <span className="text-3xl">{perfInfo.icon}</span>
//                         <h3 className={`text-2xl font-bold ${perfInfo.color}`}>
//                           {perfInfo.level}
//                         </h3>
//                       </div>
//                       <p className="text-gray-600 text-lg mb-6">
//                         {perfInfo.message}
//                       </p>
                      
//                       {/* Performance Stats */}
//                       <div className={`inline-block ${perfInfo.bgColor} ${perfInfo.borderColor} border rounded-lg p-6 mb-6`}>
//                         <div className="grid grid-cols-3 gap-6 text-center">
//                           <div>
//                             <div className="text-2xl font-bold text-green-600">{submissionResult.correctAnswers}</div>
//                             <div className="text-sm text-gray-600">Correct</div>
//                           </div>
//                           <div>
//                             <div className="text-2xl font-bold text-red-500">{submissionResult.totalQuestions - submissionResult.correctAnswers}</div>
//                             <div className="text-sm text-gray-600">Incorrect</div>
//                           </div>
//                           <div>
//                             <div className="text-2xl font-bold text-gray-700">{submissionResult.totalQuestions}</div>
//                             <div className="text-sm text-gray-600">Total</div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })()}

//                 {/* Next Steps */}
//                 <div className="bg-gray-50 rounded-lg p-6 mb-6">
//                   <h4 className="font-semibold text-gray-800 mb-3">What's Next?</h4>
//                   {submissionResult && submissionResult.score >= 70 ? (
//                     <p className="text-gray-600">
//                       🎯 Great start! You're ready to proceed with the module content. Continue to the video lessons to deepen your understanding.
//                     </p>
//                   ) : (
//                     <p className="text-gray-600">
//                       📚 Consider reviewing the module materials before continuing. The video content will help reinforce these concepts.
//                     </p>
//                   )}
//                 </div>

//                 {/* Optional Detailed Review */}
//                 <div className="text-center mb-6">
//                   <button
//                     onClick={() => setShowDetailedReview(!showDetailedReview)}
//                     className="text-blue-600 hover:text-blue-700 font-medium text-sm"
//                   >
//                     {showDetailedReview ? 'Hide' : 'Show'} Question Review
//                   </button>
//                 </div>

//                 {/* Detailed Review - Collapsible */}
//                 {showDetailedReview && questionResults.length > 0 && (
//                   <div className="text-left border-t pt-6">
//                     <h3 className="text-lg font-semibold mb-4">Detailed Question Review:</h3>
//                     <div className="space-y-3">
//                       {questionResults.map((result, index) => (
//                         <div key={result.questionId} className={`p-3 rounded-lg border ${result.isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
//                           <div className="flex items-start gap-2">
//                             {result.isCorrect ? (
//                               <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//                                 <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                               </svg>
//                             ) : (
//                               <svg className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//                                 <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
//                               </svg>
//                             )}
//                             <div className="flex-1">
//                               <p className="font-medium text-gray-800 text-sm">Q{index + 1}: {result.questionText}</p>
//                               <p className={`text-xs mt-1 ${result.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
//                                 Your answer: {result.selectedAnswer}
//                               </p>
//                               {!result.isCorrect && (
//                                 <p className="text-xs text-green-700 mt-1">
//                                   Correct answer: {result.correctAnswer}
//                                 </p>
//                               )}
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Action Buttons */}
//               <div className="flex justify-center space-x-4">
//                 <button
//                   onClick={handleBackToModule}
//                   className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-medium"
//                 >
//                   Back to Module
//                 </button>
//                 <button
//                   onClick={handleContinue}
//                   className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium"
//                 >
//                   Continue Learning
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }




// 'use client'

// import { useState, useEffect } from 'react'
// import { useRouter } from 'next/navigation';
// import { useAuth } from '@clerk/nextjs';
// import axios from 'axios';

// // Define interfaces for TypeScript support
// interface Question {
//   _id: string;
//   questionText: string;
//   options: string[];
//   questionType: 'multiple_choice' | 'true_false' | 'short_answer';
// }

// interface Assessment {
//   _id: string;
//   title: string;
//   description?: string;
//   questions: Question[];
//   passingScore: number;
//   timeLimit?: number;
//   remainingAttempts: number;
//   totalAttempts: number;
// }

// interface SubmissionResult {
//   score: number;
//   passed: boolean;
//   correctAnswers: number;
//   totalQuestions: number;
//   passingScore: number;
//   attemptNumber: number;
//   remainingAttempts: number;
//   timeSpent: number;
// }

// interface QuestionResult {
//   questionId: string;
//   questionText: string;
//   correctAnswer: string;
//   selectedAnswer: string;
//   isCorrect: boolean;
// }

// interface ModuleProgress {
//   preAssessmentCompleted: boolean;
//   videoWatched: boolean;
//   postAssessmentCompleted: boolean;
//   isCompleted: boolean;
//   preAssessmentScore?: number;
// }

// type ProgressRecord = Record<string, ModuleProgress>;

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
//       // Dispatch custom event to sync across pages, excluding userId from CustomEventInit
//       window.dispatchEvent(new CustomEvent('moduleProgressUpdate', { detail: { progress, userId } }));
//     } catch (error) {
//       console.error('Error saving progress to localStorage:', error);
//     }
//   }
// };

// interface PreAssessmentPageProps {
//   params: { id: string };
// }

// export default function PreAssessmentPage({ params }: PreAssessmentPageProps) {
//   const router = useRouter();
//   const { getToken, userId, isLoaded } = useAuth();
//   const courseId = params.id;
  
//   // State management
//   const [assessment, setAssessment] = useState<Assessment | null>(null);
//   const [answers, setAnswers] = useState<Record<string, string>>({});
//   const [submitted, setSubmitted] = useState(false);
//   const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null);
//   const [questionResults, setQuestionResults] = useState<QuestionResult[]>([]);
//   const [showResults, setShowResults] = useState(false);
//   const [moduleProgress, setModuleProgress] = useState<ProgressRecord>({});
//   const [timeRemaining, setTimeRemaining] = useState(600); // 10 minutes default
//   const [isTimerActive, setIsTimerActive] = useState(true);
//   const [showDetailedReview, setShowDetailedReview] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [submitting, setSubmitting] = useState(false);

//   // Fetch assessment data from backend with Clerk auth
//   const fetchAssessment = async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       if (!userId) {
//         setError('Please sign in to access assessments');
//         return;
//       }

//       const token = await getToken();
//       const authHeaders = {
//         'Authorization': `Bearer ${token}`,
//         'Content-Type': 'application/json'
//       };

//       // First, get course content to find pre-assessment content
//       const contentResponse = await axios.get(`http://localhost:5000/api/courses/${courseId}/content`, {
//         headers: authHeaders
//       });
      
//       const preAssessmentContent = contentResponse.data.contents?.find(
//         (content: any) => content.type === 'pre_assessment'
//       );

//       if (!preAssessmentContent) {
//         setError('Pre-assessment not found for this course');
//         return;
//       }

//       // Get assessments for this content
//       const assessmentsResponse = await axios.get(`http://localhost:5000/api/assessments/content/${preAssessmentContent._id}`, {
//         headers: authHeaders
//       });
      
//       if (!assessmentsResponse.data.assessments || assessmentsResponse.data.assessments.length === 0) {
//         setError('No assessments found for this content');
//         return;
//       }

//       // Get the first assessment (assuming one per content)
//       const assessmentId = assessmentsResponse.data.assessments[0]._id;
      
//       // Get detailed assessment data
//       const assessmentResponse = await axios.get(`http://localhost:5000/api/assessments/${assessmentId}`, {
//         headers: authHeaders
//       });

//       const assessmentData = assessmentResponse.data.assessment;
//       setAssessment(assessmentData);
      
//       // Set timer based on assessment time limit (10 minutes default for pre-assessment)
//       if (assessmentData.timeLimit) {
//         setTimeRemaining(assessmentData.timeLimit * 60);
//       }

//     } catch (err: any) {
//       console.error('Error fetching assessment:', err);
//       if (err.response?.status === 403) {
//         setError('You do not have access to this assessment.');
//       } else if (err.response?.status === 401) {
//         setError('Please sign in to access this assessment');
//       } else if (err.response?.status === 404) {
//         setError('Assessment not found');
//       } else {
//         setError('Failed to load assessment. Please try again.');
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Load assessment and progress on component mount
//   useEffect(() => {
//     if (isLoaded && userId) {
//       fetchAssessment();
      
//       // Load user-specific progress
//       const storedProgress = getStoredProgress(userId);
//       setModuleProgress(storedProgress);
      
//       // Check if already completed
//       if (storedProgress[courseId]?.preAssessmentCompleted) {
//         setSubmitted(true);
//         setShowResults(true);
//         setIsTimerActive(false);
//       }
//     } else if (isLoaded && !userId) {
//       setError('Please sign in to access assessments');
//       setLoading(false);
//     }
//   }, [courseId, isLoaded, userId]);

//   // Timer countdown
//   useEffect(() => {
//     if (!isTimerActive || submitted) return;

//     const timer = setInterval(() => {
//       setTimeRemaining((prev) => {
//         if (prev <= 1) {
//           handleSubmit();
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [isTimerActive, submitted]);

//   // Format time display
//   const formatTime = (seconds: number) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs.toString().padStart(2, '0')}`;
//   };

//   // Handle answer selection
//   const handleAnswerSelect = (questionId: string, selectedAnswer: string) => {
//     if (submitted) return;
//     setAnswers(prev => ({
//       ...prev,
//       [questionId]: selectedAnswer
//     }));
//   };

//   // Handle quiz submission with Clerk auth
//   const handleSubmit = async () => {
//     if (submitted || submitting || !assessment || !userId) return;

//     try {
//       setSubmitting(true);

//       const token = await getToken();
//       const timeSpent = assessment.timeLimit ? (assessment.timeLimit * 60) - timeRemaining : 600 - timeRemaining;

//       // Format answers for backend
//       const formattedAnswers = Object.entries(answers).map(([questionId, selectedAnswer]) => ({
//         questionId,
//         selectedAnswer
//       }));

//       // Submit to backend
//       const response = await axios.post(`http://localhost:5000/api/assessments/${assessment._id}/submit`, {
//         answers: formattedAnswers,
//         timeSpent
//       }, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });

//       const result = response.data;
      
//       // Update state with results
//       setSubmissionResult(result.attempt);
//       setQuestionResults(result.results || []);
//       setSubmitted(true);
//       setShowResults(true);
//       setIsTimerActive(false);

//       // Update user-specific localStorage progress
//       const updatedProgress = {
//         ...moduleProgress,
//         [courseId]: {
//           ...moduleProgress[courseId],
//           preAssessmentCompleted: true,
//           preAssessmentScore: result.attempt.score
//         }
//       };

//       // Check if course is now complete
//       const courseData = updatedProgress[courseId];
//       if (courseData) {
//         updatedProgress[courseId].isCompleted = 
//           courseData.preAssessmentCompleted && 
//           courseData.videoWatched && 
//           courseData.postAssessmentCompleted;
//       }

//       setModuleProgress(updatedProgress);
//       setStoredProgress(updatedProgress, userId);

//     } catch (err: any) {
//       console.error('Error submitting assessment:', err);
//       if (err.response?.status === 401) {
//         setError('Please sign in to submit assessment');
//       } else {
//         setError('Failed to submit assessment. Please try again.');
//       }
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Navigate back to module content
//   const handleBackToModule = () => {
//     router.push(`/test-module/content/${courseId}`);
//   };

//   // Navigate to continue learning
//   const handleContinue = () => {
//     router.push(`/test-module/content/${courseId}`);
//   };

//   // Get performance level and message
//   const getPerformanceInfo = (score: number) => {
//     if (score >= 90) {
//       return {
//         level: 'Excellent',
//         message: 'Outstanding performance! You have excellent knowledge of the fundamentals.',
//         color: 'text-green-600',
//         bgColor: 'bg-green-50',
//         borderColor: 'border-green-200',
//         icon: '🌟'
//       };
//     } else if (score >= 80) {
//       return {
//         level: 'Very Good',
//         message: 'Great job! You have a strong understanding of the key concepts.',
//         color: 'text-blue-600',
//         bgColor: 'bg-blue-50',
//         borderColor: 'border-blue-200',
//         icon: '👍'
//       };
//     } else if (score >= 70) {
//       return {
//         level: 'Good',
//         message: 'Well done! You have a good grasp of the basics.',
//         color: 'text-indigo-600',
//         bgColor: 'bg-indigo-50',
//         borderColor: 'border-indigo-200',
//         icon: '📚'
//       };
//     } else if (score >= 60) {
//       return {
//         level: 'Fair',
//         message: 'Not bad! You understand some concepts but could benefit from more study.',
//         color: 'text-yellow-600',
//         bgColor: 'bg-yellow-50',
//         borderColor: 'border-yellow-200',
//         icon: '💡'
//       };
//     } else {
//       return {
//         level: 'Needs Improvement',
//         message: 'Keep learning! Review the module content to strengthen your understanding.',
//         color: 'text-orange-600',
//         bgColor: 'bg-orange-50',
//         borderColor: 'border-orange-200',
//         icon: '💪'
//       };
//     }
//   };

//   // Show sign-in message if not authenticated
//   if (isLoaded && !userId) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center mt-16">
//         <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-md">
//           <svg className="w-16 h-16 text-blue-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
//             <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
//           </svg>
//           <h1 className="text-2xl font-bold text-gray-800 mb-4">Sign In Required</h1>
//           <p className="text-gray-600 mb-6">
//             Please sign in to access assessments and track your progress.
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
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center mt-16">
//         <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-md">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
//           <h2 className="text-xl font-semibold text-gray-800 mb-2">Loading...</h2>
//           <p className="text-gray-600">Please wait while we prepare your assessment...</p>
//         </div>
//       </div>
//     );
//   }

//   // Loading state
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center mt-16">
//         <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-md">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
//           <h2 className="text-xl font-semibold text-gray-800 mb-2">Loading Assessment</h2>
//           <p className="text-gray-600">Please wait while we prepare your pre-assessment...</p>
//         </div>
//       </div>
//     );
//   }

//   // Error state
//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center mt-16">
//         <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-md">
//           <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
//             <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//           </svg>
//           <h1 className="text-2xl font-bold text-gray-800 mb-4">Unable to Load Assessment</h1>
//           <p className="text-gray-600 mb-6">{error}</p>
//           <div className="flex gap-3 justify-center">
//             <button
//               onClick={() => fetchAssessment()}
//               className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
//             >
//               Try Again
//             </button>
//             <button
//               onClick={handleBackToModule}
//               className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg"
//             >
//               Back to Module
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!assessment) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center mt-16">
//         <div className="text-center">
//           <h1 className="text-2xl font-bold text-gray-800 mb-4">Assessment Not Found</h1>
//           <button
//             onClick={() => router.push('/test-module')}
//             className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
//           >
//             Back to Modules
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 mt-16">
//       {/* Header */}
//       <div className="bg-blue-600 text-white py-6">
//         <div className="max-w-4xl mx-auto px-4">
//           <div className="flex justify-between items-center">
//             <div>
//               <h1 className="text-2xl font-bold">{assessment.title}</h1>
//               <p className="text-blue-100">Course Pre-Assessment</p>
//             </div>
//             {!submitted && (
//               <div className="bg-blue-700 px-4 py-2 rounded-lg">
//                 <div className="text-sm">Time Remaining</div>
//                 <div className="text-xl font-bold">{formatTime(timeRemaining)}</div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       <div className="max-w-4xl mx-auto px-4 py-8">
//         {!showResults ? (
//           // Quiz Questions
//           <div className="space-y-6">
//             {assessment.description && (
//               <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
//                 <p className="text-blue-800">{assessment.description}</p>
//               </div>
//             )}

//             {assessment.questions.map((question, index) => (
//               <div key={question._id} className="bg-white rounded-lg shadow-md p-6">
//                 <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                   {index + 1}. {question.questionText}
//                 </h3>
//                 <div className="space-y-3">
//                   {question.options.map((option, optionIndex) => (
//                     <label
//                       key={optionIndex}
//                       className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-colors ${
//                         answers[question._id] === option
//                           ? 'border-blue-500 bg-blue-50'
//                           : 'border-gray-200 hover:border-gray-300'
//                       }`}
//                     >
//                       <input
//                         type="radio"
//                         name={`question-${question._id}`}
//                         value={option}
//                         checked={answers[question._id] === option}
//                         onChange={() => handleAnswerSelect(question._id, option)}
//                         className="mr-3"
//                         disabled={submitted}
//                       />
//                       <span className="text-gray-700">{option}</span>
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             ))}

//             {/* Submit Button */}
//             <div className="flex justify-center space-x-4">
//               <button
//                 onClick={handleBackToModule}
//                 className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium"
//                 disabled={submitting}
//               >
//                 Back to Module
//               </button>
//               <button
//                 onClick={handleSubmit}
//                 disabled={Object.keys(answers).length !== assessment.questions.length || submitting}
//                 className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2"
//               >
//                 {submitting && (
//                   <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
//                 )}
//                 {submitting ? 'Submitting...' : 'Submit Assessment'}
//               </button>
//             </div>
//           </div>
//         ) : (
//           // Results Display
//           <div className="bg-white rounded-lg shadow-md overflow-hidden">
//             {/* Results Header */}
//             <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-8 text-center">
//               <div className="mb-4">
//                 <svg className="w-20 h-20 mx-auto mb-4 opacity-90" fill="currentColor" viewBox="0 0 20 20">
//                   <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//               </div>
//               <h2 className="text-3xl font-bold mb-2">Assessment Complete!</h2>
//               <p className="text-blue-100 text-lg">Here's how you performed</p>
//             </div>

//             {/* Score Display */}
//             <div className="p-8">
//               <div className="text-center mb-8">
//                 <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white mb-6">
//                   <span className="text-4xl font-bold">{submissionResult?.score}%</span>
//                 </div>
                
//                 {submissionResult && (() => {
//                   const perfInfo = getPerformanceInfo(submissionResult.score);
//                   return (
//                     <div>
//                       <div className="flex items-center justify-center gap-2 mb-4">
//                         <span className="text-3xl">{perfInfo.icon}</span>
//                         <h3 className={`text-2xl font-bold ${perfInfo.color}`}>
//                           {perfInfo.level}
//                         </h3>
//                       </div>
//                       <p className="text-gray-600 text-lg mb-6">
//                         {perfInfo.message}
//                       </p>
                      
//                       {/* Performance Stats */}
//                       <div className={`inline-block ${perfInfo.bgColor} ${perfInfo.borderColor} border rounded-lg p-6 mb-6`}>
//                         <div className="grid grid-cols-3 gap-6 text-center">
//                           <div>
//                             <div className="text-2xl font-bold text-green-600">{submissionResult.correctAnswers}</div>
//                             <div className="text-sm text-gray-600">Correct</div>
//                           </div>
//                           <div>
//                             <div className="text-2xl font-bold text-red-500">{submissionResult.totalQuestions - submissionResult.correctAnswers}</div>
//                             <div className="text-sm text-gray-600">Incorrect</div>
//                           </div>
//                           <div>
//                             <div className="text-2xl font-bold text-gray-700">{submissionResult.totalQuestions}</div>
//                             <div className="text-sm text-gray-600">Total</div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })()}

//                 {/* Next Steps */}
//                 <div className="bg-gray-50 rounded-lg p-6 mb-6">
//                   <h4 className="font-semibold text-gray-800 mb-3">What's Next?</h4>
//                   {submissionResult && submissionResult.score >= 70 ? (
//                     <p className="text-gray-600">
//                       🎯 Great start! You're ready to proceed with the module content. Continue to the video lessons to deepen your understanding.
//                     </p>
//                   ) : (
//                     <p className="text-gray-600">
//                       📚 Consider reviewing the module materials before continuing. The video content will help reinforce these concepts.
//                     </p>
//                   )}
//                 </div>

//                 {/* Optional Detailed Review */}
//                 <div className="text-center mb-6">
//                   <button
//                     onClick={() => setShowDetailedReview(!showDetailedReview)}
//                     className="text-blue-600 hover:text-blue-700 font-medium text-sm"
//                   >
//                     {showDetailedReview ? 'Hide' : 'Show'} Question Review
//                   </button>
//                 </div>

//                 {/* Detailed Review - Collapsible */}
//                 {showDetailedReview && questionResults.length > 0 && (
//                   <div className="text-left border-t pt-6">
//                     <h3 className="text-lg font-semibold mb-4">Detailed Question Review:</h3>
//                     <div className="space-y-3">
//                       {questionResults.map((result, index) => (
//                         <div key={result.questionId} className={`p-3 rounded-lg border ${result.isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
//                           <div className="flex items-start gap-2">
//                             {result.isCorrect ? (
//                               <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//                                 <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                               </svg>
//                             ) : (
//                               <svg className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//                                 <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
//                               </svg>
//                             )}
//                             <div className="flex-1">
//                               <p className="font-medium text-gray-800 text-sm">Q{index + 1}: {result.questionText}</p>
//                               <p className={`text-xs mt-1 ${result.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
//                                 Your answer: {result.selectedAnswer}
//                               </p>
//                               {!result.isCorrect && (
//                                 <p className="text-xs text-green-700 mt-1">
//                                   Correct answer: {result.correctAnswer}
//                                 </p>
//                               )}
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Action Buttons */}
//               <div className="flex justify-center space-x-4">
//                 <button
//                   onClick={handleBackToModule}
//                   className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-medium"
//                 >
//                   Back to Module
//                 </button>
//                 <button
//                   onClick={handleContinue}
//                   className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium"
//                 >
//                   Continue Learning
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation';
import { useUser, useAuth } from '@clerk/nextjs';
import axios from 'axios';

interface Question {
  _id: string;
  questionText: string;
  options: string[];
  questionType: 'multiple_choice' | 'true_false' | 'short_answer';
}

interface Assessment {
  _id: string;
  title: string;
  description?: string;
  questions: Question[];
  passingScore: number;
  timeLimit?: number;
  remainingAttempts: number;
  totalAttempts: number;
}

interface SubmissionResult {
  score: number;
  passed: boolean;
  correctAnswers: number;
  totalQuestions: number;
  passingScore: number;
  attemptNumber: number;
  remainingAttempts: number;
  timeSpent: number;
}

interface QuestionResult {
  questionId: string;
  questionText: string;
  correctAnswer: string;
  selectedAnswer: string;
  isCorrect: boolean;
}

interface ModuleProgress {
  preAssessmentCompleted: boolean;
  videoWatched: boolean;
  postAssessmentCompleted: boolean;
  isCompleted: boolean;
  preAssessmentScore?: number;
}

type ProgressRecord = Record<string, ModuleProgress>;

const getStoredProgress = (userId: string | null): ProgressRecord => {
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

const setStoredProgress = (progress: ProgressRecord, userId: string | null) => {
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

interface PreAssessmentPageProps {
  params: { id: string };
}

export default function PreAssessmentPage({ params }: PreAssessmentPageProps) {
  const router = useRouter();
  const { user, isLoaded, isSignedIn } = useUser();
  const { getToken } = useAuth();
  const courseId = params.id;
  
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null);
  const [questionResults, setQuestionResults] = useState<QuestionResult[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [moduleProgress, setModuleProgress] = useState<ProgressRecord>({});
  const [timeRemaining, setTimeRemaining] = useState(600);
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [showDetailedReview, setShowDetailedReview] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [isSynced, setIsSynced] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  // User sync logic (consistent with other components)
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
        
        await axios.post('http://localhost:5000/api/users/sync', {
          clerkId: user.id,
          name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'New User',
          email: user.primaryEmailAddress?.emailAddress || `${user.id}@temp.com`
        }, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        setIsSynced(true);
        sessionStorage.setItem(`userSynced_${user.id}`, 'true');
      } catch (error: any) {
        console.error('Failed to sync user:', error);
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

  const fetchAssessment = async () => {
    try {
      setLoading(true);
      setError(null);

      if (!user) {
        setError('Please sign in to access assessments');
        return;
      }

      if (!isSynced) {
        console.log('Waiting for user sync to complete...');
        return;
      }

      const token = await getToken();
      const authHeaders = {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      };

      // Get course content to find pre-assessment
      const contentResponse = await axios.get(
        `http://localhost:5000/api/courses/${courseId}/content`,
        { headers: authHeaders }
      );
      
      const preAssessmentContent = contentResponse.data.contents?.find(
        (content: any) => content.type === 'pre_assessment'
      );

      if (!preAssessmentContent) {
        setError('Pre-assessment not found for this course');
        return;
      }

      // Get assessments for this content
      const assessmentsResponse = await axios.get(
        `http://localhost:5000/api/assessments/content/${preAssessmentContent._id}`,
        { headers: authHeaders }
      );
      
      if (!assessmentsResponse.data.assessments?.length) {
        setError('No assessments found for this content');
        return;
      }

      const assessmentId = assessmentsResponse.data.assessments[0]._id;
      const assessmentResponse = await axios.get(
        `http://localhost:5000/api/assessments/${assessmentId}`,
        { headers: authHeaders }
      );

      setAssessment(assessmentResponse.data.assessment);
      setTimeRemaining(assessmentResponse.data.assessment.timeLimit * 60 || 600);

    } catch (err: any) {
      console.error('Error fetching assessment:', err);
      if (err.response?.status === 403) {
        setError('You do not have access to this assessment.');
      } else if (err.response?.status === 401) {
        setError('Please sign in to access this assessment');
      } else {
        setError(err.response?.data?.error || 'Failed to load assessment. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isLoaded && isSignedIn && user && isSynced && courseId) {
      fetchAssessment();
      
      const storedProgress = getStoredProgress(user.id);
      setModuleProgress(storedProgress);
      
      if (storedProgress[courseId]?.preAssessmentCompleted) {
        setSubmitted(true);
        setShowResults(true);
        setIsTimerActive(false);
      }
    } else if (isLoaded && !isSignedIn) {
      setError('Please sign in to access assessments');
      setLoading(false);
    }
  }, [courseId, isLoaded, isSignedIn, user, isSynced]);

  useEffect(() => {
    if (!isTimerActive || submitted) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isTimerActive, submitted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (questionId: string, selectedAnswer: string) => {
    if (submitted) return;
    setAnswers(prev => ({
      ...prev,
      [questionId]: selectedAnswer
    }));
  };

  const handleSubmit = async () => {
    if (submitted || submitting || !assessment || !user) return;

    try {
      setSubmitting(true);
      const token = await getToken();
      const timeSpent = assessment.timeLimit ? (assessment.timeLimit * 60) - timeRemaining : 600 - timeRemaining;

      const response = await axios.post(
        `http://localhost:5000/api/assessments/${assessment._id}/submit`,
        {
          answers: Object.entries(answers).map(([questionId, selectedAnswer]) => ({
            questionId,
            selectedAnswer
          })),
          timeSpent
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const result = response.data;
      setSubmissionResult(result.attempt);
      setQuestionResults(result.results || []);
      setSubmitted(true);
      setShowResults(true);
      setIsTimerActive(false);

      const updatedProgress = {
        ...moduleProgress,
        [courseId]: {
          ...moduleProgress[courseId],
          preAssessmentCompleted: true,
          preAssessmentScore: result.attempt.score,
          isCompleted: (
            moduleProgress[courseId]?.videoWatched && 
            moduleProgress[courseId]?.postAssessmentCompleted
          )
        }
      };

      setModuleProgress(updatedProgress);
      setStoredProgress(updatedProgress, user.id);

    } catch (err: any) {
      console.error('Error submitting assessment:', err);
      setError(err.response?.data?.error || 'Failed to submit assessment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleBackToModule = () => {
    router.push(`/test-module/content/${courseId}`);
  };

  const handleContinue = () => {
    router.push(`/test-module/content/${courseId}`);
  };

  const getPerformanceInfo = (score: number) => {
    if (score >= 90) return {
      level: 'Excellent',
      message: 'Outstanding performance! You have excellent knowledge of the fundamentals.',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      icon: '🌟'
    };
    if (score >= 80) return {
      level: 'Very Good',
      message: 'Great job! You have a strong understanding of the key concepts.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      icon: '👍'
    };
    if (score >= 70) return {
      level: 'Good',
      message: 'Well done! You have a good grasp of the basics.',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      icon: '📚'
    };
    if (score >= 60) return {
      level: 'Fair',
      message: 'Not bad! You understand some concepts but could benefit from more study.',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      icon: '💡'
    };
    return {
      level: 'Needs Improvement',
      message: 'Keep learning! Review the module content to strengthen your understanding.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      icon: '💪'
    };
  };

  if (syncError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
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

  if (isLoaded && !isSignedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-md">
          <svg className="w-16 h-16 text-blue-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Sign In Required</h1>
          <p className="text-gray-600 mb-6">Please sign in to access assessments.</p>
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

  if (!isLoaded || !isSynced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-md">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Loading...</h2>
          <p className="text-gray-600">Syncing your account...</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-md">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Loading Assessment</h2>
          <p className="text-gray-600">Please wait while we prepare your pre-assessment...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-md">
          <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Unable to Load Assessment</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={fetchAssessment}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
            >
              Try Again
            </button>
            <button
              onClick={handleBackToModule}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg"
            >
              Back to Module
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!assessment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Assessment Not Found</h1>
          <button
            onClick={handleBackToModule}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Back to Module
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-600 text-white py-6">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">{assessment.title}</h1>
              <p className="text-blue-100">Course Pre-Assessment</p>
            </div>
            {!submitted && (
              <div className="bg-blue-700 px-4 py-2 rounded-lg">
                <div className="text-sm">Time Remaining</div>
                <div className="text-xl font-bold">{formatTime(timeRemaining)}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {!showResults ? (
          <div className="space-y-6">
            {assessment.description && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-blue-800">{assessment.description}</p>
              </div>
            )}

            {assessment.questions.map((question, index) => (
              <div key={question._id} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  {index + 1}. {question.questionText}
                </h3>
                <div className="space-y-3">
                  {question.options.map((option, optionIndex) => (
                    <label
                      key={optionIndex}
                      className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-colors ${
                        answers[question._id] === option
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${question._id}`}
                        value={option}
                        checked={answers[question._id] === option}
                        onChange={() => handleAnswerSelect(question._id, option)}
                        className="mr-3"
                        disabled={submitted}
                      />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex justify-center space-x-4">
              <button
                onClick={handleBackToModule}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium"
                disabled={submitting}
              >
                Back to Module
              </button>
              <button
                onClick={handleSubmit}
                disabled={Object.keys(answers).length !== assessment.questions.length || submitting}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2"
              >
                {submitting ? 'Submitting...' : 'Submit Assessment'}
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-8 text-center">
              <div className="mb-4">
                <svg className="w-20 h-20 mx-auto mb-4 opacity-90" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold mb-2">Assessment Complete!</h2>
              <p className="text-blue-100 text-lg">Here's how you performed</p>
            </div>

            <div className="p-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white mb-6">
                  <span className="text-4xl font-bold">{submissionResult?.score}%</span>
                </div>
                
                {submissionResult && (() => {
                  const perfInfo = getPerformanceInfo(submissionResult.score);
                  return (
                    <div>
                      <div className="flex items-center justify-center gap-2 mb-4">
                        <span className="text-3xl">{perfInfo.icon}</span>
                        <h3 className={`text-2xl font-bold ${perfInfo.color}`}>
                          {perfInfo.level}
                        </h3>
                      </div>
                      <p className="text-gray-600 text-lg mb-6">
                        {perfInfo.message}
                      </p>
                      
                      <div className={`inline-block ${perfInfo.bgColor} ${perfInfo.borderColor} border rounded-lg p-6 mb-6`}>
                        <div className="grid grid-cols-3 gap-6 text-center">
                          <div>
                            <div className="text-2xl font-bold text-green-600">{submissionResult.correctAnswers}</div>
                            <div className="text-sm text-gray-600">Correct</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-red-500">{submissionResult.totalQuestions - submissionResult.correctAnswers}</div>
                            <div className="text-sm text-gray-600">Incorrect</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-gray-700">{submissionResult.totalQuestions}</div>
                            <div className="text-sm text-gray-600">Total</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <h4 className="font-semibold text-gray-800 mb-3">What's Next?</h4>
                  {submissionResult && submissionResult.score >= 70 ? (
                    <p className="text-gray-600">
                      🎯 Great start! You're ready to proceed with the module content.
                    </p>
                  ) : (
                    <p className="text-gray-600">
                      📚 Consider reviewing the module materials before continuing.
                    </p>
                  )}
                </div>

                <div className="text-center mb-6">
                  <button
                    onClick={() => setShowDetailedReview(!showDetailedReview)}
                    className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                  >
                    {showDetailedReview ? 'Hide' : 'Show'} Question Review
                  </button>
                </div>

                {showDetailedReview && questionResults.length > 0 && (
                  <div className="text-left border-t pt-6">
                    <h3 className="text-lg font-semibold mb-4">Detailed Question Review:</h3>
                    <div className="space-y-3">
                      {questionResults.map((result, index) => (
                        <div key={result.questionId} className={`p-3 rounded-lg border ${result.isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
                          <div className="flex items-start gap-2">
                            {result.isCorrect ? (
                              <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            ) : (
                              <svg className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                            )}
                            <div className="flex-1">
                              <p className="font-medium text-gray-800 text-sm">Q{index + 1}: {result.questionText}</p>
                              <p className={`text-xs mt-1 ${result.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                                Your answer: {result.selectedAnswer}
                              </p>
                              {!result.isCorrect && (
                                <p className="text-xs text-green-700 mt-1">
                                  Correct answer: {result.correctAnswer}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-center mt-8 px-4">
                <button
                  onClick={handleContinue}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
                >
                  Continue to Module
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}