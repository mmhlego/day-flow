"use client";

import { useState, useRef, useSyncExternalStore } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Timeline, TimelineEvent } from "@/lib/types";
import { getTimeline, saveTimeline } from "@/lib/db";
import { formatDate, generateId } from "@/lib/utils";
import TimelineLine from "@/components/TimelineLine";
import AddEventSheet from "@/components/AddEventSheet";
import SettingsSheet from "@/components/SettingsSheet";
import EventEditSheet from "@/components/EventEditSheet";
import CompleteEventSheet from "@/components/CompleteEventSheet";

const subscribe = () => () => {};
function getSnapshot() {
  return typeof window !== "undefined" ? "client" : "server";
}

export default function TimelinePage() {
  const { id } = useParams<{ id: string }>();
  const env = useSyncExternalStore(subscribe, getSnapshot, () => "server");
  const isClient = env === "client";

  const [timeline, setTimeline] = useState<Timeline | null>(() =>
    isClient ? getTimeline(id) : null
  );
  const [addOpen, setAddOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(
    null
  );
  const [completingEvent, setCompletingEvent] = useState<TimelineEvent | null>(
    null
  );
  const currentRef = useRef<HTMLDivElement>(null);

  function handleComplete(event: TimelineEvent, completedAt: string) {
    if (!timeline) return;
    const updated = {
      ...timeline,
      events: timeline.events.map((e) =>
        e.id === event.id ? { ...e, completedAt } : e
      ),
    };
    saveTimeline(updated);
    setTimeline(updated);
  }

  function handleEventSave(event: TimelineEvent) {
    if (!timeline) return;
    const updated = {
      ...timeline,
      events: timeline.events.map((e) => (e.id === event.id ? event : e)),
    };
    saveTimeline(updated);
    setTimeline(updated);
  }

  function handleEventDelete(eventId: string) {
    if (!timeline) return;
    const updated = {
      ...timeline,
      events: timeline.events.filter((e) => e.id !== eventId),
    };
    saveTimeline(updated);
    setTimeline(updated);
  }

  function handleAdd(data: {
    time: string;
    title: string;
    personIds: string[];
  }) {
    if (!timeline) return;
    const newEvent: TimelineEvent = {
      id: generateId(),
      time: data.time,
      title: data.title,
      personIds: data.personIds,
      completedAt: null,
    };
    const updated = {
      ...timeline,
      events: [...timeline.events, newEvent],
    };
    saveTimeline(updated);
    setTimeline(updated);
  }

  function handleSave(updated: Timeline) {
    saveTimeline(updated);
    setTimeline(updated);
  }

  if (!isClient) {
    return <div className="min-h-dvh bg-gray-950" />;
  }

  if (!timeline) {
    return (
      <div className="min-h-dvh bg-gray-950 flex flex-col items-center justify-center gap-4 px-4">
        <p className="text-gray-400 text-sm">Timeline not found</p>
        <Link
          href="/"
          className="text-indigo-400 text-sm font-medium hover:text-indigo-300 transition-colors"
        >
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-gray-950 text-gray-100">
      <header className="sticky top-0 z-40 bg-gray-950/80 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-md mx-auto flex items-center gap-3 px-4 py-3">
          <Link
            href="/"
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-gray-800 transition-colors"
            aria-label="Back"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </Link>
          <div className="flex-1 min-w-0">
            <h1 className="text-base font-semibold truncate">
              {timeline.title}
            </h1>
            <p className="text-xs text-gray-500">{formatDate(timeline.date)}</p>
          </div>
          <button
            onClick={() => setSettingsOpen(true)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-gray-800 transition-colors"
            aria-label="Settings"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 pt-4 pb-24">
        <TimelineLine
          events={timeline.events}
          people={timeline.people}
          date={timeline.date}
          onComplete={(e) => setCompletingEvent(e)}
          onSelect={setSelectedEvent}
          currentRef={currentRef}
        />
      </main>

      <button
        onClick={() => setAddOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
        aria-label="Add event"
      >
        <svg
          width="24"
          height="24"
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

      <AddEventSheet
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onAdd={handleAdd}
        people={timeline.people}
      />

      <SettingsSheet
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        timeline={timeline}
        onSave={handleSave}
      />

      <EventEditSheet
        key={selectedEvent?.id}
        open={selectedEvent !== null}
        onClose={() => setSelectedEvent(null)}
        event={selectedEvent}
        people={timeline.people}
        onSave={handleEventSave}
        onDelete={handleEventDelete}
      />

      <CompleteEventSheet
        open={completingEvent !== null}
        onClose={() => setCompletingEvent(null)}
        event={completingEvent}
        onComplete={handleComplete}
      />
    </div>
  );
}
