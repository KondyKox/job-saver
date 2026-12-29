import { deleteOffer, updateStatus } from "@/app/actions/offers";
import { db } from "@/db";
import { offers } from "@/db/schema";
import OfferCard from "./OfferCard";
import { desc, ne } from "drizzle-orm";
import { connection } from "next/server";

const OffersList = async () => {
  await connection();

  const allOffers = await db
    .select({
      id: offers.id,
      title: offers.title,
      company: offers.company,
      url: offers.url,
      status: offers.status,
      expiresAt: offers.expiresAt,
      remote: offers.remote,
      location: offers.location,
    })
    .from(offers)
    .where(ne(offers.status, "dismissed"))
    .orderBy(desc(offers.createdAt));

  if (allOffers.length === 0)
    return (
      <p className="rounded-2xl p-4 bg-neutral-700 text-xl">
        No saved job offers
      </p>
    );

  return (
    <ul className="grid md:grid-cols-2 gap-4 bg-neutral-800 p-4 rounded-2xl">
      {allOffers.map((o) => (
        <OfferCard
          key={o.id}
          offer={o}
          href={`/offers/${o.id}`}
          updateStatus={updateStatus}
          deleteOffer={deleteOffer}
        />
      ))}
    </ul>
  );
};

export default OffersList;
