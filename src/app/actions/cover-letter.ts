"use server";

import { db } from "@/db";
import { offers } from "@/db/schema";
import { generateCoverLetter } from "@/lib/cover-letter";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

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
