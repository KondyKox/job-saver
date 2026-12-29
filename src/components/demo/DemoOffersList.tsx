"use client";

import { deleteOffer, updateStatus } from "@/lib/demo/actions";
import { useDemoState } from "@/lib/demo/store";
import OfferCard from "../OfferCard";

const DemoOffersList = () => {
  const state = useDemoState();
  if (!state) return <p>Loading...</p>;

  const visible = state.offers.filter((o) => o.status !== "dismissed");
  if (visible.length === 0)
    return (
      <p className="rounded-2xl p-4 bg-neutral-700 text-xl">
        No saved job offers
      </p>
    );

  return (
    <ul className="grid md:grid-cols-2 gap-4 bg-neutral-800 p-4 rounded-2xl">
      {visible.map((o) => (
        <OfferCard
          key={o.id}
          offer={o}
          href={`/demo/offers/${o.id}`}
          updateStatus={updateStatus}
          deleteOffer={deleteOffer}
        />
      ))}
    </ul>
  );
};

export default DemoOffersList;
