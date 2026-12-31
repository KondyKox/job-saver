import { db } from "@/db";
import { settings } from "@/db/schema";
import { eq } from "drizzle-orm";

type Settings = Omit<typeof settings.$inferSelect, "id">;

export const getSettings = async (): Promise<Settings> => {
  const [row] = await db.select().from(settings).where(eq(settings.id, 1));
  return (
    row ?? {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      profile: "",
      aiRules: "",
      searchKeywords: "",
      searchLocation: "",
    }
  );
};

/** "react, , junior frontend," -> ["react", "junior frontend"] */
export const splitList = (value: string): string[] =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
