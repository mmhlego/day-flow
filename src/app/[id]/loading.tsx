"use client";

export default function Loading() {
  return (
    <div className="min-h-dvh bg-gray-950 animate-pulse">
      <header className="sticky top-0 z-40 bg-gray-950/80 border-b border-gray-800">
        <div className="max-w-md mx-auto flex items-center gap-3 px-4 py-3">
          <div className="w-8 h-8 bg-gray-800 rounded-lg" />
          <div className="flex-1">
            <div className="h-4 w-32 bg-gray-800 rounded mb-1" />
            <div className="h-3 w-20 bg-gray-800 rounded" />
          </div>
          <div className="w-8 h-8 bg-gray-800 rounded-lg" />
        </div>
      </header>
      <div className="max-w-md mx-auto px-4 pt-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex items-center h-14">
            <div className="w-12 h-3 bg-gray-800 rounded mr-3" />
            <div className="w-2.5 h-2.5 bg-gray-800 rounded-full mr-3" />
            <div className="flex-1 h-10 bg-gray-800 rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  );
}
