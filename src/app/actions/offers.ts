"use server";

import { db } from "@/db";
import { offers } from "@/db/schema";
import { parseJoobleSalary, salaryToColumns } from "@/lib/salary";
import {
  normalizeUrl,
  parseOfferFromUrl,
  scrapeErrorMessage,
  UrlNotAllowedError,
} from "@/lib/scraper";
import { isStatus } from "@/lib/statuses";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

/** Extra posting fields for a new offer. Empty when the site can't be scraped, so manual adding still works. */
const scrapeDetails = async (url: string) => {
  try {
    const offer = await parseOfferFromUrl(url);
    return {
      postedAt: offer.postedAt,
      expiresAt: offer.expiresAt,
      remote: offer.remote,
      location: offer.location,
      employmentType: offer.employmentType,
      raw: offer.raw,
      ...salaryToColumns(offer.salary),
    };
  } catch (err) {
    if (err instanceof UrlNotAllowedError) return {};
    console.warn("No extra details for offer:", url, err);
    return {};
  }
};

export const addOffer = async (_prev: unknown, formData: FormData) => {
  const title = formData.get("title")?.toString().trim() ?? "";
  const company = formData.get("company")?.toString().trim() ?? "";
  const description = formData.get("description")?.toString().trim() || null;
  const location = formData.get("location")?.toString().trim() || null;
  const salaryText = formData.get("salary")?.toString().trim() || null;
  const salary = salaryText ? parseJoobleSalary(salaryText) : null;

  if (!title || !company) return { message: "Missing title or company." };

  try {
    const url = normalizeUrl(String(formData.get("url")));
    if (!url) return { message: "Invalid URL." };

    const existing = await db
      .select()
      .from(offers)
      .where(eq(offers.url, url))
      .limit(1);

    if (existing.length > 0) return { message: "Already saved" };

    const details = await scrapeDetails(url);
    await db
      .insert(offers)
      .values({
        location,
        ...salaryToColumns(salary),
        ...details,
        title,
        company,
        description,
        url,
      });
    revalidatePath("/");
  } catch (err) {
    console.error("Error adding an offer:", err);
    return { message: "Something went wrong" };
  }
};

export const updateStatus = async (formData: FormData) => {
  const id = Number(formData.get("id"));
  const status = String(formData.get("status"));

  // reject anything that isn't a real id / a real status
  if (!Number.isInteger(id) || !isStatus(status)) return;

  try {
    await db.update(offers).set({ status }).where(eq(offers.id, id));
    revalidatePath("/");
  } catch (err) {
    console.error("Error updating offer's status:", err);
  }
};

export const deleteOffer = async (formData: FormData) => {
  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) return;

  try {
    await db.delete(offers).where(eq(offers.id, id));
  } catch (err) {
    console.error("Error deleting an offer:", err);
    return;
  }
  revalidatePath("/");
  redirect("/");
};

export const saveDescription = async (offerId: number, text: string) => {
  if (!Number.isInteger(offerId) || offerId <= 0) return { ok: false as const };
  if (text.length > 20_000) return { ok: false as const };

  try {
    await db
      .update(offers)
      .set({ description: text.trim() || null })
      .where(eq(offers.id, offerId));
    revalidatePath(`/offers/${offerId}`);
    return { ok: true as const };
  } catch (err) {
    console.error("Error saving description:", err);
    return { ok: false as const };
  }
};

export const scrapeOffer = async (rawUrl: string) => {
  try {
    const url = normalizeUrl(rawUrl);
    if (!url)
      return { ok: false as const, message: "Paste a valid URL first." };

    const [existing] = await db
      .select({ id: offers.id })
      .from(offers)
      .where(eq(offers.url, url))
      .limit(1);

    if (existing) {
      return {
        ok: false as const,
        message: "Already saved.",
        existingId: existing.id,
      };
    }

    const offer = await parseOfferFromUrl(url);
    return {
      ok: true as const,
      data: offer,
    };
  } catch (err) {
    console.error("Error scraping an offer:", err);
    return { ok: false as const, message: scrapeErrorMessage(err) };
  }
};

/**
 * Fills an offer from its original page, e.g. a Jooble offer from JustJoin.
 * The offer keeps its own url: the daily fetch uses it to find duplicates.
 */
export const importDescription = async (offerId: number, rawUrl: string) => {
  if (!Number.isInteger(offerId) || offerId <= 0)
    return { ok: false as const, message: "Invalid offer." };

  const url = normalizeUrl(rawUrl);
  if (!url) return { ok: false as const, message: "Invalid URL." };

  try {
    const offer = await parseOfferFromUrl(url);
    if (!offer.description) {
      return { ok: false as const, message: "No description on that page." };
    }

    await db
      .update(offers)
      .set({
        description: offer.description,
        postedAt: offer.postedAt,
        expiresAt: offer.expiresAt,
        remote: offer.remote,
        employmentType: offer.employmentType,
        raw: offer.raw,
        // Jooble may know these even when the original page doesn't, so don't erase them
        ...(offer.location ? { location: offer.location } : {}),
        ...(offer.salary ? salaryToColumns(offer.salary) : {}),
      })
      .where(eq(offers.id, offerId));
    revalidatePath("/");
    revalidatePath(`/offers/${offerId}`);

    return {
      ok: true as const,
      description: offer.description,
      from: `${offer.title}, ${offer.company}`,
    };
  } catch (err) {
    console.error("Error importing a description:", err);
    return {
      ok: false as const,
      message: "Couldn't read that page. Paste the description itself.",
    };
  }
};
