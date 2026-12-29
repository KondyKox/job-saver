import type { Status } from "@/lib/statuses";
import Link from "next/link";

/** Order of the tabs: what needs a decision first, what's finished last. */
const TABS: Status[] = [
  "new",
  "saved",
  "applied",
  "interview",
  "rejected",
  "dismissed",
];

type Props = {
  /** Null means "All". */
  current: Status | null;
  counts: Partial<Record<Status, number>>;
  /** The page with the list: "/" or "/demo". */
  basePath: string;
};

/** Status tabs above the list, shared by the app and the demo. The choice lives in the URL. */
const StatusFilter = ({ current, counts, basePath }: Props) => {
  const count = (status: Status) => counts[status] ?? 0;

  const tabs = [
    {
      status: null,
      label: "all",
      href: basePath,
      // same rule as the list: "All" doesn't show dismissed offers
      total: TABS.filter((s) => s !== "dismissed").reduce(
        (sum, s) => sum + count(s),
        0,
      ),
    },
    // empty tabs are hidden, but never the open one
    ...TABS.filter((s) => count(s) > 0 || s === current).map((s) => ({
      status: s,
      label: s,
      href: `${basePath}?status=${s}`,
      total: count(s),
    })),
  ];

  return (
    <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
      {tabs.map((t) => {
        const active = t.status === current;
        return (
          <Link
            key={t.label}
            href={t.href}
            scroll={false}
            aria-current={active ? "page" : undefined}
            className={`btn text-sm ${
              active
                ? "bg-blue-500 font-bold"
                : "bg-neutral-800 text-neutral-400 hover:text-white"
            }`}
          >
            {t.label} <span className="text-xs">{t.total}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default StatusFilter;
