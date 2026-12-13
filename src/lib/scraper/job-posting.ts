import type { Salary } from "./types";
import {
  asNumber,
  asString,
  isObject,
  strings,
  toArray,
  type JsonObject,
} from "./utils";

/**
 * Company name from `hiringOrganization`, which is either an object with
 * `name` or a plain string.
 * @example
 * parseCompany({ hiringOrganization: { name: "Coalition Technologies" } }); // "Coalition Technologies"
 * parseCompany({ hiringOrganization: "ACME" });                              // "ACME"
 * parseCompany({});                                                          // null
 */
export const parseCompany = (posting: JsonObject): string | null => {
  const org = posting.hiringOrganization;
  return asString(org) ?? (isObject(org) ? asString(org.name) : null);
};

/**
 * ISO date string to Date, or null when missing or invalid.
 * Microseconds ("...29.594559Z") are cut to milliseconds, which is fine.
 * @example
 * parseDate("2026-09-29T19:36:29.594559Z"); // Date
 * parseDate("not a date");                  // null
 */
export const parseDate = (value: unknown): Date | null => {
  if (typeof value !== "string") return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

/** True only when the posting says `jobLocationType: "TELECOMMUTE"`. Missing means false (unknown counts as not remote). */
export const parseRemote = (posting: JsonObject): boolean =>
  posting.jobLocationType === "TELECOMMUTE";

/**
 * `employmentType` is a string on some sites and a list on others.
 * Several values are joined with ", ".
 * @example
 * parseEmploymentType({ employmentType: ["FULL_TIME"] });              // "FULL_TIME"
 * parseEmploymentType({ employmentType: ["FULL_TIME", "PART_TIME"] }); // "FULL_TIME, PART_TIME"
 */
export const parseEmploymentType = (posting: JsonObject): string | null => {
  const types = strings(posting.employmentType);
  return types.length > 0 ? types.join(", ") : null;
};

/**
 * "City, Country" from `jobLocation`. When there are several locations,
 * only the FIRST is used.
 * @example
 * parseLocation(posting); // "Los Angeles, US"
 */
export const parseLocation = (posting: JsonObject): string | null => {
  const place = toArray(posting.jobLocation)[0];
  const address = isObject(place) ? place.address : undefined;
  if (!isObject(address)) return null;

  const parts = strings([address.addressLocality, address.addressCountry]);
  return parts.length > 0 ? parts.join(", ") : null;
};

/**
 * Salary exactly as the source states it, with no conversion between hourly,
 * monthly or currencies. Returns null unless there is a currency and at
 * least one of min/max. `value` may be a range ({ minValue, maxValue,
 * unitText }) or a plain number.
 * @example
 * // range with a unit
 * { min: 17, max: 35, currency: "USD", unit: "HOUR" }
 * // plain number
 * { min: 12000, max: 12000, currency: "PLN", unit: null }
 */
export const parseSalary = (posting: JsonObject): Salary | null => {
  const base = posting.baseSalary;
  if (!isObject(base)) return null;

  const currency = asString(base.currency);
  if (!currency) return null; // a salary without a currency is meaningless

  const range = isObject(base.value) ? base.value : null; // { minValue, maxValue, unitText }
  const single = asNumber(base.value); // or just a plain number

  const min = range ? asNumber(range.minValue) : single;
  const max = range ? asNumber(range.maxValue) : single;
  if (min === null && max === null) return null;

  return { min, max, currency, unit: asString(range?.unitText) };
};
