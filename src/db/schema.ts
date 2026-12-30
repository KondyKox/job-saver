import { STATUSES } from "@/lib/statuses";
import {
  pgTable,
  integer,
  text,
  timestamp,
  pgEnum,
  boolean,
  doublePrecision,
  jsonb,
  date,
  primaryKey,
  customType,
} from "drizzle-orm/pg-core";

export const statusEnum = pgEnum("status", STATUSES);

export const offers = pgTable("offers", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  title: text("title").notNull(),
  company: text("company").notNull(),
  description: text("description"),
  url: text("url").notNull().unique(),
  status: statusEnum("status").notNull().default("saved"),
  postedAt: timestamp("posted_at", { withTimezone: true }),
  expiresAt: timestamp("expires_at", { withTimezone: true }),
  remote: boolean("remote").notNull().default(false),
  location: text("location"),
  employmentType: text("employment_type"),
  salaryMin: doublePrecision("salary_min"),
  salaryMax: doublePrecision("salary_max"),
  salaryCurrency: text("salary_currency"),
  salaryUnit: text("salary_unit"), // "HOUR" | "MONTH" | "YEAR"
  coverLetter: text("cover_letter"),
  raw: jsonb("raw").$type<Record<string, unknown>>(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const settings = pgTable("settings", {
  id: integer("id").primaryKey().default(1),
  firstName: text("first_name").notNull().default(""),
  lastName: text("last_name").notNull().default(""),
  email: text("email").notNull().default(""),
  phone: text("phone").notNull().default(""),
  profile: text("profile").notNull().default(""),
  aiRules: text("ai_rules").notNull().default(""),
  searchKeywords: text("search_keywords").notNull().default(""),
  searchLocation: text("search_location").notNull().default(""),
});

/** Raw bytes. Drizzle has no built-in type for it. */
const bytea = customType<{ data: Buffer }>({ dataType: () => "bytea" });

/** One row, like `settings`. A separate table, so reading settings doesn't load the whole file. */
export const cv = pgTable("cv", {
  id: integer("id").primaryKey().default(1),
  fileName: text("file_name").notNull(),
  size: integer("size").notNull(), // bytes
  data: bytea("data").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/** How many live requests the public demo made on a given day (see `lib/demo/usage.ts`). */
export const demoUsage = pgTable(
  "demo_usage",
  {
    day: date("day").notNull(), // UTC
    kind: text("kind").notNull(), // "search" | "scrape"
    count: integer("count").notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.day, t.kind] })],
);
