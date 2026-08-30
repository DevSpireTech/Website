'use client';

import * as React from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 text-center font-sans">
        <h2 className="text-3xl font-bold mb-4">Application Error</h2>
        <p className="text-gray-400 mb-6 max-w-md">
          A critical system error occurred. Please refresh the page to restore functionality.
        </p>
        <button
          onClick={() => reset()}
          className="px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-colors"
        >
          Reset Application
        </button>
      </body>
    </html>
  );
}
