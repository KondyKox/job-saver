import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Closed by default. <details> opens and closes without JavaScript, and what's
 * inside stays in the page, so a half-filled form isn't lost after closing.
 */
const Collapsible = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => {
  return (
    <details className="group w-full bg-neutral-800 rounded-2xl">
      <summary className="flex items-center justify-between gap-4 p-4 rounded-2xl cursor-pointer select-none list-none hover:bg-neutral-700 [&::-webkit-details-marker]:hidden">
        <span className="font-bold">{title}</span>
        <ChevronDown
          size={20}
          className="shrink-0 text-neutral-400 transition-transform group-open:rotate-180"
        />
      </summary>
      {children}
    </details>
  );
};

export default Collapsible;
