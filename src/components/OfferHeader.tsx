import type { offers } from "@/db/schema";
import { canDelete } from "@/lib/offer";
import { formatSalary, rowToSalary } from "@/lib/salary";
import StatusSelect from "./StatusSelect";

type Props = {
  offer: Omit<typeof offers.$inferSelect, "raw">;
  updateStatus: (formData: FormData) => Promise<void>;
  deleteOffer: (formData: FormData) => Promise<void>;
};

const formatDate = (date: Date) =>
  date.toLocaleDateString("pl-PL", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

/** "FULL_TIME" -> "Full time" */
const formatEmploymentType = (type: string) => {
  const text = type.replaceAll("_", " ").toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
};

/** Top of the offer page, shared by the app and the demo. */
const OfferHeader = ({ offer, updateStatus, deleteOffer }: Props) => {
  const salary = rowToSalary(offer);

  return (
    <header className="flex flex-col justify-center items-center gap-2 bg-neutral-800 rounded-2xl p-4">
      <h1 className="text-3xl md:text-4xl lg:text-5xl">{offer.title}</h1>
      <p className="text-lg text-neutral-400">
        <span className="font-semibold">{offer.company}</span>
        {offer.location && <span className="italic"> - {offer.location}</span>}
      </p>

      {(offer.postedAt ||
        offer.expiresAt ||
        offer.remote ||
        offer.employmentType ||
        salary) && (
        <div className="flex flex-wrap justify-center items-stretch gap-2">
          {(offer.postedAt || offer.expiresAt) && (
            <div className="flex flex-col text-sm bg-neutral-700 rounded-xl py-2 px-4 w-fit">
              {offer.postedAt && (
                <span>
                  Posted{" "}
                  <span className="text-green-400">
                    {formatDate(offer.postedAt)}
                  </span>
                </span>
              )}
              {offer.expiresAt && (
                <span>
                  Expires{" "}
                  <span className="text-red-400">
                    {formatDate(offer.expiresAt)}
                  </span>
                </span>
              )}
            </div>
          )}

          {(offer.remote || offer.employmentType) && (
            <div className="flex flex-col text-sm bg-neutral-700 rounded-xl py-2 px-4 w-fit">
              {offer.remote && <span className="font-semibold">Remote</span>}
              {offer.employmentType && (
                <span>{formatEmploymentType(offer.employmentType)}</span>
              )}
            </div>
          )}

          {salary && (
            <div className="flex items-center text-sm font-semibold bg-neutral-700 rounded-xl py-2 px-4 w-fit">
              {formatSalary(salary)}
            </div>
          )}
        </div>
      )}

      <div className="flex justify-between items-center gap-2 w-full mt-4">
        <form
          action={deleteOffer}
          className="flex justify-center items-stretch gap-2"
        >
          <input type="hidden" name="id" value={offer.id} />

          <a
            href={offer.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn link"
          >
            Check offer
          </a>
          {canDelete(offer) && (
            <button
              className="btn border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white italic font-bold text-xs"
              title="Delete offer"
            >
              Delete
            </button>
          )}
        </form>

        <form action={updateStatus} className="flex items-center gap-2">
          <input type="hidden" name="id" value={offer.id} />
          <StatusSelect key={offer.status} current={offer.status} />
        </form>
      </div>
    </header>
  );
};

export default OfferHeader;
