import type { offers } from "@/db/schema"

type Offer = typeof offers.$inferSelect

export const isExpired = (offer: Pick<Offer, "status" | "expiresAt">): boolean => {
    if (offer.status !== "saved" || !offer.expiresAt) return false
    
    const now = new Date()
    return offer.expiresAt < now
}