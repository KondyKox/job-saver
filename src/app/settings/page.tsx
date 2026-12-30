import CvSection from "@/components/cv/CvSection";
import GoBackButton from "@/components/GoBackButton";
import SettingsForm from "@/components/SettingsForm";
import { Suspense } from "react";

export default function SettingsPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <main>
        <GoBackButton />
        <SettingsForm />
        <CvSection />
      </main>
    </Suspense>
  );
}
