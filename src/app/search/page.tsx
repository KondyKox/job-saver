import GoBackButton from "@/components/GoBackButton";
import JoobleResults, {
  type SearchParams,
} from "@/components/jooble/JoobleResults";
import SearchForm from "@/components/SearchForm";
import { Suspense } from "react";

export default function SearchPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <main>
      <GoBackButton />

      <Suspense fallback={<p>Loading...</p>}>
        <SearchForm searchParams={searchParams} />
      </Suspense>

      <Suspense fallback={<p>Loading...</p>}>
        <JoobleResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
