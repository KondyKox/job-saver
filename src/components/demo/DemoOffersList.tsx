"use client";

import { deleteOffer, updateStatus } from "@/lib/demo/actions";
import { useDemoState } from "@/lib/demo/store";
import { isStatus, type Status } from "@/lib/statuses";
import { useSearchParams } from "next/navigation";
import OfferCard from "../OfferCard";
import StatusFilter from "../StatusFilter";

const DemoOffersList = () => {
  const params = useSearchParams();
  const state = useDemoState();
  if (!state) return <p>Loading...</p>;

  const status = params.get("status");
  const current = isStatus(status) ? status : null;

  const counts: Partial<Record<Status, number>> = {};
  for (const o of state.offers) counts[o.status] = (counts[o.status] ?? 0) + 1;

  const visible = state.offers.filter((o) =>
    current ? o.status === current : o.status !== "dismissed",
  );

  return (
    <section className="flex flex-col gap-4">
      <StatusFilter current={current} counts={counts} basePath="/demo" />

      {visible.length === 0 ? (
        <p className="rounded-2xl p-4 bg-neutral-700 text-xl">
          {current ? `No ${current} job offers` : "No job offers yet"}
        </p>
      ) : (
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
      )}
    </section>
  );
};

export default DemoOffersList;
