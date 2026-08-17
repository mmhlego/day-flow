"use client";

import { Person, TimelineEvent } from "@/lib/types";
import { formatTime, getCurrentTimeHHMM, isToday } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";

function getCompletionStatus(
  scheduledTime: string,
  completedAt: string
): "ahead" | "ontime" | "overdue" {
  const [sh, sm] = scheduledTime.split(":").map(Number);
  const completed = new Date(completedAt);
  const ch = completed.getHours();
  const cm = completed.getMinutes();
  const scheduledMinutes = sh * 60 + sm;
  const completedMinutes = ch * 60 + cm;
  if (completedMinutes < scheduledMinutes) return "ahead";
  if (completedMinutes === scheduledMinutes) return "ontime";
  return "overdue";
}

function StatusBadge({ status }: { status: "ahead" | "ontime" | "overdue" }) {
  const config = {
    ahead: { label: "Early", color: "text-blue-400 bg-blue-500/10" },
    ontime: { label: "On time", color: "text-green-400 bg-green-500/10" },
    overdue: { label: "Late", color: "text-amber-400 bg-amber-500/10" },
  };
  const { label, color } = config[status];
  return (
    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${color}`}>
      {label}
    </span>
  );
}

interface TimelineLineProps {
  events: TimelineEvent[];
  people: Person[];
  date: string;
  onComplete: (event: TimelineEvent) => void;
  onSelect: (event: TimelineEvent) => void;
  currentRef: React.RefObject<HTMLDivElement | null>;
}

export default function TimelineLine({
  events,
  people,
  date,
  onComplete,
  onSelect,
  currentRef,
}: TimelineLineProps) {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const now = getCurrentTimeHHMM();
  const showCurrentTime = isToday(date);
  const currentHour = showCurrentTime ? parseInt(now.split(":")[0]) : -1;

  const sorted = [...events]
    .map((e) => {
      if (e.completedAt) {
        const d = new Date(e.completedAt);
        return {
          ...e,
          displayHour: d.getHours(),
          displayTime: `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`,
        };
      }
      return {
        ...e,
        displayHour: parseInt(e.time.split(":")[0]),
        displayTime: e.time,
      };
    })
    .sort((a, b) => a.displayTime.localeCompare(b.displayTime));

  function getPeopleForEvent(event: TimelineEvent): Person[] {
    return people.filter((p) => event.personIds.includes(p.id));
  }

  return (
    <div className="relative">
      {/* Continuous vertical line */}
      <div className="absolute top-0 bottom-0 left-[83px] w-px bg-gray-800" />

      {hours.map((hour) => {
        const hh = String(hour).padStart(2, "0");
        const hourStr = `${hh}:00`;
        const hourEvents = sorted.filter((e) => e.displayHour === hour);
        const isCurrent = showCurrentTime && hour === currentHour;

        return (
          <div key={hour} className="relative flex min-h-14">
            {/* Time label */}
            <div className="w-18 shrink-0 pt-0 pr-2 text-right">
              <span
                className={`text-xs font-mono ${isCurrent ? "text-indigo-400 font-semibold" : "text-gray-600"
                  }`}
              >
                {formatTime(hourStr)}
              </span>
            </div>

            {/* Circle + lines column */}
            <div className="relative w-6 shrink-0 flex flex-col items-center pt-2">
              {/* Circle */}
              <div className="relative z-10">
                <div className="w-2.5 h-2.5 rounded-full border-2 bg-gray-950 border-gray-500" />
                {/* Current time dot */}
                {isCurrent && (
                  <div
                    ref={currentRef}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="w-3.5 h-3.5 rounded-full bg-indigo-500 border-2 border-gray-950" />
                  </div>
                )}
              </div>
            </div>

            {/* Horizontal line + events */}
            <div className="flex-1 min-w-0 relative">
              {/* Horizontal line at top */}
              <div className="absolute left-0 right-0 top-3 h-px bg-gray-800" />

              {/* Events */}
              <div className="pt-7 pb-0 pl-1">
                <AnimatePresence mode="popLayout">
                  {hourEvents.map((event) => {
                    const pList = getPeopleForEvent(event);
                    const isCompleted = event.completedAt !== null;
                    const status = event.completedAt !== null
                      ? getCompletionStatus(event.time, event.completedAt)
                      : null;

                    return (
                      <motion.div
                        key={event.id}
                        layout
                        layoutId={String(event.id)}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{
                          layout: { type: "spring", stiffness: 300, damping: 30 },
                          opacity: { duration: 0.2 },
                          scale: { duration: 0.2 },
                        }}
                        onClick={() => onSelect(event)}
                        className={`flex items-start gap-2 p-2.5 rounded-lg mb-1 cursor-pointer ${isCompleted
                          ? "bg-gray-800/50 border border-gray-700/50 opacity-60"
                          : "bg-gray-800 border border-gray-700 hover:border-gray-600"
                          }`}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            {isCompleted && event.completedAt ? (
                              (() => {
                                const completedTime = `${String(new Date(event.completedAt).getHours()).padStart(2, "0")}:${String(new Date(event.completedAt).getMinutes()).padStart(2, "0")}`;
                                const sameTime = completedTime === event.time;
                                return (
                                  <>
                                    <span className={`text-xs font-mono ${sameTime ? "text-gray-400" : "text-gray-500 line-through"}`}>
                                      {formatTime(event.time)}
                                    </span>
                                    {!sameTime && (
                                      <span className="text-xs font-mono text-gray-400">
                                        {formatTime(completedTime)}
                                      </span>
                                    )}
                                    {status && <StatusBadge status={status} />}
                                  </>
                                );
                              })()
                            ) : (
                              <span className="text-xs font-mono text-gray-400">
                                {formatTime(event.time)}
                              </span>
                            )}
                          </div>
                          <p
                            className={`text-sm font-medium mt-0.5 ${isCompleted
                              ? "line-through text-gray-500"
                              : "text-gray-100"
                              }`}
                          >
                            {event.title}
                          </p>
                          {pList.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-1.5">
                              {pList.map((p) => (
                                <span
                                  key={p.id}
                                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium bg-gray-700/50 text-gray-300"
                                >
                                  <span
                                    className="w-1.5 h-1.5 rounded-full"
                                    style={{ backgroundColor: p.color }}
                                  />
                                  {p.name}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        {!isCompleted && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onComplete(event);
                            }}
                            className="shrink-0 w-6 h-6 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:border-green-500 hover:text-green-400 transition-colors"
                            aria-label="Complete"
                          >
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </button>
                        )}
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
