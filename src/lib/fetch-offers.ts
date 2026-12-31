import { db } from "@/db";
import { type JoobleJob, searchJooble } from "./jooble";
import { isRelevant, isTooSenior } from "./offer";
import { getSettings } from "./settings";
import { offers } from "@/db/schema";
import { parseJoobleSalary, salaryToColumns } from "./salary";

/** The same job can have several Jooble links, so the url alone isn't enough. */
const jobKey = (o: { title: string; company: string }) =>
  `${o.title}|${o.company}`.toLowerCase();

export const fetchNewOffers = async () => {
  const { searchKeywords, searchLocation } = await getSettings();
  if (!searchKeywords || !searchLocation) return { found: 0, added: 0 };

  const phrases = searchKeywords
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean); // drops empty ones, e.g. after a trailing comma

  const jobs: JoobleJob[] = [];
  for (const phrase of phrases) {
    const result = await searchJooble(phrase, searchLocation);
    jobs.push(...result.jobs);
  }

  const existing = await db
    .select({ title: offers.title, company: offers.company })
    .from(offers);
  const seen = new Set(existing.map(jobKey));

  const skipped = new Set<string>();
  const fresh = jobs.filter((j) => {
    if (!isRelevant(j.title) || isTooSenior(j.title)) {
      skipped.add(j.title);
      return false;
    }

    const key = jobKey(j);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  // visible in the Vercel logs, to check that the filters don't drop good offers
  if (skipped.size > 0) console.log("Skipped by title:", [...skipped]);

  if (fresh.length === 0) return { found: jobs.length, added: 0 };

  const inserted = await db
    .insert(offers)
    .values(
      fresh.map((job) => ({
        title: job.title,
        company: job.company,
        url: job.url,
        description: job.description,
        location: job.location,
        status: "new" as const,
        ...salaryToColumns(job.salary ? parseJoobleSalary(job.salary) : null),
      })),
    )
    .onConflictDoNothing()
    .returning({ id: offers.id });

  return { found: jobs.length, added: inserted.length };
};
