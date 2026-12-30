"use server";

import { db } from "@/db";
import { cv } from "@/db/schema";
import { MAX_CV_SIZE } from "@/lib/cv-limits";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export const uploadCv = async (_prev: unknown, formData: FormData) => {
  const file = formData.get("cv");
  if (!(file instanceof File) || file.size === 0) {
    return { message: "Choose a file first." };
  }
  if (file.size > MAX_CV_SIZE) {
    return { message: "The file is too big. The limit is 2 MB." };
  }

  const data = Buffer.from(await file.arrayBuffer());
  // the name and type come from the browser and can lie, the first bytes of a PDF don't
  if (data.subarray(0, 5).toString("latin1") !== "%PDF-") {
    return { message: "This isn't a PDF." };
  }

  const row = {
    fileName: file.name,
    size: file.size,
    data,
    updatedAt: new Date(),
  };

  try {
    await db
      .insert(cv)
      .values({ id: 1, ...row })
      .onConflictDoUpdate({ target: cv.id, set: row });
  } catch (err) {
    // only the cause: the full Drizzle error contains the query with the file in it
    console.error("Error saving CV:", err instanceof Error && err.cause);
    return { message: "Couldn't save the file. Try again." };
  }

  revalidatePath("/", "layout");
};

export const deleteCv = async () => {
  await db.delete(cv).where(eq(cv.id, 1));
  revalidatePath("/", "layout");
};
