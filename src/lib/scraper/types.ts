export type ScrapedOffer = {
  title: string;
  company: string;
  description: string | null;
  url: string;
  postedAt: Date | null;
  expiresAt: Date | null;
  remote: boolean;
  location: string | null;
  employmentType: string | null;
  salary: Salary | null;
  raw: Record<string, unknown> | null;
};

export type Salary = {
  min: number | null;
  max: number | null;
  currency: string;
  unit: string | null;
};
