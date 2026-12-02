export type ScrapedOffer = {
  title: string;
  company: string;
  description: string | null;
  url: string;
};

export class FetchError extends Error {
  constructor(
    public status: number,
    url: string,
  ) {
    super(`Fetch failed: ${status} ${url}`);
  }
}
