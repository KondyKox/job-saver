import * as cheerio from "cheerio";

export type JsonObject = Record<string, unknown>;

export const isObject = (v: unknown): v is JsonObject =>
  typeof v === "object" && v !== null && !Array.isArray(v);

// "one thing or a list of things" -> always a list
export const toArray = (value: unknown): unknown[] =>
  value === undefined || value === null
    ? []
    : Array.isArray(value)
      ? value
      : [value];

export const asString = (v: unknown): string | null =>
  typeof v === "string" && v.trim() !== "" ? v.trim() : null;

export const asNumber = (v: unknown): number | null =>
  typeof v === "number" && Number.isFinite(v) ? v : null;

// every non-empty string from a value or a list of values
export const strings = (value: unknown): string[] =>
  toArray(value)
    .map(asString)
    .filter((s): s is string => s !== null);

export const htmlToText = (input: string, depth = 0): string => {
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
