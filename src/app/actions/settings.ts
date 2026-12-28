"use server";

import { db } from "@/db";
import { settings } from "@/db/schema";
import { revalidatePath } from "next/cache";

export const saveSettings = async (formData: FormData) => {
  const field = (name: string) => formData.get(name)?.toString().trim() ?? "";

  const data = {
    firstName: field("firstName"),
    lastName: field("lastName"),
    email: field("email"),
    phone: field("phone"),
    profile: field("profile"),
    aiRules: field("aiRules"),
    searchKeywords: field("searchKeywords"),
    searchLocation: field("searchLocation"),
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
