import { searchJooble } from "@/lib/jooble";
import JoobleCard from "./JoobleCard";
import { cacheLife } from "next/cache";

export type SearchParams = Promise<{ keywords?: string; location?: string }>;

const JoobleResults = async ({
  searchParams,
}: {
  searchParams: SearchParams;
}) => {
  const { keywords, location } = await searchParams;
  if (!keywords || !location)
    return <p className="text-center">Type something</p>;

  const cachedSearch = async (keywords: string, location: string) => {
    "use cache";
    cacheLife("hours");
    return searchJooble(keywords, location);
  };

  let result;
  try {
    result = await cachedSearch(keywords, location);
  } catch (err) {
    console.error("Jooble search failed:", err);
    return <p className="text-red-400">Search failed. Try again later.</p>;
  }

  return (
    <section>
      <p className="text-center font-bold mb-2">
        <span className="text-green-400">{result.total}</span> offers found.
      </p>
      <ul className="grid md:grid-cols-2 gap-4 bg-neutral-800 p-4 rounded-2xl">
        {result.jobs.map((j) => (
          <JoobleCard key={j.url} job={j} />
        ))}
      </ul>
    </section>
  );
};

export default JoobleResults;
