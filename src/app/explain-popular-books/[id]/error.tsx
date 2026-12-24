
'use client';
import { useEffect } from 'react';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {

  useEffect(() => {
    console.error('Error loading popular book:', error);

  }, [error]);

  
  return (

    <main className="flex items-center justify-center h-screen bg-red-50">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-red-700 mb-4">
          Something went wrong
        </h1>
        <p className="text-gray-700 mb-6">
          We couldn’t load this book. Please try again or go back.
        </p>
        <button onClick={() => reset()}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
        >
          Try Again
        </button>
      </div>
    </main>
    
  );
}
