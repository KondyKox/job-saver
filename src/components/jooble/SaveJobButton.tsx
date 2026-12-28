"use client";

import { addOffer } from "@/app/actions/offers";
import type { JoobleJob } from "@/lib/jooble";
import { useActionState } from "react";
import SubmitButton from "../SubmitButton";

const SaveJobButton = ({ job }: { job: JoobleJob }) => {
  const [message, formAction] = useActionState(
    async (_prev: string | null, formData: FormData) => {
      const result = await addOffer(null, formData);
      return result?.message ?? "Saved";
    },
    null,
  );

  const done = message === "Saved" || message === "Already saved";
  if (done) return <p className="text-green-400">{message}</p>;

  return (
    <form action={formAction} className="w-full">
      <input type="hidden" name="title" value={job.title} />
      <input type="hidden" name="company" value={job.company} />
      <input type="hidden" name="url" value={job.url} />
      <input type="hidden" name="location" defaultValue={job.location ?? ""} />
      <input type="hidden" name="salary" defaultValue={job.salary ?? ""} />
      <input
        type="hidden"
        name="description"
        defaultValue={job.description ?? ""}
      />

      {message && <p className="text-red-400">{message}</p>}
      <SubmitButton />
    </form>
  );
};

export default SaveJobButton;
