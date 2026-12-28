"use client";

import { useFormStatus } from "react-dom";

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="btn border-4 border-green-700 w-full bg-green-500 hover:bg-green-700 disabled:opacity-50"
    >
      {pending ? "Saving..." : "Save"}
    </button>
  );
};

export default SubmitButton;
