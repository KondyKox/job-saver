"use client";

import { uploadCv } from "@/app/actions/cv";
import { MAX_CV_SIZE } from "@/lib/cv-limits";
import { useActionState, useState, type ChangeEvent } from "react";

const CvUploadForm = ({ hasCv }: { hasCv: boolean }) => {
  const [state, formAction, isPending] = useActionState(uploadCv, undefined);
  const [tooBig, setTooBig] = useState(false);

  // checked here too, because Next rejects a too big request before the action runs
  const handleChange = (e: ChangeEvent<HTMLInputElement>) =>
    setTooBig((e.target.files?.[0]?.size ?? 0) > MAX_CV_SIZE);

  const message = tooBig
    ? "The file is too big. The limit is 2 MB."
    : !isPending && state?.message;

  return (
    <form action={formAction} className="flex flex-col gap-2 lg:flex-row lg:flex-wrap lg:items-center">
      <input
        type="file"
        name="cv"
        aria-label="CV file"
        accept="application/pdf,.pdf"
        required
        onChange={handleChange}
        className="w-full lg:w-auto lg:flex-1 lg:min-w-0 text-sm text-neutral-400 file:mr-4 file:rounded-xl file:border-0 file:bg-neutral-600 file:px-4 file:py-2 file:text-white file:cursor-pointer"
      />
      <button
        type="submit"
        disabled={isPending || tooBig}
        className="btn border-2 w-full lg:w-auto border-green-500 text-green-500 hover:text-white hover:bg-green-400 disabled:opacity-50"
      >
        {isPending ? "Uploading..." : hasCv ? "Replace CV" : "Upload CV"}
      </button>
      {message && (
        <p className="basis-full text-sm text-center text-red-400">{message}</p>
      )}
    </form>
  );
};

export default CvUploadForm;
