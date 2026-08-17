import { NextResponse } from "next/server";
import { getAllTimelines, saveTimeline } from "@/lib/db-pg";
import { Timeline } from "@/lib/types";

export async function GET() {
  try {
    const timelines = await getAllTimelines();
    return NextResponse.json(timelines);
  } catch (error) {
    console.error("Failed to fetch timelines:", error);
    return NextResponse.json({ error: "Failed to fetch timelines" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const timeline: Timeline = await request.json();
    await saveTimeline(timeline);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to save timeline:", error);
    return NextResponse.json({ error: "Failed to save timeline" }, { status: 500 });
  }
}
