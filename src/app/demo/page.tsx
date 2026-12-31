import Collapsible from "@/components/Collapsible";
import DemoAddOfferForm from "@/components/demo/DemoAddOfferForm";
import DemoOffersList from "@/components/demo/DemoOffersList";
import HomeHeader from "@/components/HomeHeader";
import { Suspense } from "react";

export default function DemoPage() {
  return (
    <main>
      <HomeHeader basePath="/demo" />
      <Collapsible title="Add an offer">
        <DemoAddOfferForm />
      </Collapsible>
      <Suspense fallback={<p>Loading...</p>}>
        <DemoOffersList />
      </Suspense>
    </main>
  );
}
