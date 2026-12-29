import { ALLOWED_HOSTS, REQUEST_TIMEOUT_MS, USER_AGENT } from "./config";

const MAX_REDIRECTS = 3;

/**
 * The server answered, but with an error status (403, 404, 429...).
 * Check `status` instead of parsing the message.
 * @example
 * if (err instanceof FetchError && err.status === 403) { ... }
 */
export class FetchError extends Error {
  constructor(
    public status: number,
    url: string,
  ) {
    super(`Fetch failed: ${status} ${url}`);
    this.name = "FetchError";
  }
}

/** The URL is not https, or its host is not in ALLOWED_HOSTS. */
export class UrlNotAllowedError extends Error {
  constructor(raw: string) {
    super(`URL not allowed: ${raw}`);
    this.name = "UrlNotAllowedError";
  }
}

/**
 * Safety gate in front of every request. Needed because the server fetches
 * whatever URL a user types, which could be an internal address (SSRF).
 *
 * @param raw URL as typed by the user
 * @returns the parsed URL
 * @throws UrlNotAllowedError for http, other hosts, localhost...
 * @throws TypeError if `raw` is not a URL at all (thrown by `new URL`)
 * @example
 * assertAllowedUrl("https://justjoin.it/job-offer/x"); // ok
 * assertAllowedUrl("https://localhost:5433");          // throws UrlNotAllowedError
 */
export function assertAllowedUrl(raw: string): URL {
  const url = new URL(raw);
  if (url.protocol !== "https:" || !ALLOWED_HOSTS.includes(url.hostname)) {
    throw new UrlNotAllowedError(raw);
  }
  return url;
}

/**
 * Downloads a page as HTML text, politely: allowlist check, honest
 * User-Agent and a timeout. Redirects are followed by hand, so every hop
 * goes through the allowlist and not just the first URL.
 *
 * @param raw URL of the page
 * @throws UrlNotAllowedError see `assertAllowedUrl`
 * @throws FetchError on a non-2xx status (e.g. Pracuj answers 403 to bots)
 * @throws TimeoutError (from fetch) when the server is too slow
 */
export async function fetchHtml(raw: string): Promise<string> {
  const signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  let url = assertAllowedUrl(raw);

  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT, Accept: "text/html" },
      redirect: "manual",
      signal,
    });

    const location = res.headers.get("location");
    if (res.status >= 300 && res.status < 400 && location) {
      url = assertAllowedUrl(new URL(location, url).toString());
      continue;
    }

    if (!res.ok) throw new FetchError(res.status, raw);
    return res.text();
  }

  throw new Error(`Too many redirects: ${raw}`);
}

/** Resolves after `ms` milliseconds. Use it between requests when crawling. */
export const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));
