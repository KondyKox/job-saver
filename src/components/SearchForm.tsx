import { getSettings, splitList } from "@/lib/settings";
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
        // one search at a time here, so only the first ones from Settings
        keywords={keywords ?? splitList(s.searchKeywords)[0] ?? ""}
        location={location ?? splitList(s.searchLocation)[0] ?? ""}
      />
    </form>
  );
};

export default SearchForm;
