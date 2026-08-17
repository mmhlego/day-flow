import { Timeline } from "./types";

const STORAGE_KEY = "dayflow_timelines";

export function loadTimelines(): Timeline[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveTimelines(timelines: Timeline[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(timelines));
}

export function getTimeline(id: string): Timeline | null {
  const timelines = loadTimelines();
  return timelines.find((t) => t.id === id) ?? null;
}

export function saveTimeline(timeline: Timeline): void {
  const timelines = loadTimelines();
  const idx = timelines.findIndex((t) => t.id === timeline.id);
  if (idx >= 0) {
    timelines[idx] = timeline;
  } else {
    timelines.push(timeline);
  }
  saveTimelines(timelines);
}

export function deleteTimeline(id: string): void {
  const timelines = loadTimelines().filter((t) => t.id !== id);
  saveTimelines(timelines);
}
