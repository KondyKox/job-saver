export const STATUSES = [
  "saved",
  "applied",
  "interview",
  "rejected",
  "dismissed",
] as const;
export type Status = (typeof STATUSES)[number];
