import { deleteOffer, updateStatus } from "@/app/actions/offers";
import { db } from "@/db";
import { offers } from "@/db/schema";
import { isStatus } from "@/lib/statuses";
import OfferCard from "./OfferCard";
import StatusFilter from "./StatusFilter";
import { count, desc, eq, ne } from "drizzle-orm";
import { connection } from "next/server";

type Props = {
  /** `unknown`, because anyone can type anything in the URL. */
  searchParams: Promise<{ status?: unknown }>;
};

const OffersList = async ({ searchParams }: Props) => {
  const { status } = await searchParams;
  const current = isStatus(status) ? status : null;

  await connection();

  const [visible, statusCounts] = await Promise.all([
    db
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
      .where(
        current ? eq(offers.status, current) : ne(offers.status, "dismissed"),
      )
      .orderBy(desc(offers.createdAt), desc(offers.id)),
    db
      .select({ status: offers.status, total: count() })
      .from(offers)
      .groupBy(offers.status),
  ]);

  const counts = Object.fromEntries(
    statusCounts.map((c) => [c.status, c.total]),
  );

  return (
    <section className="flex flex-col gap-4">
      <StatusFilter current={current} counts={counts} basePath="/" />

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
              href={`/offers/${o.id}`}
              updateStatus={updateStatus}
              deleteOffer={deleteOffer}
            />
          ))}
        </ul>
      )}
    </section>
  );
};

export default OffersList;
