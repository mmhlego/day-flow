"use client";

import { useState } from "react";
import BottomSheet from "@/components/BottomSheet";
import { TimelineEvent } from "@/lib/types";

interface CompleteEventSheetProps {
  open: boolean;
  onClose: () => void;
  event: TimelineEvent | null;
  onComplete: (event: TimelineEvent, completedAt: string) => void;
}

export default function CompleteEventSheet({
  open,
  onClose,
  event,
  onComplete,
}: CompleteEventSheetProps) {
  const [showCustom, setShowCustom] = useState(false);
  const [customTime, setCustomTime] = useState("");

  function handleDoneNow() {
    if (!event) return;
    onComplete(event, new Date().toISOString());
    reset();
    onClose();
  }

  function handleCustom() {
    if (!event || !customTime) return;
    const now = new Date();
    const [h, m] = customTime.split(":").map(Number);
    now.setHours(h, m, 0, 0);
    onComplete(event, now.toISOString());
    reset();
    onClose();
  }

  function reset() {
    setShowCustom(false);
    setCustomTime("");
  }

  function handleClose() {
    reset();
    onClose();
  }

  if (!event) return null;

  return (
    <BottomSheet open={open} onClose={handleClose} title="Complete Event">
      <div className="flex flex-col gap-3">
        <p className="text-sm text-gray-400">
          When did you finish <span className="text-gray-100 font-medium">{event.title}</span>?
        </p>

        <button
          onClick={handleDoneNow}
          className="w-full py-3 rounded-lg bg-green-600 text-white font-semibold text-sm active:scale-[0.98] transition-transform"
        >
          Done right now
        </button>

        <button
          onClick={() => setShowCustom(true)}
          className={`w-full py-3 rounded-lg text-sm font-medium transition-all ${
            showCustom
              ? "bg-indigo-500 text-white"
              : "bg-gray-800 border border-gray-700 text-gray-300 active:bg-gray-700"
          }`}
        >
          Set specific time
        </button>

        {showCustom && (
          <div className="flex gap-2">
            <input
              type="time"
              step={300}
              value={customTime}
              onChange={(e) => setCustomTime(e.target.value)}
              className="flex-1 rounded-lg bg-gray-800 border border-gray-700 px-3 py-2.5 text-sm text-gray-100 focus:outline-none focus:border-indigo-500 transition-colors"
            />
            <button
              onClick={handleCustom}
              disabled={!customTime}
              className="shrink-0 px-5 py-2.5 rounded-lg bg-indigo-500 text-white text-sm font-semibold active:scale-[0.98] transition-transform disabled:opacity-40"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </BottomSheet>
  );
}
