import { searchJooble } from "@/lib/jooble";
import JoobleCard from "./JoobleCard";
import { cacheLife } from "next/cache";
import { db } from "@/db";
import { offers } from "@/db/schema";
import { inArray } from "drizzle-orm";
import { connection } from "next/server";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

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

  const cachedSearch = async (
    keywords: string,
    location: string,
    page: number,
  ) => {
    "use cache";
    cacheLife("hours");
    return searchJooble(keywords, location, page);
  };

  const pageHref = (p: number) =>
    `/search?${new URLSearchParams({ keywords, location, page: String(p) })}`;

  let result;
  try {
    result = await cachedSearch(keywords, location, pageNumber);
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

  return (
    <section>
      <p className="text-center font-bold mb-2">
        <span className="text-green-400">{result.total}</span> offers found.
      </p>
      <ul className="grid md:grid-cols-2 gap-4 bg-neutral-800 p-4 rounded-2xl">
        {visible.map((j) => (
          <JoobleCard key={j.url} job={j} savedId={savedByUrl.get(j.url)?.id} />
        ))}
      </ul>
      <nav className="flex justify-between items-center mt-4">
        {pageNumber > 1 ? (
          <Link
            href={pageHref(pageNumber - 1)}
            prefetch={false}
            className="btn group"
            aria-label="Previous page"
          >
            <ArrowLeft
              size={18}
              className="group-hover:scale-125 transition-transform duration-200"
            />
          </Link>
        ) : (
          <span />
        )}
        <span>Page {pageNumber}</span>
        {result.jobs.length > 0 ? (
          <Link
            href={pageHref(pageNumber + 1)}
            prefetch={false}
            className="btn group"
            aria-label="Next page"
          >
            <ArrowRight
              size={18}
              className="group-hover:scale-125 transition-transform duration-200"
            />
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </section>
  );
};

export default JoobleResults;
