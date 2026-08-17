"use client";

import { useState } from "react";
import BottomSheet from "@/components/BottomSheet";
import PersonChip from "@/components/PersonChip";
import { Person } from "@/lib/types";

interface AddEventSheetProps {
  open: boolean;
  onClose: () => void;
  onAdd: (data: { time: string; title: string; personIds: number[] }) => void;
  people: Person[];
}

export default function AddEventSheet({
  open,
  onClose,
  onAdd,
  people,
}: AddEventSheetProps) {
  const [time, setTime] = useState("");
  const [title, setTitle] = useState("");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  function togglePerson(id: number) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!time || !title.trim()) return;
    onAdd({ time, title: title.trim(), personIds: selectedIds });
    setTime("");
    setTitle("");
    setSelectedIds([]);
    onClose();
  }

  function handleClose() {
    setTime("");
    setTitle("");
    setSelectedIds([]);
    onClose();
  }

  return (
    <BottomSheet open={open} onClose={handleClose} title="Add Event">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">
            Time
          </label>
          <input
            type="time"
            step={300}
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
            className="w-full rounded-lg bg-gray-800 border border-gray-700 px-3 py-2.5 text-sm text-gray-100 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What's happening?"
            required
            className="w-full rounded-lg bg-gray-800 border border-gray-700 px-3 py-2.5 text-sm text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        {people.length > 0 && (
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1.5">
              People
            </label>
            <div className="flex flex-wrap gap-2">
              {people.map((p) => (
                <PersonChip
                  key={p.id}
                  name={p.name}
                  color={p.color}
                  selected={selectedIds.includes(p.id)}
                  onToggle={() => togglePerson(p.id)}
                />
              ))}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={!time || !title.trim()}
          className="mt-2 w-full rounded-lg bg-indigo-500 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600 active:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Add Event
        </button>
      </form>
    </BottomSheet>
  );
}
