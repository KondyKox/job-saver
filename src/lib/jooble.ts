import { FetchError, normalizeUrl } from "./scraper";
import { REQUEST_TIMEOUT_MS } from "./scraper/config";
import {
  asNumber,
  asString,
  htmlToText,
  isObject,
  toArray,
} from "./scraper/utils";

const HOST = "https://pl.jooble.org";

export type JoobleJob = {
  title: string;
  company: string;
  url: string;
  location: string | null;
  description: string | null;
  salary: string | null;
  source: string | null;
  type: string | null;
};

export const toJob = (raw: unknown): JoobleJob | null => {
  if (!isObject(raw)) return null;

  const title = asString(raw.title);
  const company = asString(raw.company);

  const link = asString(raw.link);
  const url = link ? normalizeUrl(link) : null;

  if (!title || !company || !url) return null;

  const snippet = asString(raw.snippet);

  return {
    title,
    company,
    url,
    location: asString(raw.location),
    description: snippet ? htmlToText(snippet) : null,
    salary: asString(raw.salary),
    source: asString(raw.source),
    type: asString(raw.type),
  };
};

export const searchJooble = async (
  keywords: string,
  location: string,
  page = 1,
) => {
  const key = process.env.JOOBLE_API_KEY;
  if (!key) {
    throw new Error("No JOOBLE API KEY in .env!");
  }

  const res = await fetch(`${HOST}/api/${key}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ keywords, location, page }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!res.ok) {
    throw new FetchError(res.status, HOST);
  }

  const data: unknown = await res.json();
  if (!isObject(data)) throw new Error("Unexpected Jooble response.");

  const jobs = toArray(data.jobs)
    .map((j) => toJob(j))
    .filter((j): j is JoobleJob => j !== null);

  return { total: asNumber(data.totalCount) ?? 0, jobs };
};
