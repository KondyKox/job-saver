import { parseJoobleSalary, salaryToColumns } from "@/lib/salary";
import { normalizeUrl } from "@/lib/scraper/normalize-url";
import { STATUSES, type Status } from "@/lib/statuses";
import { getDemoState, setDemoState } from "./store";
import type {
  DemoOffer,
  DemoScrapedOffer,
  DemoScrapeResponse,
  DemoSearchResponse,
  DemoSettings,
} from "./types";

/*
 * Browser versions of the server actions from `app/actions`. Same signatures,
 * so the same components work with both. Never import the real actions here.
 */

const text = (formData: FormData, name: string) =>
  formData.get(name)?.toString().trim() ?? "";

const isStatus = (v: string): v is Status =>
  (STATUSES as readonly string[]).includes(v);

const patchOffer = (id: number, patch: Partial<DemoOffer>): boolean =>
  setDemoState(({ offers }) => ({
    offers: offers.map((o) => (o.id === id ? { ...o, ...patch } : o)),
  }));

/** Offers fetched in this tab. The form only sends title, company and description, the rest comes from here. */
const scraped = new Map<string, DemoScrapedOffer>();

const scrapedDetails = (url: string): Partial<DemoOffer> => {
  const offer = scraped.get(url);
  if (!offer) return {};

  return {
    postedAt: offer.postedAt ? new Date(offer.postedAt) : null,
    expiresAt: offer.expiresAt ? new Date(offer.expiresAt) : null,
    remote: offer.remote,
    location: offer.location,
    employmentType: offer.employmentType,
    ...salaryToColumns(offer.salary),
  };
};

export const addOffer = async (_prev: unknown, formData: FormData) => {
  const title = text(formData, "title");
  const company = text(formData, "company");
  if (!title || !company) return { message: "Missing title or company." };

  const url = normalizeUrl(text(formData, "url"));
  if (!url) return { message: "Invalid URL." };
  if (getDemoState().offers.some((o) => o.url === url)) {
    return { message: "Already saved" };
  }

  const salary = text(formData, "salary");

  setDemoState(({ nextId, offers }) => ({
    nextId: nextId + 1,
    offers: [
      {
        id: nextId,
        status: "saved",
        postedAt: null,
        expiresAt: null,
        remote: false,
        location: text(formData, "location") || null,
        employmentType: null,
        ...salaryToColumns(salary ? parseJoobleSalary(salary) : null),
        coverLetter: null,
        createdAt: new Date(),
        ...scrapedDetails(url),
        title,
        company,
        description: text(formData, "description") || null,
        url,
      },
      ...offers,
    ],
  }));
};

export const updateStatus = async (formData: FormData) => {
  const status = text(formData, "status");
  if (isStatus(status)) patchOffer(Number(formData.get("id")), { status });
};

export const deleteOffer = async (formData: FormData) => {
  const id = Number(formData.get("id"));
  setDemoState(({ offers }) => ({ offers: offers.filter((o) => o.id !== id) }));
};

export const saveDescription = async (id: number, value: string) => ({
  ok:
    value.length <= 20_000 &&
    patchOffer(id, { description: value.trim() || null }),
});

export const saveCoverLetter = async (id: number, value: string) => ({
  ok:
    value.length <= 10_000 &&
    patchOffer(id, { coverLetter: value.trim() ? value : null }),
});

export const saveSettings = (settings: DemoSettings): boolean =>
  setDemoState(() => ({ settings }));

export const scrapeOffer = async (rawUrl: string) => {
  const url = normalizeUrl(rawUrl);
  if (!url) return { ok: false as const, message: "Paste a valid URL first." };

  const existing = getDemoState().offers.find((o) => o.url === url);
  if (existing) {
    return {
      ok: false as const,
      message: "Already saved.",
      existingId: existing.id,
    };
  }

  try {
    const res = await fetch(`/api/demo/scrape?${new URLSearchParams({ url })}`);
    const result: DemoScrapeResponse = await res.json();
    if (result.ok) scraped.set(result.data.url, result.data);
    return result;
  } catch (err) {
    console.error("Demo scrape failed:", err);
    return {
      ok: false as const,
      message: "Couldn't read this offer. Fill in the fields manually.",
    };
  }
};

const searches = new Map<string, Promise<DemoSearchResponse>>();

/** `query` is a URL query string. Successful searches are kept, so going back doesn't use the daily limit. */
export const searchJobs = (query: string): Promise<DemoSearchResponse> => {
  const known = searches.get(query);
  if (known) return known;

  const request = fetch(`/api/demo/search?${query}`)
    .then((res): Promise<DemoSearchResponse> => res.json())
    .catch((err): DemoSearchResponse => {
      console.error("Demo search failed:", err);
      return { ok: false, message: "Search failed. Try again later." };
    })
    .then((result) => {
      if (!result.ok) searches.delete(query);
      return result;
    });

  searches.set(query, request);
  return request;
};
