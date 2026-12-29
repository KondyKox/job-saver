import DemoSearch from "@/components/demo/DemoSearch";
import GoBackButton from "@/components/GoBackButton";
import { Suspense } from "react";

export default function DemoSearchPage() {
  return (
    <main>
      <GoBackButton href="/demo" />
      <Suspense fallback={<p>Loading...</p>}>
        <DemoSearch />
      </Suspense>
    </main>
  );
}
