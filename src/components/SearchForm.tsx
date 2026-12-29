import { getSettings } from "@/lib/settings";
import { SearchParams } from "./jooble/JoobleResults";
import { connection } from "next/server";
import SearchFields from "./SearchFields";

const SearchForm = async ({ searchParams }: { searchParams: SearchParams }) => {
  const { keywords, location } = await searchParams;
  await connection();
  const s = await getSettings();

  return (
    <form action="/search" className="form">
      <SearchFields
        keywords={keywords ?? s.searchKeywords}
        location={location ?? s.searchLocation}
      />
    </form>
  );
};

export default SearchForm;
