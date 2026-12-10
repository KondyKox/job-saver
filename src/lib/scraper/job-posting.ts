import type { Salary } from "./types";
import {
  asNumber,
  asString,
  isObject,
  strings,
  toArray,
  type JsonObject,
} from "./utils";

export const parseCompany = (posting: JsonObject): string | null => {
  const org = posting.hiringOrganization;
  return asString(org) ?? (isObject(org) ? asString(org.name) : null);
};

export const parseDate = (value: unknown): Date | null => {
  if (typeof value !== "string") return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

export const parseRemote = (posting: JsonObject): boolean =>
  posting.jobLocationType === "TELECOMMUTE";

export const parseEmploymentType = (posting: JsonObject): string | null => {
  const types = strings(posting.employmentType);
  return types.length > 0 ? types.join(", ") : null;
};

export const parseLocation = (posting: JsonObject): string | null => {
  const place = toArray(posting.jobLocation)[0];
  const address = isObject(place) ? place.address : undefined;
  if (!isObject(address)) return null;

  const parts = strings([address.addressLocality, address.addressCountry]);
  return parts.length > 0 ? parts.join(", ") : null;
};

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
