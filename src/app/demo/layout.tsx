import DemoBanner from "@/components/demo/DemoBanner";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Job Saver - demo" };

/** Public part of the app (see `proxy.ts`). Nothing under /demo may read the offers or settings tables. */
export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <DemoBanner />
      {/* relative: GoBackButton is positioned against this box, below the banner */}
      <div className="relative flex justify-center w-full">{children}</div>
    </div>
  );
}
