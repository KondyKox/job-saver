import type { offers, settings } from "@/db/schema";
import type { JoobleJob } from "@/lib/jooble";
import type { ScrapedOffer } from "@/lib/scraper";

/** Same shape as a DB row, so the demo can use the same components. */
export type DemoOffer = Omit<typeof offers.$inferSelect, "raw">;

/** No `profile` and `aiRules`: only the AI reads them, and it's off in the demo. */
export type DemoSettings = Omit<
  typeof settings.$inferSelect,
  "id" | "profile" | "aiRules"
>;

/** What `GET /api/demo/search` returns. */
export type DemoSearchResponse =
  | { ok: true; total: number; jobs: JoobleJob[] }
  | { ok: false; message: string };

/** Dates travel as ISO strings in JSON. */
export type DemoScrapedOffer = Omit<
  ScrapedOffer,
  "raw" | "postedAt" | "expiresAt"
> & { postedAt: string | null; expiresAt: string | null };

/** What `GET /api/demo/scrape` returns. */
export type DemoScrapeResponse =
  | { ok: true; data: DemoScrapedOffer }
  | { ok: false; message: string };
