import * as cheerio from "cheerio";
import { isObject, type JsonObject } from "./utils";

/** Every <script type="application/ld+json"> parsed to JSON; broken blocks are skipped. */
const extractJsonLd = ($: cheerio.CheerioAPI): unknown[] => {
  const blocks: unknown[] = [];

  $('script[type="application/ld+json"]').each((_, el) => {
    try {
      blocks.push(JSON.parse($(el).text()));
    } catch {
      // ignore broken JSON-LD blocks
    }
  });

  return blocks;
};

/** Flattens an object, an array, or an object with "@graph" into one list of objects. */
const flatten = (data: unknown): JsonObject[] => {
  if (Array.isArray(data)) return data.flatMap(flatten);
  if (!isObject(data)) return [];
  const graph = data["@graph"];
  return [data, ...(graph ? flatten(graph) : [])];
};

/** `@type` is "JobPosting" or a list containing it. */
const isJobPosting = (obj: JsonObject): boolean => {
  const type = obj["@type"];
  return (
    type === "JobPosting" ||
    (Array.isArray(type) && type.includes("JobPosting"))
  );
};

/**
 * Finds the schema.org JobPosting that job boards embed in their pages
 * (for Google for Jobs). Reading it is far more stable than scraping the
 * visible HTML, which changes with every redesign.
 *
 * @param html the full page
 * @returns the posting object (values still untrusted), or undefined if the page has none
 */
export const findJobPosting = (html: string): JsonObject | undefined => {
  const $ = cheerio.load(html);
  return extractJsonLd($).flatMap(flatten).find(isJobPosting);
};
