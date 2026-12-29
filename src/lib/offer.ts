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
