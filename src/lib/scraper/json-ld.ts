import * as cheerio from "cheerio";
import { isObject, type JsonObject } from "./utils";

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

export const findJobPosting = (html: string): JsonObject | undefined => {
  const $ = cheerio.load(html);
  return extractJsonLd($).flatMap(flatten).find(isJobPosting);
};
