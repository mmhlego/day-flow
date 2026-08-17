import { NextResponse } from "next/server";
import { getTimelineByDate, saveTimeline, deleteTimelineByDate } from "@/lib/db-pg";
import { Timeline } from "@/lib/types";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ date: string }> }
) {
  try {
    const { date } = await params;
    const timeline = await getTimelineByDate(date);
    if (!timeline) {
      return NextResponse.json({ error: "Timeline not found" }, { status: 404 });
    }
    return NextResponse.json(timeline);
  } catch (error) {
    console.error("Failed to fetch timeline:", error);
    return NextResponse.json({ error: "Failed to fetch timeline" }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ date: string }> }
) {
  try {
    const { date } = await params;
    const timeline: Timeline = await request.json();
    if (timeline.date !== date) {
      return NextResponse.json({ error: "Date mismatch" }, { status: 400 });
    }
    await saveTimeline(timeline);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to update timeline:", error);
    return NextResponse.json({ error: "Failed to update timeline" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ date: string }> }
) {
  try {
    const { date } = await params;
    await deleteTimelineByDate(date);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete timeline:", error);
    return NextResponse.json({ error: "Failed to delete timeline" }, { status: 500 });
  }
}
