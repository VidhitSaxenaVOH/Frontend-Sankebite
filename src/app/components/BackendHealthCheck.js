'use client'
import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export default function BackendHealthCheck() {
  const [health, setHealth] = useState(null);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const healthStatus = await apiService.checkBackendHealth();
        setHealth(healthStatus);
      } catch (error) {
        setHealth({
          isHealthy: false,
          error: error.message
        });
      } finally {
        setIsChecking(false);
      }
    };

    checkHealth();
  }, []);

  if (isChecking) {
    return (
      <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4">
        <div className="flex items-center">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-700 mr-2"></div>
          Checking backend connection...
        </div>
      </div>
    );
  }

  if (!health?.isHealthy) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
        <div className="flex items-center justify-between">
          <div>
            <strong>Backend Connection Failed!</strong>
            <p className="text-sm mt-1">
              {health?.error || `Cannot connect to backend at ${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}`}
            </p>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
          >
            Retry
          </button>
        </div>
        
        <div className="mt-3 text-sm">
          <p><strong>Quick fixes:</strong></p>
          <ol className="list-decimal list-inside mt-1 space-y-1">
            <li>Make sure your backend server is running: <code className="bg-red-200 px-1 rounded">npm run dev</code></li>
            <li>Check if backend is on port 5000: <a href="http://localhost:5000/api/courses" target="_blank" className="underline">http://localhost:5000/api/courses</a></li>
            <li>Verify your .env.local has: <code className="bg-red-200 px-1 rounded">NEXT_PUBLIC_API_URL=http://localhost:5000</code></li>
            <li>Check backend console for errors</li>
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
      <div className="flex items-center">
        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        <strong>Backend Connected!</strong>
        <span className="ml-2 text-sm">Status: {health.status} {health.statusText}</span>
      </div>
    </div>
  );
}