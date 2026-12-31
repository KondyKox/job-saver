"use client";

import { Check, Copy, Download, LoaderCircle } from "lucide-react";
import { useActionState, useRef, useState } from "react";
import type { FocusEvent } from "react";
import type { GenerateAction, GeneratorProps } from "./types";

/** Hooks can't be conditional, so the demo needs something to pass to useActionState. */
const generationDisabled: GenerateAction = async () => undefined;

const CoverLetterGenerator = ({
  offerId,
  offerTitle,
  companyName,
  applicant,
  initialCoverLetter,
  onSave,
  onGenerate,
  shortDescription,
}: GeneratorProps) => {
  const [state, formAction, isPending] = useActionState(
    onGenerate ?? generationDisabled,
    undefined,
  );
  const coverLetterRef = useRef<HTMLTextAreaElement>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [downloading, setDownloading] = useState<boolean>(false);
  const [downloadFailed, setDownloadFailed] = useState<boolean>(false);
  const lastSaved = useRef(initialCoverLetter ?? "");
  const [saveState, setSaveState] = useState<
    "idle" | "saving" | "saved" | "error"
  >("idle");

  const handleBlur = async (e: FocusEvent<HTMLTextAreaElement>) => {
    const value = e.currentTarget.value;
    if (value === lastSaved.current) return;

    setSaveState("saving");
    const result = await onSave(offerId, value);

    if (result.ok) {
      lastSaved.current = value;
      setSaveState("saved");
    } else {
      setSaveState("error");
    }
  };

  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(coverLetterRef.current?.value ?? "");

      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const slug = (s: string) =>
    s
      .toLowerCase()
      .replace(/ł/g, "l")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const handleDownloadPdf = async () => {
    const content = coverLetterRef.current?.value;
    if (!content?.trim() || downloading) return;

    setDownloading(true);
    setDownloadFailed(false);
    try {
      const [{ pdf }, { default: CoverLetterPDF }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("./CoverLetterPDF"),
      ]);

      const blob = await pdf(
        <CoverLetterPDF
          content={content}
          offerTitle={offerTitle}
          companyName={companyName}
          applicant={applicant}
        />,
      ).toBlob();

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `cover-letter-${slug(companyName)}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      console.error("Failed to generate PDF:", err);
      setDownloadFailed(true);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section className="bg-neutral-800 p-4 rounded-2xl flex flex-col gap-2 border-2 border-green-400 items-stretch">
      <h2>Cover Letter</h2>
      <p className="text-sm text-neutral-400">
        {onGenerate
          ? "The AI uses this job description, your profile and your CV from Settings."
          : "Generate personalized cover letter using AI."}
      </p>

      <form action={formAction} className="mt-2">
        <input type="hidden" name="id" id="id" value={offerId} />
        <button
          className={
            "btn border-2 w-full text-xs border-green-500 text-green-500 hover:text-white hover:bg-green-400 disabled:opacity-50"
          }
          title="Generate cover letter"
          disabled={isPending || !onGenerate}
        >
          {isPending ? (
            <span className="inline-flex gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="animate-bounce"
                  style={{ animationDelay: `${i * 150}ms` }}
                >
                  .
                </span>
              ))}
            </span>
          ) : (
            "Generate Cover Letter"
          )}
        </button>
        {!onGenerate && (
          <p className="mt-2 text-xs text-center text-neutral-400">
            AI generation is off in the demo. Editing, copying and the PDF work.
          </p>
        )}
        {onGenerate && shortDescription && (
          <p className="mt-2 text-xs text-center text-amber-400">
            The job description is very short, so the letter will be generic.
            Paste the full one above first, or just a JustJoin link.
          </p>
        )}
        {state?.message && (
          <p className="text-sm text-red-400">{state.message}</p>
        )}
      </form>

      <hr className="border rounded-2xl my-6 border-neutral-400" />

      <div className="flex flex-col gap-4">
        <h2>Generated Cover Letter</h2>
        <div className="w-full relative">
          <textarea
            ref={coverLetterRef}
            key={state?.coverLetter ?? "initial"}
            defaultValue={state?.coverLetter ?? initialCoverLetter ?? ""}
            name="coverLetter"
            id="coverLetter"
            className="bg-neutral-700 rounded-xl p-4 w-full h-72"
            onBlur={handleBlur}
          ></textarea>
          <p className="text-xs text-neutral-400 text-center">
            {saveState === "saving" && "Saving..."}
            {saveState === "saved" && "Saved"}
            {saveState === "error" && (
              <span className="text-red-400">Couldn&apos;t save, try again</span>
            )}
          </p>

          <button
            className="btn absolute top-2 right-2 hover:bg-neutral-500"
            title={copied ? "Copied!" : "Copy to clipboard"}
            type="button"
            onClick={handleCopyToClipboard}
          >
            <span className="relative flex items-center justify-center">
              <Copy
                size={16}
                className={`transition-all duration-200 ${
                  copied
                    ? "opacity-0 scale-50 rotate-45"
                    : "opacity-100 scale-100 rotate-0"
                }`}
              />

              <Check
                size={16}
                className={`absolute text-green-400 transition-all duration-200 ${
                  copied
                    ? "opacity-100 scale-100 rotate-0"
                    : "opacity-0 scale-50 -rotate-45"
                }`}
              />
            </span>
          </button>
        </div>
        <button
          className="btn flex justify-center items-center gap-2 bg-green-500 hover:bg-green-700 disabled:opacity-50"
          title="Download cover letter"
          onClick={handleDownloadPdf}
          type="button"
          disabled={downloading}
        >
          {downloading ? (
            <>
              <LoaderCircle size={16} className="animate-spin" /> Creating PDF...
            </>
          ) : (
            <>
              <Download size={16} /> Download PDF
            </>
          )}
        </button>
        {downloadFailed && (
          <p className="text-sm text-center text-red-400">
            Couldn&apos;t create the PDF, try again
          </p>
        )}
      </div>
    </section>
  );
};

export default CoverLetterGenerator;
