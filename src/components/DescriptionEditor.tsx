"use client";

import { useRef, useState } from "react";
import type { ClipboardEvent, FocusEvent } from "react";

type Props = {
  offerId: number;
  initialDescription: string | null;
  /** Server action in the app, localStorage in the demo. */
  onSave: (offerId: number, text: string) => Promise<{ ok: boolean }>;
  /** Reads the full description from a JustJoin link. Left out in the demo. */
  onImport?: (
    offerId: number,
    url: string,
  ) => Promise<
    | { ok: true; description: string; from: string }
    | { ok: false; message: string }
  >;
};

/** The whole pasted text is one link, not a description that mentions one. */
const JUSTJOIN_LINK = /^https:\/\/justjoin\.it\/\S+$/;

const DescriptionEditor = ({ offerId, initialDescription, onSave, onImport }: Props) => {
  // what is stored right now, so an untouched field doesn't trigger a save
  const lastSaved = useRef(initialDescription ?? "");
  const [saveState, setSaveState] = useState<
    "idle" | "saving" | "saved" | "error"
  >("idle");

  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  const handlePaste = async (e: ClipboardEvent<HTMLTextAreaElement>) => {
    const link = e.clipboardData.getData("text").trim();
    if (!onImport || importing || !JUSTJOIN_LINK.test(link)) return;

    e.preventDefault(); // don't put the link itself in the field
    const field = e.currentTarget; // React clears it after the first await
    setSaveState("idle");
    setImportResult(null);
    setImporting(true);

    try {
      const result = await onImport(offerId, link);
      if (result.ok) {
        field.value = result.description;
        lastSaved.current = result.description;
      }
      setImportResult({
        ok: result.ok,
        // the title is shown, so a link to the wrong offer is easy to notice
        text: result.ok ? `Filled from: ${result.from}` : result.message,
      });
    } catch (err) {
      console.error("Import failed:", err);
      setImportResult({ ok: false, text: "Something went wrong, try again" });
    } finally {
      setImporting(false);
    }
  };

  const handleBlur = async (e: FocusEvent<HTMLTextAreaElement>) => {
    const value = e.currentTarget.value;
    if (importing || value === lastSaved.current) return;

    setImportResult(null);

    setSaveState("saving");
    const result = await onSave(offerId, value);

    if (result.ok) {
      lastSaved.current = value;
      setSaveState("saved");
    } else {
      setSaveState("error");
    }
  };

  return (
    <>
      <textarea
        aria-label="Job description"
        defaultValue={initialDescription ?? ""}
        onBlur={handleBlur}
        onPaste={handlePaste}
        readOnly={importing}
        placeholder={
          onImport
            ? "Paste the job description or a JustJoin link..."
            : "Paste the job description..."
        }
        className="w-full min-h-40 max-h-96 field-sizing-content bg-neutral-800 rounded-xl p-4"
      />
      <p className="text-xs text-neutral-400 text-center">
        {importing && "Reading the offer..."}
        {importResult && (
          <span className={importResult.ok ? "" : "text-red-400"}>
            {importResult.text}
          </span>
        )}
        {saveState === "saving" && "Saving..."}
        {saveState === "saved" && "Saved"}
        {saveState === "error" && (
          <span className="text-red-400">Couldn&apos;t save, try again</span>
        )}
      </p>
    </>
  );
};

export default DescriptionEditor;
