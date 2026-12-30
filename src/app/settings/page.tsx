import CvSection from "@/components/cv/CvSection";
import GoBackButton from "@/components/GoBackButton";
import SettingsForm from "@/components/SettingsForm";
import { Suspense } from "react";

export default function SettingsPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      {/* on a computer the page is as tall as the screen and only the fields scroll */}
      <main className="lg:h-dvh lg:justify-start lg:gap-4 lg:pb-4">
        <GoBackButton />
        <SettingsForm />
        <CvSection />
      </main>
    </Suspense>
  );
}
