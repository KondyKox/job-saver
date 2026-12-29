import DemoOffer from "@/components/demo/DemoOffer";
import GoBackButton from "@/components/GoBackButton";
import { Suspense } from "react";

export default function DemoOfferPage() {
  return (
    <main>
      <GoBackButton href="/demo" />
      <Suspense fallback={<p>Loading...</p>}>
        <DemoOffer />
      </Suspense>
    </main>
  );
}
