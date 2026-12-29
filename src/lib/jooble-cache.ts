import { cacheLife } from "next/cache";
import { searchJooble } from "./jooble";

/** The free Jooble plan allows 100 requests a day, so the same search is reused for hours. */
export const cachedJoobleSearch = async (
  keywords: string,
  location: string,
  page: number,
) => {
  "use cache";
  cacheLife("hours");
  return searchJooble(keywords, location, page);
};
