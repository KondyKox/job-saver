import {
  generateCoverLetterAction,
  saveCoverLetter,
} from "@/app/actions/cover-letter";
import {
  deleteOffer,
  importDescription,
  saveDescription,
  updateStatus,
} from "@/app/actions/offers";
import CoverLetterGenerator from "@/components/cover-letter/CoverLetterGenerator";
import CvLink from "@/components/cv/CvLink";
import DescriptionEditor from "@/components/DescriptionEditor";
import GoBackButton from "@/components/GoBackButton";
import OfferHeader from "@/components/OfferHeader";
import { db } from "@/db";
import { offers } from "@/db/schema";
import { getApplicant } from "@/lib/applicant";
import { isShortDescription } from "@/lib/offer";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

type Props = { params: Promise<{ id: string }> };

async function OfferDetails({ params }: Props) {
  await connection();
  const { id } = await params;
  const offerId = Number(id);

  if (!Number.isInteger(offerId) || offerId <= 0) notFound();

  const [offer] = await db
    .select()
    .from(offers)
    .where(eq(offers.id, offerId))
    .limit(1);

  if (!offer) notFound();

  return (
    <main>
      <GoBackButton />

      <OfferHeader
        offer={offer}
        updateStatus={updateStatus}
        deleteOffer={deleteOffer}
      />

      <section className="rounded-2xl p-4 bg-neutral-700 flex flex-col gap-2">
        <h2>Job description</h2>
        <DescriptionEditor
          key={offer.id}
          offerId={offer.id}
          initialDescription={offer.description}
          onSave={saveDescription}
          onImport={importDescription}
        />
      </section>

      <CoverLetterGenerator
        offerId={offer.id}
        offerTitle={offer.title}
        companyName={offer.company}
        applicant={await getApplicant()}
        initialCoverLetter={offer.coverLetter}
        onSave={saveCoverLetter}
        onGenerate={generateCoverLetterAction}
        shortDescription={isShortDescription(offer.description)}
      />

      <CvLink />
    </main>
  );
}

export default function OfferPage({ params }: Props) {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <OfferDetails params={params} />
    </Suspense>
  );
}
