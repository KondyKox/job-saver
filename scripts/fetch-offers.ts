import { fetchNewOffers } from "@/lib/fetch-offers";

async function main() {
  const offers = await fetchNewOffers();
  console.log(offers);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

export {};
