import { addOffer, scrapeOffer } from "@/app/actions/offers";
import AddOfferForm from "@/components/AddOfferForm";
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
      <AddOfferForm addOffer={addOffer} scrapeOffer={scrapeOffer} />
      <Suspense fallback={<p>Loading...</p>}>
        <OffersList searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
