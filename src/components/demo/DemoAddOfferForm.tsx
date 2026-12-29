"use client";

import { addOffer, scrapeOffer } from "@/lib/demo/actions";
import AddOfferForm from "../AddOfferForm";

/** Plain functions can't be passed from a server page to a client component, so this file does it. */
const DemoAddOfferForm = () => (
  <AddOfferForm
    addOffer={addOffer}
    scrapeOffer={scrapeOffer}
    offersPath="/demo/offers"
  />
);

export default DemoAddOfferForm;
