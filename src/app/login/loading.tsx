"use client";

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4 animate-pulse">
      <div className="w-full max-w-sm bg-gray-800 border border-gray-700 rounded-xl p-8">
        <div className="h-8 w-28 bg-gray-700 rounded mx-auto mb-8" />
        <div className="h-12 bg-gray-700 rounded-lg mb-4" />
        <div className="h-12 bg-gray-700 rounded-lg" />
      </div>
    </div>
  );
}
