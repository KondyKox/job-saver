"use client";

import { addOffer, searchJobs } from "@/lib/demo/actions";
import { useDemoState } from "@/lib/demo/store";
import type { DemoSearchResponse } from "@/lib/demo/types";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import JoobleResultsView from "../jooble/JoobleResultsView";
import SearchFields from "../SearchFields";

const toQuery = (keywords: string, location: string, page: number) =>
  new URLSearchParams({ keywords, location, page: String(page) }).toString();

const DemoSearch = () => {
  const router = useRouter();
  const params = useSearchParams();
  const state = useDemoState();
  if (!state) return <p>Loading...</p>;

  // like in the real app, the search lives in the URL
  const keywords = params.get("keywords")?.trim() ?? "";
  const location = params.get("location")?.trim() ?? "";
  const page = Math.max(1, Math.floor(Number(params.get("page"))) || 1);

  const defaults = {
    keywords: keywords || state.settings.searchKeywords,
    location: location || state.settings.searchLocation,
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const query = toQuery(
      String(data.get("keywords")).trim(),
      String(data.get("location")).trim(),
      1,
    );
    router.push(`/demo/search?${query}`);
  };

  return (
    <>
      <form
        key={JSON.stringify(defaults)}
        onSubmit={handleSubmit}
        className="form"
      >
        <SearchFields {...defaults} />
      </form>

      {keywords && location ? (
        <Results
          key={toQuery(keywords, location, page)}
          keywords={keywords}
          location={location}
          page={page}
        />
      ) : (
        <p className="text-center">Type something</p>
      )}
    </>
  );
};

const Results = ({
  keywords,
  location,
  page,
}: {
  keywords: string;
  location: string;
  page: number;
}) => {
  const state = useDemoState();
  const [result, setResult] = useState<DemoSearchResponse | null>(null);

  useEffect(() => {
    let ignore = false;
    searchJobs(toQuery(keywords, location, page)).then((r) => {
      if (!ignore) setResult(r);
    });
    return () => {
      ignore = true;
    };
  }, [keywords, location, page]);

  if (!result || !state) return <p>Loading...</p>;
  if (!result.ok)
    return <p className="text-center text-red-400">{result.message}</p>;

  const savedByUrl = new Map(state.offers.map((o) => [o.url, o]));

  return (
    <JoobleResultsView
      total={result.total}
      jobs={result.jobs.filter(
        (j) => savedByUrl.get(j.url)?.status !== "dismissed",
      )}
      page={page}
      hasNext={result.jobs.length > 0}
      pageHref={(p) => `/demo/search?${toQuery(keywords, location, p)}`}
      savedHref={(url) => {
        const offer = savedByUrl.get(url);
        return offer && `/demo/offers/${offer.id}`;
      }}
      addOffer={addOffer}
    />
  );
};

export default DemoSearch;
