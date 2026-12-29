"use client";

import { saveSettings } from "@/lib/demo/actions";
import { useDemoState } from "@/lib/demo/store";
import type { DemoSettings } from "@/lib/demo/types";
import { useState, type FormEvent } from "react";

const FIELDS: { name: keyof DemoSettings; label: string; type: string }[] = [
  { name: "firstName", label: "First Name", type: "text" },
  { name: "lastName", label: "Last Name", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Phone", type: "tel" },
  { name: "searchKeywords", label: "Search Keywords", type: "text" },
  { name: "searchLocation", label: "Search Location", type: "text" },
];

const DemoSettingsForm = () => {
  const state = useDemoState();
  const [saved, setSaved] = useState<boolean | null>(null);
  if (!state) return <p>Loading...</p>;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const settings = { ...state.settings };
    for (const { name } of FIELDS) {
      settings[name] = data.get(name)?.toString().trim() ?? "";
    }
    setSaved(saveSettings(settings));
  };

  return (
    <form
      key={JSON.stringify(state.settings)} // new defaults after a reset
      onSubmit={handleSubmit}
      onChange={() => setSaved(null)}
      className="form"
    >
      <p className="mb-2 text-sm text-center text-neutral-400">
        Your name and contact go into the cover letter PDF. The real app also
        has a profile and AI rules here.
      </p>

      {FIELDS.map(({ name, label, type }) => (
        <div key={name} className="field">
          <input
            type={type}
            id={name}
            name={name}
            placeholder=" "
            defaultValue={state.settings[name]}
          />
          <label htmlFor={name}>{label}</label>
        </div>
      ))}

      <button
        type="submit"
        className="btn border-4 border-green-700 w-full bg-green-500 hover:bg-green-700"
      >
        Save
      </button>
      {saved !== null && (
        <p
          className={`text-center text-sm ${saved ? "text-green-400" : "text-red-400"}`}
        >
          {saved ? "Saved in this browser" : "Couldn't save, try again"}
        </p>
      )}
    </form>
  );
};

export default DemoSettingsForm;
