import { Timeline } from "./types";
import { triggerSavedToast } from "@/components/SavedToast";

export async function fetchTimelines(): Promise<Timeline[]> {
  const res = await fetch("/api/timelines");
  if (!res.ok) throw new Error("Failed to fetch timelines");
  return res.json();
}

export async function fetchTimeline(date: string): Promise<Timeline | null> {
  const res = await fetch(`/api/timelines/${date}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to fetch timeline");
  return res.json();
}

export async function saveTimeline(timeline: Timeline): Promise<void> {
  const res = await fetch(`/api/timelines/${timeline.date}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(timeline),
  });
  if (!res.ok) throw new Error("Failed to save timeline");
  triggerSavedToast();
}

export async function createTimeline(timeline: Timeline): Promise<void> {
  const res = await fetch("/api/timelines", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(timeline),
  });
  if (!res.ok) throw new Error("Failed to create timeline");
  triggerSavedToast();
}

export async function deleteTimeline(date: string): Promise<void> {
  const res = await fetch(`/api/timelines/${date}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete timeline");
  triggerSavedToast();
}
