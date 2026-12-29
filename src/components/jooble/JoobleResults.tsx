import { addOffer } from "@/app/actions/offers";
import { cachedJoobleSearch } from "@/lib/jooble-cache";
import JoobleResultsView from "./JoobleResultsView";
import { db } from "@/db";
import { offers } from "@/db/schema";
import { inArray } from "drizzle-orm";
import { connection } from "next/server";

export type SearchParams = Promise<{
  keywords?: string;
  location?: string;
  page?: string;
}>;

const JoobleResults = async ({
  searchParams,
}: {
  searchParams: SearchParams;
}) => {
  const { keywords, location, page } = await searchParams;
  if (!keywords || !location)
    return <p className="text-center">Type something</p>;

  const pageNumber = Math.max(1, Math.floor(Number(page)) || 1);

  const pageHref = (p: number) =>
    `/search?${new URLSearchParams({ keywords, location, page: String(p) })}`;

  let result;
  try {
    result = await cachedJoobleSearch(keywords, location, pageNumber);
  } catch (err) {
    console.error("Jooble search failed:", err);
    return <p className="text-red-400">Search failed. Try again later.</p>;
  }

  await connection();
  const urls = result.jobs.map((j) => j.url);
  const saved = await db
    .select({ id: offers.id, url: offers.url, status: offers.status })
    .from(offers)
    .where(inArray(offers.url, urls));

  const savedByUrl = new Map(saved.map((o) => [o.url, o]));
  const visible = result.jobs.filter(
    (j) => savedByUrl.get(j.url)?.status !== "dismissed",
  );

  const savedHref = (url: string) => {
    const offer = savedByUrl.get(url);
    return offer && `/offers/${offer.id}`;
  };

  return (
    <JoobleResultsView
      total={result.total}
      jobs={visible}
      page={pageNumber}
      hasNext={result.jobs.length > 0}
      pageHref={pageHref}
      savedHref={savedHref}
      addOffer={addOffer}
    />
  );
};

export default JoobleResults;
