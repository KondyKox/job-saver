export const STATUSES = [
  "saved",
  "applied",
  "interview",
  "rejected",
  "dismissed",
  "new",
] as const;
export type Status = (typeof STATUSES)[number];

export const isStatus = (v: unknown): v is Status =>
  (STATUSES as readonly unknown[]).includes(v);
