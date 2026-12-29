import DemoAddOfferForm from "@/components/demo/DemoAddOfferForm";
import DemoOffersList from "@/components/demo/DemoOffersList";
import HomeHeader from "@/components/HomeHeader";

export default function DemoPage() {
  return (
    <main>
      <HomeHeader basePath="/demo" />
      <DemoAddOfferForm />
      <DemoOffersList />
    </main>
  );
}
