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
