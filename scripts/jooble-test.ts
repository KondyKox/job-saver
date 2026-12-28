import { searchJooble } from "@/lib/jooble";

async function main() {
  const { total, jobs } = await searchJooble("frontend", "Poland");

  console.log(total, jobs.length);
  console.log(jobs.slice(0, 3));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

export {};
