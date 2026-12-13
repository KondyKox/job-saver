import * as cheerio from "cheerio";

/** A JSON object whose values we don't trust yet (hence `unknown`). */
export type JsonObject = Record<string, unknown>;

/** Type guard: plain object (not null, not an array). After it, TypeScript lets you read keys. */
export const isObject = (v: unknown): v is JsonObject =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/**
 * "One thing or a list of things" becomes always a list. JSON-LD does both
 * (`jobLocation` is an object on one site, an array on another).
 * @example
 * toArray(undefined);     // []
 * toArray("a");           // ["a"]
 * toArray(["a", "b"]);    // ["a", "b"]
 */
export const toArray = (value: unknown): unknown[] =>
  value === undefined || value === null
    ? []
    : Array.isArray(value)
      ? value
      : [value];

/**
 * The trimmed string, or null if `v` is not a string or is blank.
 * @example
 * asString("  hi  ");  // "hi"
 * asString("   ");     // null
 * asString(5);         // null
 */
export const asString = (v: unknown): string | null =>
  typeof v === "string" && v.trim() !== "" ? v.trim() : null;

/**
 * The number, or null if `v` is not a finite number. Strict on purpose:
 * the string "17" is NOT converted. If a site sends numbers as text, you'll
 * notice the field is missing and can decide to relax this.
 */
export const asNumber = (v: unknown): number | null =>
  typeof v === "number" && Number.isFinite(v) ? v : null;

/**
 * Every non-blank string from a value or a list of values; everything else is dropped.
 * @example
 * strings(["A", 5, "", " B "]); // ["A", "B"]
 */
export const strings = (value: unknown): string[] =>
  toArray(value)
    .map(asString)
    .filter((s): s is string => s !== null);

/**
 * Converts the HTML description to readable plain text: closing block tags
 * become newlines, tags are removed, entities decoded. If the result still
 * contains tags (the HTML arrived escaped, "&lt;p&gt;"), it runs one more pass.
 *
 * Known quirk: `</p></li>` produces two newlines, so list items are
 * separated by a blank line.
 *
 * @param input HTML (or escaped HTML)
 * @param depth internal, counts the extra pass; don't pass it yourself
 * @example
 * htmlToText("<p>Hello</p><p>World</p>");  // "Hello\nWorld"
 * htmlToText("&lt;p&gt;Hello&lt;/p&gt;");  // "Hello"
 */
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
