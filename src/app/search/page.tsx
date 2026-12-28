import GoBackButton from "@/components/GoBackButton";
import JoobleResults, {
  type SearchParams,
} from "@/components/jooble/JoobleResults";
import { Suspense } from "react";

export default function SearchPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <main>
      <GoBackButton />
      <form
        action="/search"
        className="flex flex-col gap-2 bg-neutral-800 rounded-2xl px-4 py-8"
      >
        <div className="field">
          <input
            type="text"
            id="keywords"
            name="keywords"
            placeholder=" "
            required
          />
          <label htmlFor="keywords">Keywords</label>
        </div>

        <div className="field">
          <input
            type="text"
            id="location"
            name="location"
            placeholder=" "
            required
          />
          <label htmlFor="location">Location</label>
        </div>

        <button
          type="submit"
          className="btn border-4 border-green-700 w-full bg-green-500 hover:bg-green-700 disabled:opacity-50"
        >
          Search
        </button>
      </form>

      <Suspense fallback={<p>Loading...</p>}>
        <JoobleResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
