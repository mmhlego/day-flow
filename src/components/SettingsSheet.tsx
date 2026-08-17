"use client";

import { useState } from "react";
import BottomSheet from "@/components/BottomSheet";
import { Timeline, Person } from "@/lib/types";
import { randomColor, generateId } from "@/lib/utils";

const PRESET_COLORS = [
  "#EF4444",
  "#F97316",
  "#EAB308",
  "#22C55E",
  "#14B8A6",
  "#3B82F6",
  "#8B5CF6",
  "#EC4899",
  "#F43F5E",
  "#06B6D4",
];

interface SettingsSheetProps {
  open: boolean;
  onClose: () => void;
  timeline: Timeline;
  onSave: (timeline: Timeline) => void;
}

export default function SettingsSheet({
  open,
  onClose,
  timeline,
  onSave,
}: SettingsSheetProps) {
  const [title, setTitle] = useState(timeline.title);
  const [people, setPeople] = useState<Person[]>(timeline.people);
  const [newName, setNewName] = useState("");
  const [newColor, setNewColor] = useState(randomColor());

  function addPerson() {
    if (!newName.trim()) return;
    const person: Person = {
      id: generateId(),
      name: newName.trim(),
      color: newColor,
    };
    setPeople((prev) => [...prev, person]);
    setNewName("");
    setNewColor(randomColor());
  }

  function removePerson(id: string) {
    setPeople((prev) => prev.filter((p) => p.id !== id));
  }

  function handleSave() {
    onSave({ ...timeline, title: title.trim() || timeline.title, people });
    onClose();
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="Settings">
      <div className="flex flex-col gap-5">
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

        <div>
          <label className="block text-xs font-medium text-gray-400 mb-2">
            People
          </label>
          <div className="flex flex-col gap-2 mb-3">
            {people.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-2.5 rounded-lg bg-gray-800 border border-gray-700 px-3 py-2"
              >
                <span
                  className="w-4 h-4 rounded-full shrink-0"
                  style={{ backgroundColor: p.color }}
                />
                <span className="flex-1 text-sm text-gray-100 truncate">
                  {p.name}
                </span>
                <button
                  onClick={() => removePerson(p.id)}
                  className="shrink-0 p-1 rounded text-gray-500 hover:text-red-400 transition-colors"
                  aria-label="Remove"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                type="button"
                className="w-9 h-9 rounded-lg border border-gray-700 flex items-center justify-center"
                style={{ backgroundColor: newColor }}
                aria-label="Pick color"
              />
              <input
                type="color"
                value={newColor}
                onChange={(e) => setNewColor(e.target.value)}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Name"
              onKeyDown={(e) => e.key === "Enter" && addPerson()}
              className="flex-1 rounded-lg bg-gray-800 border border-gray-700 px-3 py-2 text-sm text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
            <button
              onClick={addPerson}
              disabled={!newName.trim()}
              className="shrink-0 rounded-lg bg-gray-700 px-3 py-2 text-sm font-medium text-gray-200 hover:bg-gray-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Add
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            {PRESET_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setNewColor(c)}
                className={`w-7 h-7 rounded-full transition-transform ${
                  newColor === c
                    ? "ring-2 ring-white ring-offset-2 ring-offset-gray-900 scale-110"
                    : "hover:scale-110"
                }`}
                style={{ backgroundColor: c }}
                aria-label={`Color ${c}`}
              />
            ))}
          </div>
        </div>

        <button
          onClick={handleSave}
          className="mt-1 w-full rounded-lg bg-indigo-500 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600 active:bg-indigo-700"
        >
          Save
        </button>
      </div>
    </BottomSheet>
  );
}
