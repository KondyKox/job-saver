import Badge from "../Badge";
import { JoobleJob } from "@/lib/jooble";
import SaveJobButton from "./SaveJobButton";
import Link from "next/link";

const JoobleCard = ({
  job,
  savedId,
}: {
  job: JoobleJob;
  savedId: number | undefined;
}) => {
  return (
    <li className="flex flex-col gap-3 w-full p-4 bg-neutral-900 rounded-xl">
      <h2>{job.title}</h2>

      <span className="text-base text-neutral-400">{job.company}</span>
      <div className="flex flex-wrap gap-2">
        {job.location && (
          <Badge className="text-neutral-200 italic">{job.location}</Badge>
        )}
        {job.salary && <Badge className="text-green-400">{job.salary}</Badge>}
        {job.type && <Badge className="text-neutral-200">{job.type}</Badge>}
        {job.source && <Badge className="text-neutral-200">{job.source}</Badge>}
      </div>

      {job.description && (
        <div className="p-2 rounded-2xl bg-neutral-700">
          <p className="whitespace-pre-wrap line-clamp-4">{job.description}</p>
        </div>
      )}

      <div className="flex items-stretch gap-2 mt-auto">
        <a
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn link text-center"
        >
          Check offer
        </a>
        {savedId ? (
          <Link
            href={`/offers/${savedId}`}
            className="btn w-full text-center text-green-400"
          >
            Saved, open it
          </Link>
        ) : (
          <SaveJobButton job={job} />
        )}
      </div>
    </li>
  );
};

export default JoobleCard;
