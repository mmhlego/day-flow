"use client";

import { useState } from "react";
import BottomSheet from "@/components/BottomSheet";
import PersonChip from "@/components/PersonChip";
import { TimelineEvent, Person } from "@/lib/types";

interface EventEditSheetProps {
  open: boolean;
  onClose: () => void;
  event: TimelineEvent | null;
  people: Person[];
  onSave: (event: TimelineEvent) => void;
  onDelete: (id: string) => void;
}

export default function EventEditSheet({
  open,
  onClose,
  event,
  people,
  onSave,
  onDelete,
}: EventEditSheetProps) {
  const [title, setTitle] = useState(event?.title ?? "");
  const [selectedIds, setSelectedIds] = useState<string[]>(
    event?.personIds ?? []
  );

  function togglePerson(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function handleSave() {
    if (!event || !title.trim()) return;
    onSave({
      ...event,
      title: title.trim(),
      personIds: selectedIds,
    });
    onClose();
  }

  function handleUncomplete() {
    if (!event) return;
    onSave({ ...event, completedAt: null });
    onClose();
  }

  function handleDelete() {
    if (!event) return;
    onDelete(event.id);
    onClose();
  }

  if (!event) return null;

  const isCompleted = event.completedAt !== null;

  return (
    <BottomSheet open={open} onClose={onClose} title="Edit Event">
      <div className="flex flex-col gap-4">
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg bg-gray-800 border border-gray-700 px-3 py-2.5 text-sm text-gray-100 focus:outline-none focus:border-indigo-500 transition-colors"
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

        <div className="flex flex-col gap-2 mt-2">
          <button
            onClick={handleSave}
            disabled={!title.trim()}
            className="w-full rounded-lg bg-indigo-500 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600 active:bg-indigo-700 disabled:opacity-40"
          >
            Save
          </button>

          {isCompleted && (
            <button
              onClick={handleUncomplete}
              className="w-full rounded-lg bg-gray-700 py-2.5 text-sm font-medium text-gray-200 transition-colors hover:bg-gray-600 active:bg-gray-500"
            >
              Mark as not done
            </button>
          )}

          <button
            onClick={handleDelete}
            className="w-full rounded-lg py-2.5 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/10 active:bg-red-500/20"
          >
            Delete event
          </button>
        </div>
      </div>
    </BottomSheet>
  );
}
