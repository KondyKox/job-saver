import type { offers } from "@/db/schema";

type Offer = typeof offers.$inferSelect;

export const isExpired = (
  offer: Pick<Offer, "status" | "expiresAt">,
): boolean => {
  const canExpire = offer.status === "saved" || offer.status === "new";
  if (!canExpire || !offer.expiresAt) return false;

  return offer.expiresAt < new Date();
};

/**
 * New and dismissed offers stay in the DB: the daily fetch skips offers it
 * finds there, so a deleted one would come back the next morning.
 */
export const canDelete = (offer: Pick<Offer, "status">): boolean =>
  offer.status !== "new" && offer.status !== "dismissed";

const SENIOR =
  /\b(senior|sr|lead|leader|principal|staff|head|architect|architekt|expert|ekspert|starszy|starsza)\b/i;

// No \b after the Polish stems: they have many endings, and \b doesn't know letters like "ż"
const JUNIOR =
  /\b(junior|jr|intern|internship|trainee|graduate)\b|\b(młodsz|staż|praktyk)/i;

/** Goes by the title only. "Junior/Senior Developer" is fine, because juniors can apply too. */
export const isTooSenior = (title: string): boolean =>
  SENIOR.test(title) && !JUNIOR.test(title);

/** Words that make a title worth showing: programming, plus UI/UX and graphic design. */
const RELEVANT =
  /\b(developer|dev|programmer|coder|software|front[- ]?end|back[- ]?end|full[- ]?stack|react|next\.?js|node|vue|angular|typescript|javascript|python|java|php|unity|unreal|roblox|webmaster|ui|ux|graphic|(web|product) designer)\b|\bc#|\.net\b|\bprogramist|\boprogramowani|\bgrafi[kc]/i;

/** "Business Developer" is sales, "Programista CNC" works with machines. */
const IRRELEVANT = /\b(business|sales) developer\b|\b(cnc|plc)\b/i;

/** Jooble also returns jobs that match only a part of the phrase, e.g. just "junior". */
export const isRelevant = (title: string): boolean =>
  RELEVANT.test(title) && !IRRELEVANT.test(title);

/** Jooble sends only a teaser of 1-2 sentences. Too little for a good cover letter. */
const SHORT_DESCRIPTION = 500;

export const isShortDescription = (description: string | null): boolean =>
  (description?.trim().length ?? 0) < SHORT_DESCRIPTION;
