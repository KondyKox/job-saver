"use client";

import { resetDemo } from "@/lib/demo/store";

const DemoBanner = () => {
  const handleReset = () => {
    if (confirm("Delete your demo data and bring back the examples?")) {
      resetDemo();
    }
  };

  return (
    <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 w-full bg-blue-950 text-sm px-4 py-2">
      <p>
        <strong>Demo.</strong> Everything you save stays in this browser.
      </p>
      <button type="button" onClick={handleReset} className="underline cursor-pointer">
        Reset
      </button>
      <a
        href="https://github.com/KondyKox/job-saver"
        target="_blank"
        rel="noopener noreferrer"
        className="underline"
      >
        Source code
      </a>
      {/* <a>, not <Link>: prefetching a private page would open the password prompt */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/" className="underline">
        Owner login
      </a>
    </div>
  );
};

export default DemoBanner;
