'use client'
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import { apiService } from '../services/api';

export default function Assessment({ moduleId, type = 'pre' }) {
  const router = useRouter();
  const { user: clerkUser, isLoaded, isSignedIn } = useUser();
  const [assessment, setAssessment] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState(null);

  // Transform Clerk user to our format
  const user = clerkUser ? {
    id: clerkUser.id,
    name: clerkUser.fullName || clerkUser.firstName || 'User',
    email: clerkUser.primaryEmailAddress?.emailAddress || null,
    isAnonymous: false
  } : {
    id: 'anonymous_user',
    name: 'Guest User',
    email: null,
    isAnonymous: true
  };

  useEffect(() => {
    const fetchAssessment = async () => {
      if (!isLoaded) return;

      try {
        const data = await apiService.getAssessment(moduleId, type);
        setAssessment(data);
        setAnswers(new Array(data.questions.length).fill(null));
        setTimeLeft(data.timeLimit * 60); // Convert minutes to seconds
      } catch (error) {
        console.error('Error fetching assessment:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (moduleId) {
      fetchAssessment();
    }
  }, [moduleId, type, isLoaded]);

  // Timer countdown
  useEffect(() => {
    if (timeLeft > 0 && !showResults) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showResults) {
      handleSubmit();
    }
  }, [timeLeft, showResults]);

  const handleAnswerSelect = (questionIndex, optionIndex) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      
      const result = await apiService.submitAssessment({
        assessmentId: assessment._id,
        moduleId: moduleId,
        userId: user.id,
        answers: answers
      });

      setResults(result);
      setShowResults(true);
    } catch (error) {
      console.error('Error submitting assessment:', error);
      alert('Error submitting assessment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const goToNextQuestion = () => {
    if (currentQuestion < assessment.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const goToPreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  if (!isLoaded || isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading assessment...</p>
        </div>
      </div>
    );
  }

  if (!assessment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 mb-4">
            <svg className="h-16 w-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-red-600 mb-4">Assessment Not Found</h1>
          <p className="text-gray-600 mb-6">Failed to load assessment</p>
          <button 
            onClick={() => router.push(`/modules/${moduleId}`)}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Back to Module
          </button>
        </div>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className={`mb-6 ${results.passed ? 'text-green-600' : 'text-red-600'}`}>
              <svg className="h-20 w-20 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                {results.passed ? (
                  <path d="M9 16.17L4.83 12l-1.42 1.42L9 19 21 7l-1.42-1.42z"/>
                ) : (
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                )}
              </svg>
            </div>
            
            <h1 className="text-3xl font-bold mb-4">
              {results.passed ? 'Congratulations!' : 'Assessment Complete'}
            </h1>
            
            <div className="mb-6">
              <div className="text-4xl font-bold mb-2">{results.score}%</div>
              <p className="text-gray-600">
                You answered {results.correctAnswers} out of {results.totalQuestions} questions correctly
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Passing score: {results.passingScore}%
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push(`/modules/${moduleId}`)}
                className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Back to Module
              </button>
              <button
                onClick={() => {
                  setShowResults(false);
                  setCurrentQuestion(0);
                  setAnswers(new Array(assessment.questions.length).fill(null));
                  setTimeLeft(assessment.timeLimit * 60);
                }}
                className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors"
              >
                Retake Assessment
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="bg-blue-500 text-white p-6 rounded-lg mb-6">
          <h1 className="text-2xl font-bold mb-2">{assessment.title}</h1>
          <p className="mb-4">{assessment.description}</p>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <span>Question {currentQuestion + 1} of {assessment.questions.length}</span>
            <span className="bg-red-500 px-3 py-1 rounded text-sm">
              Time: {formatTime(timeLeft)}
            </span>
          </div>
        </div>

        {/* Question */}
        <div className="bg-white border rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">
            {assessment.questions[currentQuestion].question}
          </h2>
          
          <div className="space-y-3">
            {assessment.questions[currentQuestion].options.map((option, index) => (
              <label key={index} className="flex items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="radio"
                  name={`question-${currentQuestion}`}
                  value={index}
                  checked={answers[currentQuestion] === index}
                  onChange={() => handleAnswerSelect(currentQuestion, index)}
                  className="mr-3"
                />
                <span>{option.text}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
          <button
            onClick={goToPreviousQuestion}
            disabled={currentQuestion === 0}
            className="bg-gray-500 text-white px-6 py-2 rounded-lg disabled:opacity-50 hover:bg-gray-600 transition-colors"
          >
            Previous
          </button>

          {currentQuestion < assessment.questions.length - 1 ? (
            <button
              onClick={goToNextQuestion}
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || answers.includes(null)}
              className="bg-green-500 text-white px-6 py-2 rounded-lg disabled:opacity-50 hover:bg-green-600 transition-colors"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Assessment'}
            </button>
          )}
        </div>

        {/* Progress indicator */}
        <div className="flex flex-wrap justify-center gap-2">
          {assessment.questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuestion(index)}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors ${
                answers[index] !== null
                  ? 'bg-green-500 text-white'
                  : index === currentQuestion
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        {/* Warning for unanswered questions */}
        {answers.includes(null) && (
          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-yellow-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <p className="text-yellow-800 text-sm">
                Please answer all questions before submitting the assessment.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}