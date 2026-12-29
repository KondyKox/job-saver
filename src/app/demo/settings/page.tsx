import DemoSettingsForm from "@/components/demo/DemoSettingsForm";
import GoBackButton from "@/components/GoBackButton";

export default function DemoSettingsPage() {
  return (
    <main>
      <GoBackButton href="/demo" />
      <DemoSettingsForm />
    </main>
  );
}
