import type { offers } from "@/db/schema";
import { getCvFile } from "./cv";
import { getProfile } from "./profile";
import { generateText } from "./gemini";
import { getSettings } from "./settings";

type Offer = typeof offers.$inferSelect;

export const generateCoverLetter = async (offer: Offer): Promise<string> => {
  if (!offer.description?.trim()) {
    throw new Error("Add a job description first.");
  }

  const profile = await getProfile();
  const { aiRules } = await getSettings();
  const cv = await getCvFile();

  const cvNote = cv
    ? `
The attached PDF is the candidate's CV. It is a part of CANDIDATE and the same rules apply to it. If it says something different than the text above, trust the text above. Never put contact details from the CV in the letter.`
    : "";

  const extraRules = aiRules.trim()
    ? `\n# EXTRA PREFERENCES (never override Rules above)\n${aiRules}`
    : "";

  const prompt = `You write cover letters for the candidate described below.

RULES:
- Use ONLY facts from the CANDIDATE section. Never invent skills, experience or achievements.
- Structure exactly: 
  1) Opening: name the company and the role, and say what in THIS offer's description is relevant to the candidate (a specific requirement or product detail, not a generic compliment).
  2) Body: pick the 1-2 projects that best match the offer's requirements and explain what the candidate built and which technologies from the offer it used. Do NOT list the whole tech stack or all projects.
  3) Close: 1-2 sentences inviting a conversation. Mention availability only if CANDIDATE states it.
- Never claim that the candidate knows, uses, is learning or is studying any technology that is not explicitly listed in CANDIDATE. If the offer requires something the candidate lacks, do not mention that requirement at all.
- Name the candidate's own technologies that match the offer's requirements (e.g. React, Next.js, TypeScript) explicitly, and say which project used them.
- Do not copy phrases from the job description. Describe the match in your own words.
- Mention languages or education only if the offer asks for them.
- Forbidden phrases: "eager to learn", "adapt quickly", "passionate", "team player", "I am writing to".
- Greeting in the letter's language: Polish -> "Szanowni Państwo,"; English -> "Dear {company} team,".
- Write natural, simple sentences, no corporate phrasing
- Plain text only. No markdown, no bold, no bullet points.
- Same language as the job description. 3 paragraphs, 2-3 sentence each, about 150-200 words. Output only the letter.
- Don't use phrases like: "aligns directly", "based on your requirements"

${extraRules}

# JOB OFFER
Title: ${offer.title}
Company: ${offer.company}
Description:
${offer.description}

# CANDIDATE
${profile}
${cvNote}`;

  return generateText(prompt, cv?.data);
};
