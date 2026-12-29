export const STATUSES = [
  "saved",
  "applied",
  "interview",
  "rejected",
  "dismissed",
  "new",
] as const;
export type Status = (typeof STATUSES)[number];
