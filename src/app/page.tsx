import AddOfferForm from "@/components/AddOfferForm";
import OffersList from "@/components/OffersList";
import { Search, Settings } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export default async function Home() {
  return (
    <main>
      <header className="relative flex justify-center items-center">
        <h1 className="text-5xl md:text-6xl">Job Saver</h1>
        <div className="absolute right-0 flex">
          <Link
            href="/search"
            aria-label="Search"
            className="btn text-neutral-400 hover:text-white"
          >
            <Search />
          </Link>
          <Link
            href="/settings"
            aria-label="Settings"
            className="btn text-neutral-400 hover:text-white"
          >
            <Settings />
          </Link>
        </div>
      </header>
      <AddOfferForm />
      <Suspense fallback={<p>Loading...</p>}>
        <OffersList />
      </Suspense>
    </main>
  );
}
