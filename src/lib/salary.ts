import type { Salary } from "@/lib/scraper";

/** The four salary columns of an `offers` row. */
type SalaryColumns = {
  salaryMin: number | null;
  salaryMax: number | null;
  salaryCurrency: string | null;
  salaryUnit: string | null;
};

/**
 * Rebuilds a `Salary` from the flat DB columns.
 * Returns null when there is no amount or no currency: a number without a currency says nothing, and we don't guess one.
 */
export function rowToSalary(row: SalaryColumns): Salary | null {
  if (row.salaryMin == null && row.salaryMax == null) return null;
  if (!row.salaryCurrency) return null;

  return {
    min: row.salaryMin,
    max: row.salaryMax,
    currency: row.salaryCurrency,
    unit: row.salaryUnit,
  };
}

/** The reverse: flattens a `Salary` into the DB columns. Null clears all four. */
export function salaryToColumns(salary: Salary | null): SalaryColumns {
  return {
    salaryMin: salary?.min ?? null,
    salaryMax: salary?.max ?? null,
    salaryCurrency: salary?.currency ?? null,
    salaryUnit: salary?.unit ?? null,
  };
}

const UNIT_LABELS: Record<string, string> = {
  HOUR: "hour",
  DAY: "day",
  WEEK: "week",
  MONTH: "month",
  YEAR: "year",
};

/** "17–35 USD / hour", "10 000+ PLN / month", "up to 8 000 PLN". */
export function formatSalary(salary: Salary): string {
  const { min, max, currency, unit } = salary;
  const fmt = (n: number) => n.toLocaleString("pl-PL");

  let amount: string;
  if (min != null && max != null) {
    amount = min === max ? fmt(min) : `${fmt(min)}–${fmt(max)}`;
  } else if (min != null) {
    amount = `${fmt(min)}+`;
  } else {
    amount = `up to ${fmt(max as number)}`;
  }

  const per = unit ? ` / ${UNIT_LABELS[unit] ?? unit.toLowerCase()}` : "";
  return `${amount} ${currency}${per}`;
}

const JOOBLE_UNITS: Record<string, string> = { "stawka godzinowa": "HOUR" };
const JOOBLE_SALARY = /^(\d+)(?:\s*-\s*(\d+))?\s*zł(?:\s*\/\s*(.+))?$/;

/** "110 - 120 zł / stawka godzinowa" -> Salary, or null for a format we don't know. */
export const parseJoobleSalary = (text: string): Salary | null => {
  const match = text.trim().match(JOOBLE_SALARY);
  if (!match) return null;

  const [, min, max, unitText] = match;
  const unit = unitText ? (JOOBLE_UNITS[unitText] ?? null) : null;
  if (unitText && !unit) return null;

  return {
    min: Number(min),
    max: max ? Number(max) : Number(min),
    currency: "PLN",
    unit,
  };
};
