import AddOfferForm from "@/components/AddOfferForm";
import OffersList from "@/components/OffersList";
import { Settings } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export default async function Home() {
  return (
    <main>
      <header className="relative flex justify-center items-center">
        <h1 className="text-5xl md:text-6xl">Job Saver</h1>
        <Link
          href="/settings"
          aria-label="Settings"
          className="btn absolute right-0 text-neutral-400 hover:text-white"
        >
          <Settings />
        </Link>
      </header>
      <AddOfferForm />
      <Suspense fallback={<p>Loading...</p>}>
        <OffersList />
      </Suspense>
    </main>
  );
}
