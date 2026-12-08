import { STATUSES } from "@/lib/statuses";
import { pgTable, integer, text, timestamp, pgEnum } from "drizzle-orm/pg-core";

export const statusEnum = pgEnum("status", STATUSES);

export const offers = pgTable("offers", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  title: text("title").notNull(),
  company: text("company").notNull(),
  description: text("description"),
  url: text("url").notNull().unique(),
  status: statusEnum("status").notNull().default("saved"),
  coverLetter: text("cover_letter"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
