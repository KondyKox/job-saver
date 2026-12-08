import * as cheerio from "cheerio";
import { fetchHtml } from "./http";
import type { ScrapedOffer } from "./types";

type JsonObject = Record<string, unknown>;

const isObject = (v: unknown): v is JsonObject =>
  typeof v === "object" && v !== null && !Array.isArray(v);

const extractJsonLd = ($: cheerio.CheerioAPI): unknown[] => {
  const blocks: unknown[] = [];

  $('script[type="application/ld+json"]').each((_, el) => {
    try {
      blocks.push(JSON.parse($(el).text()));
    } catch {}
  });

  return blocks;
};

const flatten = (data: unknown): JsonObject[] => {
  if (Array.isArray(data)) return data.flatMap(flatten);
  if (!isObject(data)) return [];
  const graph = data["@graph"];
  return [data, ...(graph ? flatten(graph) : [])];
};

const isJobPosting = (obj: JsonObject): boolean => {
  const type = obj["@type"];
  return (
    type === "JobPosting" ||
    (Array.isArray(type) && type.includes("JobPosting"))
  );
};

const htmlToText = (input: string, depth = 0): string => {
  const withBreaks = input.replace(
    /<\/(p|li|div|ul|h[1-6])>|<br\s*\/?>/gi,
    "\n",
  );
  const text = cheerio.load(withBreaks).text();

  // Escaped HTML ("&lt;p&gt;...") decodes into tags on the first pass. Go once more.
  if (depth < 1 && /<[a-z][^>]*>/i.test(text)) {
    return htmlToText(text, depth + 1);
  }

  return text.replace(/\n{3,}/g, "\n\n").trim();
};

const getCompany = (posting: JsonObject): string | undefined => {
  const org = posting.hiringOrganization;
  if (typeof org === "string") return org;
  if (isObject(org) && typeof org.name === "string") return org.name;
  return undefined;
};

export const parseOfferFromUrl = async (url: string): Promise<ScrapedOffer> => {
  const html = await fetchHtml(url);
  const $ = cheerio.load(html);

  const posting = extractJsonLd($).flatMap(flatten).find(isJobPosting);
  if (!posting) throw new Error(`No JobPosting data found at ${url}`);

  const title =
    typeof posting.title === "string" ? posting.title.trim() : undefined;
  const company = getCompany(posting)?.trim();
  if (!title || !company) throw new Error(`Missing title or company at ${url}`);

  const description =
    typeof posting.description === "string"
      ? htmlToText(posting.description) || null
      : null;

  return { title, company, description, url };
};
