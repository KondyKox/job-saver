/**
 * Turns different links to the same offer into one string, so the unique
 * `url` column catches duplicates. Removes the query string (utm_*), the
 * #fragment and the trailing slash, and lowercases the host.
 *
 * Assumes the site doesn't need query params to show the offer (true for
 * the sites we use now).
 *
 * @returns the normalized URL, or null if `raw` is not a valid URL
 * @example
 * normalizeUrl("https://justjoin.it/job-offer/abc/?utm_source=x#top");
 * // "https://justjoin.it/job-offer/abc"
 * normalizeUrl("hello"); // null
 */
export const normalizeUrl = (raw: string): string | null => {
  try {
    const url = new URL(raw.trim());
    url.search = "";
    url.hash = "";
    if (url.pathname.length > 1) {
      url.pathname = url.pathname.replace(/\/+$/, "");
    }

    return url.toString();
  } catch {
    return null;
  }
};
