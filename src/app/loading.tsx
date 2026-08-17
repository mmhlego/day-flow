"use client";

export default function Loading() {
  return (
    <div className="max-w-md mx-auto min-h-dvh bg-gray-950 animate-pulse">
      <header className="flex items-center justify-between px-4 pt-6 pb-4">
        <div className="h-7 w-24 bg-gray-800 rounded" />
        <div className="w-10 h-10 bg-gray-800 rounded-full" />
      </header>
      <div className="flex flex-col gap-3 px-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 bg-gray-800 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
