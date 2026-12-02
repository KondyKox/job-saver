import { ALLOWED_HOSTS, REQUEST_TIMEOUT_MS, USER_AGENT } from "./config";

export class FetchError extends Error {
  constructor(
    public status: number,
    url: string,
  ) {
    super(`Fetch failed: ${status} ${url}`);
    this.name = "FetchError";
  }
}

export class UrlNotAllowedError extends Error {
  constructor(raw: string) {
    super(`URL not allowed: ${raw}`);
    this.name = "UrlNotAllowedError";
  }
}

export function assertAllowedUrl(raw: string): URL {
  const url = new URL(raw);
  if (url.protocol !== "https:" || !ALLOWED_HOSTS.includes(url.hostname)) {
    throw new UrlNotAllowedError(raw);
  }
  return url;
}

export async function fetchHtml(raw: string): Promise<string> {
  const url = assertAllowedUrl(raw);
  const res = await fetch(url, {
    headers: { "User-Agent": USER_AGENT, Accept: "text/html" },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!res.ok) throw new FetchError(res.status, raw);
  return res.text();
}

export const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));
