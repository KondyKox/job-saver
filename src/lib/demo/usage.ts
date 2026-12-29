import { db } from "@/db";
import { demoUsage } from "@/db/schema";
import { lt, sql } from "drizzle-orm";

/**
 * Live requests per day for ALL demo visitors together. Jooble gives 100 a
 * day per key and the real app uses the same key, so the demo gets a part of it.
 */
const DAILY_LIMITS = { search: 40, scrape: 100 };

/**
 * Takes one request from today's limit. Returns false when nothing is left.
 *
 * It's a single query on purpose. "Read the count, then write count + 1" would
 * let two visitors at the same moment both take the last one.
 */
export const takeDemoRequest = async (
  kind: keyof typeof DAILY_LIMITS,
): Promise<boolean> => {
  const rows = await db
    .insert(demoUsage)
    .values({ day: sql`(now() at time zone 'utc')::date`, kind, count: 1 })
    .onConflictDoUpdate({
      target: [demoUsage.day, demoUsage.kind],
      set: { count: sql`${demoUsage.count} + 1` },
      setWhere: lt(demoUsage.count, DAILY_LIMITS[kind]),
    })
    .returning({ count: demoUsage.count });

  return rows.length > 0;
};
