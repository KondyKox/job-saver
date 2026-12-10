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
