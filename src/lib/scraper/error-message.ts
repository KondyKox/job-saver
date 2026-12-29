import { FetchError, UrlNotAllowedError } from "./http";

/** What to tell the user when reading an offer page failed. */
export const scrapeErrorMessage = (err: unknown): string => {
  if (err instanceof UrlNotAllowedError) {
    return "This site isn't supported. Fill in the fields manually.";
  }
  if (err instanceof FetchError && (err.status === 403 || err.status === 429)) {
    return "This site blocks automatic reading. Fill in the fields manually.";
  }
  return "Couldn't read this offer. Fill in the fields manually.";
};
