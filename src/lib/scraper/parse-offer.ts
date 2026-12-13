import { fetchHtml } from "./http";
import {
  parseCompany,
  parseDate,
  parseEmploymentType,
  parseLocation,
  parseRemote,
  parseSalary,
} from "./job-posting";
import { findJobPosting } from "./json-ld";
import type { ScrapedOffer } from "./types";
import { asString, htmlToText, type JsonObject } from "./utils";

/**
 * Downloads an offer page and turns it into a clean `ScrapedOffer`.
 * Only title and company are mandatory; every other field falls back to null.
 *
 * `raw` is the posting without its description (that has its own column),
 * kept so new columns can be backfilled later without re-fetching, since
 * offers disappear.
 *
 * @param url offer URL (pass it through `normalizeUrl` first)
 * @throws UrlNotAllowedError host not allowed
 * @throws FetchError the site refused (403 on Pracuj) or errored
 * @throws Error "No JobPosting data found" when the page has no JobPosting JSON-LD
 * @throws Error "Missing title or company" when the posting lacks them
 * @example
 * const offer = await parseOfferFromUrl("https://justjoin.it/job-offer/...");
 * // { title: "Front End Developer", company: "Coalition Technologies", remote: true,
 * //   location: "Los Angeles, US", salary: { min: 17, max: 35, currency: "USD", unit: "HOUR" }, ... }
 */
export const parseOfferFromUrl = async (url: string): Promise<ScrapedOffer> => {
  const html = await fetchHtml(url);

  const posting = findJobPosting(html);
  if (!posting) throw new Error(`No JobPosting data found at ${url}`);

  const title = asString(posting.title);
  const company = parseCompany(posting);
  if (!title || !company) throw new Error(`Missing title or company at ${url}`);

  const rawDescription = asString(posting.description);
  const description = rawDescription
    ? htmlToText(rawDescription) || null
    : null;

  // keep the rest of the posting, minus the big description (it has its own column)
  const raw: JsonObject = { ...posting };
  delete raw.description;

  return {
    title,
    company,
    description,
    url,
    postedAt: parseDate(posting.datePosted),
    expiresAt: parseDate(posting.validThrough),
    remote: parseRemote(posting),
    location: parseLocation(posting),
    employmentType: parseEmploymentType(posting),
    salary: parseSalary(posting),
    raw,
  };
};
