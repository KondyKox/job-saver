import type { JoobleJob } from "@/lib/jooble";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import JoobleCard from "./JoobleCard";
import type { AddOffer } from "./SaveJobButton";

type Props = {
  total: number;
  /** Jobs to show, already without the dismissed ones. */
  jobs: JoobleJob[];
  page: number;
  hasNext: boolean;
  pageHref: (page: number) => string;
  /** Link to the saved offer, or undefined when the job isn't saved. */
  savedHref: (url: string) => string | undefined;
  addOffer: AddOffer;
};

/** Search results without any data fetching, shared by the app and the demo. */
const JoobleResultsView = ({
  total,
  jobs,
  page,
  hasNext,
  pageHref,
  savedHref,
  addOffer,
}: Props) => {
  return (
    <section>
      <p className="text-center font-bold mb-2">
        <span className="text-green-400">{total}</span> offers found.
      </p>
      <ul className="grid md:grid-cols-2 gap-4 bg-neutral-800 p-4 rounded-2xl">
        {jobs.map((j) => (
          <JoobleCard
            key={j.url}
            job={j}
            savedHref={savedHref(j.url)}
            addOffer={addOffer}
          />
        ))}
      </ul>
      <nav className="flex justify-between items-center mt-4">
        {page > 1 ? (
          <Link
            href={pageHref(page - 1)}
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
        <span>Page {page}</span>
        {hasNext ? (
          <Link
            href={pageHref(page + 1)}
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

export default JoobleResultsView;
