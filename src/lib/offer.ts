import type { offers } from "@/db/schema";

type Offer = typeof offers.$inferSelect;

export const isExpired = (
  offer: Pick<Offer, "status" | "expiresAt">,
): boolean => {
  const canExpire = offer.status === "saved" || offer.status === "new";
  if (!canExpire || !offer.expiresAt) return false;

  return offer.expiresAt < new Date();
};
