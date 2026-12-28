"use server";

import { db } from "@/db";
import { offers, settings, statusEnum } from "@/db/schema";
import { generateCoverLetter } from "@/lib/cover-letter";
import { salaryToColumns } from "@/lib/salary";
import {
  FetchError,
  normalizeUrl,
  parseOfferFromUrl,
  UrlNotAllowedError,
} from "@/lib/scraper";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

type Status = (typeof statusEnum.enumValues)[number];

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
    console.warn("No extra details for offer:", url, err);
    return {};
  }
};

const isStatus = (v: string): v is Status =>
  (statusEnum.enumValues as readonly string[]).includes(v);

export const addOffer = async (_prev: unknown, formData: FormData) => {
  const title = formData.get("title")?.toString().trim() ?? "";
  const company = formData.get("company")?.toString().trim() ?? "";
  const description = formData.get("description")?.toString().trim() || null;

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
      .values({ ...details, title, company, description, url });
    revalidatePath("/");
  } catch (err) {
    console.error("Error adding an offer:", err);
    return { message: "Something went wrong" };
  }
};

// OFFERS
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

// SCRAPER & COVER LETTER
export const generateCoverLetterAction = async (
  _prev: unknown,
  formData: FormData,
) => {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return { message: "Invalid offer" };

  try {
    const [offer] = await db
      .select()
      .from(offers)
      .where(eq(offers.id, id))
      .limit(1);

    if (!offer) return { message: "Offer not found" };
    if (!offer.description?.trim())
      return { message: "Add a job description first" };

    const coverLetter = await generateCoverLetter(offer);
    await db.update(offers).set({ coverLetter }).where(eq(offers.id, id));
    revalidatePath(`/offers/${id}`);
    return { coverLetter };
  } catch (err) {
    console.error("Cover letter generation failed:", err);
    return { message: "AI is busy right now, try again in a moment." };
  }
};

export const saveCoverLetter = async (offerId: number, text: string) => {
  if (!Number.isInteger(offerId) || offerId <= 0) return { ok: false as const };
  if (text.length > 10_000) return { ok: false as const };

  try {
    await db
      .update(offers)
      .set({ coverLetter: text.trim() ? text : null })
      .where(eq(offers.id, offerId));
    revalidatePath(`/offers/${offerId}`);
    return { ok: true as const };
  } catch (err) {
    console.error("Error saving cover letter:", err);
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

    if (err instanceof UrlNotAllowedError) {
      return {
        ok: false as const,
        message: "This site isn't supported. Fill in the fields manually.",
      };
    }
    if (
      err instanceof FetchError &&
      (err.status === 403 || err.status === 429)
    ) {
      return {
        ok: false as const,
        message:
          "This site blocks automatic reading. Fill in the fields manually.",
      };
    }
    return {
      ok: false as const,
      message: "Couldn't read this offer. Fill in the fields manually.",
    };
  }
};

// SETTINGS
export const saveSettings = async (formData: FormData) => {
  const field = (name: string) => formData.get(name)?.toString().trim() ?? "";

  const data = {
    firstName: field("firstName"),
    lastName: field("lastName"),
    email: field("email"),
    phone: field("phone"),
    profile: field("profile"),
    aiRules: field("aiRules"),
  };

  try {
    await db
      .insert(settings)
      .values({ id: 1, ...data })
      .onConflictDoUpdate({ target: settings.id, set: data });
    revalidatePath("/", "layout");
  } catch (err) {
    console.error("Error saving settings:", err);
  }
};
