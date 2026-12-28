import { getSettings } from "@/lib/settings";
import { SearchParams } from "./jooble/JoobleResults";
import { connection } from "next/server";

const SearchForm = async ({ searchParams }: { searchParams: SearchParams }) => {
  const { keywords, location } = await searchParams;
  await connection();
  const s = await getSettings();

  return (
    <form action="/search" className="form">
      <div className="field">
        <input
          type="text"
          id="keywords"
          name="keywords"
          placeholder=" "
          required
          defaultValue={keywords ?? s.searchKeywords}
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
          defaultValue={location ?? s.searchLocation}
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
  );
};

export default SearchForm;
