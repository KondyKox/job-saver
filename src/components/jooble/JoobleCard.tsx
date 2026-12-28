import Badge from "../Badge";
import { JoobleJob } from "@/lib/jooble";

const JoobleCard = ({ job }: { job: JoobleJob }) => {
  return (
    <li className="flex flex-col gap-3 w-full p-4 bg-neutral-900 rounded-xl max-h-75 overflow-y-auto">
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
          <p className="whitespace-pre-wrap">{job.description}</p>
        </div>
      )}

      <div className="flex justify-between items-center mt-2">
        <a
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn link"
        >
          Check offer
        </a>
      </div>
    </li>
  );
};

export default JoobleCard;
