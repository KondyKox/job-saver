/** What the scraper returns. Separate from the DB row type on purpose: this module doesn't know about the database. */
export type ScrapedOffer = {
  title: string;
  company: string;
  /** Plain text, already cleaned from HTML. */
  description: string | null;
  /** The URL that was scraped, after normalization. */
  url: string;
  postedAt: Date | null;
  /** From `validThrough`. Null when the offer has no deadline. */
  expiresAt: Date | null;
  remote: boolean;
  /** "City, Country" */
  location: string | null;
  employmentType: string | null;
  salary: Salary | null;
  /** The JobPosting minus `description`, kept for later backfills. */
  raw: Record<string, unknown> | null;
};

/** Stored as the source states it. `unit` is "HOUR" | "MONTH" | "YEAR" when given. */
export type Salary = {
  /** Either side can be missing ("from 10k"). */
  min: number | null;
  max: number | null;
  currency: string;
  unit: string | null;
};
