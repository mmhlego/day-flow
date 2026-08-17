"use client";

import { useState, useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import { loadTimelines } from "@/lib/db";
import { isPast, isToday, isTomorrow, formatDate } from "@/lib/utils";
import NewTimelineSheet from "@/components/NewTimelineSheet";

const empty: never[] = [];
const subscribe = () => () => {};
function getSnapshot() {
  return typeof window !== "undefined" ? "client" : "server";
}

export default function Home() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const env = useSyncExternalStore(subscribe, getSnapshot, () => "server");
  const isClient = env === "client";

  const timelines = isClient
    ? loadTimelines()
        .slice()
        .sort((a, b) => a.date.localeCompare(b.date))
    : empty;

  const handleCreated = useCallback(() => {
    setSheetOpen(false);
    setRefreshKey((k) => k + 1);
  }, []);

  return (
    <div className="max-w-md mx-auto min-h-dvh bg-gray-950">
      <header className="flex items-center justify-between px-4 pt-6 pb-4">
        <h1 className="text-2xl font-bold text-indigo-500">DayFlow</h1>
        <button
          onClick={() => setSheetOpen(true)}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-indigo-500 text-white active:scale-95 transition-transform"
          aria-label="New timeline"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </header>

      <main key={refreshKey} className="flex flex-col gap-3 px-4 pb-8">
        {!isClient ? null : timelines.length === 0 ? (
          <div className="flex flex-col items-center justify-center pt-32 text-center">
            <p className="text-gray-400 text-lg">No timelines yet</p>
            <button
              onClick={() => setSheetOpen(true)}
              className="mt-4 text-indigo-400 font-medium active:underline"
            >
              Create your first timeline
            </button>
          </div>
        ) : (
          timelines.map((t) => {
            const past = isPast(t.date);
            const today = isToday(t.date);
            const tomorrow = isTomorrow(t.date);
            return (
              <Link
                key={t.id}
                href={`/${t.id}`}
                className={`block rounded-xl border p-4 transition-all active:scale-[0.98] ${
                  today
                    ? "border-l-4 border-l-indigo-500 border-gray-700 bg-gray-800"
                    : "border-gray-700 bg-gray-800"
                } ${past ? "opacity-50 grayscale" : ""}`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`text-xs font-medium ${today ? "text-indigo-400" : "text-gray-500"}`}
                  >
                    {formatDate(t.date)}
                  </span>
                  {today && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400">
                      Today
                    </span>
                  )}
                  {tomorrow && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-gray-700 text-gray-300">
                      Tomorrow
                    </span>
                  )}
                </div>
                <h3
                  className={`text-base font-semibold truncate ${
                    today ? "text-gray-100" : past ? "text-gray-400" : "text-gray-200"
                  }`}
                >
                  {t.title}
                </h3>
              </Link>
            );
          })
        )}
      </main>

      <NewTimelineSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onCreated={handleCreated}
      />
    </div>
  );
}
