"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BottomSheet from "@/components/BottomSheet";
import * as api from "@/lib/api";
import { Timeline } from "@/lib/types";

interface NewTimelineSheetProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

function dateStr(d: Date): string {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function NewTimelineSheet({
  open,
  onClose,
  onCreated,
}: NewTimelineSheetProps) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [showCustom, setShowCustom] = useState(false);

  const today = dateStr(new Date());
  const tomorrow = dateStr(new Date(Date.now() + 86400000));

  async function handleCreate() {
    if (!selectedDate) return;
    const timeline: Timeline = {
      date: selectedDate,
      title: title.trim() || "Untitled",
      people: [],
      events: [],
      nextId: 1,
    };
    await api.createTimeline(timeline);
    reset();
    onCreated();
    router.push(`/${selectedDate}`);
  }

  function reset() {
    setTitle("");
    setSelectedDate(null);
    setShowCustom(false);
  }

  function handleClose() {
    reset();
    onClose();
  }

  return (
    <BottomSheet open={open} onClose={handleClose} title="New Timeline">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-gray-400">Date</label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedDate(today);
                setShowCustom(false);
              }}
              className={`py-3 rounded-lg text-sm font-medium transition-all ${
                selectedDate === today && !showCustom
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-800 border border-gray-700 text-gray-300 active:bg-gray-700"
              }`}
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedDate(tomorrow);
                setShowCustom(false);
              }}
              className={`py-3 rounded-lg text-sm font-medium transition-all ${
                selectedDate === tomorrow && !showCustom
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-800 border border-gray-700 text-gray-300 active:bg-gray-700"
              }`}
            >
              Tomorrow
            </button>
            <button
              type="button"
              onClick={() => setShowCustom(true)}
              className={`py-3 rounded-lg text-sm font-medium transition-all ${
                showCustom
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-800 border border-gray-700 text-gray-300 active:bg-gray-700"
              }`}
            >
              Custom
            </button>
          </div>

          {showCustom && (
            <input
              type="date"
              value={selectedDate ?? ""}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full h-12 rounded-lg bg-gray-800 border border-gray-700 text-gray-100 px-3 text-base focus:outline-none focus:border-indigo-500 transition-colors"
            />
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="timeline-title" className="text-sm text-gray-400">
            Title
          </label>
          <input
            id="timeline-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Untitled"
            className="w-full h-12 rounded-lg bg-gray-800 border border-gray-700 text-gray-100 px-3 text-base placeholder:text-gray-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        <button
          onClick={handleCreate}
          disabled={!selectedDate}
          className="w-full h-12 rounded-lg bg-indigo-500 text-white font-semibold text-base active:scale-[0.98] transition-transform disabled:opacity-40 disabled:active:scale-100 mt-2"
        >
          Create
        </button>
      </div>
    </BottomSheet>
  );
}
