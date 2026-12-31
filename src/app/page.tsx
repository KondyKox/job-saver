import { addOffer, scrapeOffer } from "@/app/actions/offers";
import AddOfferForm from "@/components/AddOfferForm";
import Collapsible from "@/components/Collapsible";
import HomeHeader from "@/components/HomeHeader";
import OffersList from "@/components/OffersList";
import { Suspense } from "react";

export default function Home({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  return (
    <main>
      <HomeHeader />
      <Collapsible title="Add an offer">
        <AddOfferForm addOffer={addOffer} scrapeOffer={scrapeOffer} />
      </Collapsible>
      <Suspense fallback={<p>Loading...</p>}>
        <OffersList searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
