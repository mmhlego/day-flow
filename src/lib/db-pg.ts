import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { timelines } from "./schema";
import { eq } from "drizzle-orm";
import { Timeline } from "./types";

const client = postgres(process.env.DATABASE_URL!);
const db = drizzle(client);

export async function getAllTimelines(): Promise<Timeline[]> {
  const rows = await db.select().from(timelines).orderBy(timelines.date);
  return rows.map((row) => row.data);
}

export async function getTimelineByDate(date: string): Promise<Timeline | null> {
  const rows = await db.select().from(timelines).where(eq(timelines.date, date)).limit(1);
  return rows[0]?.data ?? null;
}

export async function saveTimeline(timeline: Timeline): Promise<void> {
  await db
    .insert(timelines)
    .values({
      date: timeline.date,
      data: timeline,
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: timelines.date,
      set: {
        data: timeline,
        updatedAt: new Date(),
      },
    });
}

export async function deleteTimelineByDate(date: string): Promise<void> {
  await db.delete(timelines).where(eq(timelines.date, date));
}
