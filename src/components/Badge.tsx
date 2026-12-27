import type { ReactNode } from "react";

const Badge = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return <span
    className={`w-fit rounded-lg bg-neutral-700 px-2 py-1 text-xs font-semibold ${className}`}
  >
    {children}
  </span>;
};

export default Badge;
