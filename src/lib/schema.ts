import { pgTable, serial, jsonb, timestamp, text } from "drizzle-orm/pg-core";
import { Timeline } from "./types";

export const timelines = pgTable("timelines", {
  id: serial("id").primaryKey(),
  date: text("date").notNull().unique(),
  data: jsonb("data").$type<Timeline>().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
