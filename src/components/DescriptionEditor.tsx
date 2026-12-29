"use client";

import { useRef, useState } from "react";
import type { FocusEvent } from "react";

type Props = {
  offerId: number;
  initialDescription: string | null;
  /** Server action in the app, localStorage in the demo. */
  onSave: (offerId: number, text: string) => Promise<{ ok: boolean }>;
};

const DescriptionEditor = ({ offerId, initialDescription, onSave }: Props) => {
  // what is stored right now, so an untouched field doesn't trigger a save
  const lastSaved = useRef(initialDescription ?? "");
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

  return (
    <>
      <textarea
        aria-label="Job description"
        defaultValue={initialDescription ?? ""}
        onBlur={handleBlur}
        placeholder="Paste the job description..."
        className="w-full min-h-40 max-h-96 field-sizing-content bg-neutral-800 rounded-xl p-4"
      />
      <p className="text-xs text-neutral-400 text-center">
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
