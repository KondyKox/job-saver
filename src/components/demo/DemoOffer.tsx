"use client";

import {
  deleteOffer,
  saveCoverLetter,
  saveDescription,
  updateStatus,
} from "@/lib/demo/actions";
import { useDemoState } from "@/lib/demo/store";
import { useParams, useRouter } from "next/navigation";
import CoverLetterGenerator from "../cover-letter/CoverLetterGenerator";
import DescriptionEditor from "../DescriptionEditor";
import OfferHeader from "../OfferHeader";

const DemoOffer = () => {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const state = useDemoState();
  if (!state) return <p>Loading...</p>;

  const offer = state.offers.find((o) => String(o.id) === id);
  if (!offer)
    return (
      <p className="text-center">This offer isn&apos;t saved in this browser.</p>
    );

  // ids start over after a reset, so the id alone would keep the old text in the editors
  const key = `${offer.id}-${offer.createdAt.getTime()}`;

  return (
    <>
      <OfferHeader
        offer={offer}
        updateStatus={updateStatus}
        deleteOffer={async (formData) => {
          await deleteOffer(formData);
          router.push("/demo");
        }}
      />

      <section className="rounded-2xl p-4 bg-neutral-700 flex flex-col gap-2">
        <h2>Job description</h2>
        <DescriptionEditor
          key={key}
          offerId={offer.id}
          initialDescription={offer.description}
          onSave={saveDescription}
        />
      </section>

      <CoverLetterGenerator
        key={`letter-${key}`}
        offerId={offer.id}
        offerTitle={offer.title}
        companyName={offer.company}
        applicant={state.settings}
        initialCoverLetter={offer.coverLetter}
        onSave={saveCoverLetter}
      />
    </>
  );
};

export default DemoOffer;
