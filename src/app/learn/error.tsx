'use client';

export default function LearnError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-4">
      <div className="max-w-md text-center">
        <p className="text-4xl mb-4">&#x1F635;</p>
        <h2 className="text-xl font-bold text-white mb-2">Something went wrong</h2>
        <p className="text-gray-400 text-sm mb-6">{error.message || 'An unexpected error occurred in the learning section.'}</p>
        <button onClick={reset} className="px-6 py-2 bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 rounded-lg hover:bg-cyan-500/30 transition-colors">
          Try Again
        </button>
      </div>
    </div>
  );
}
