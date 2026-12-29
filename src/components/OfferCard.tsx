import type { offers } from "@/db/schema";
import { isExpired } from "@/lib/offer";
import Link from "next/link";
import Badge from "./Badge";
import StatusSelect from "./StatusSelect";

type Offer = Pick<
  typeof offers.$inferSelect,
  | "id"
  | "title"
  | "company"
  | "url"
  | "status"
  | "expiresAt"
  | "remote"
  | "location"
>;

type Props = {
  offer: Offer;
  href: string;
  updateStatus: (formData: FormData) => Promise<void>;
};

/**
 * One offer on the list, shared by the app and the demo. There is no delete
 * here: a deleted offer could come back with the next daily fetch, a dismissed one can't.
 */
const OfferCard = ({ offer: o, href, updateStatus }: Props) => {
  const canSave = o.status === "new" || o.status === "dismissed";

  return (
    <li className="flex flex-col gap-3 w-full p-4 bg-neutral-900 rounded-xl max-h-75 overflow-y-auto">
      <div className="flex justify-between items-start gap-2">
        <h2>
          <Link
            href={href}
            className="hover:text-blue-500 transition-colors duration-200"
          >
            {o.title}
          </Link>
        </h2>
        <form action={updateStatus} className="flex items-center gap-2">
          <input type="hidden" name="id" value={o.id} />
          <StatusSelect key={o.status} current={o.status} />
        </form>
      </div>

      <span className="text-base text-neutral-400">{o.company}</span>
      <div className="flex flex-wrap gap-2 mb-2">
        {o.location && (
          <Badge className="text-neutral-200 italic">{o.location}</Badge>
        )}
        {o.remote && <Badge className="text-neutral-200">Remote</Badge>}
        {isExpired(o) && <Badge className="text-red-400">Expired</Badge>}
      </div>

      <div className="flex justify-between items-center mt-auto">
        <a
          href={o.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn link"
        >
          Check offer
        </a>

        <form action={updateStatus} className="flex gap-2">
          <input type="hidden" name="id" value={o.id} />
          {canSave && (
            <button name="status" value="saved" className="btn text-green-400">
              Save
            </button>
          )}
          {o.status !== "dismissed" && (
            <button
              name="status"
              value="dismissed"
              className="btn text-neutral-400 hover:text-white"
            >
              Dismiss
            </button>
          )}
        </form>
      </div>
    </li>
  );
};

export default OfferCard;
