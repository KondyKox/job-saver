import { db } from "@/db";
import { cv } from "@/db/schema";
import { eq } from "drizzle-orm";

/** Name, size and date, without the file itself. */
export const getCvInfo = async () => {
  const [row] = await db
    .select({ fileName: cv.fileName, size: cv.size, updatedAt: cv.updatedAt })
    .from(cv)
    .where(eq(cv.id, 1));
  return row ?? null;
};

export const getCvFile = async () => {
  const [row] = await db
    .select({ fileName: cv.fileName, data: cv.data })
    .from(cv)
    .where(eq(cv.id, 1));
  return row ?? null;
};
