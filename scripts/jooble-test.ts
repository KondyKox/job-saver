import { parseJoobleSalary, searchJooble } from "@/lib/jooble";

async function main() {
  // const { total, jobs } = await searchJooble("frontend", "Poland");

  // console.log(total, jobs.length);
  // console.log(jobs.slice(0, 3));
  // console.log(jobs.map((j) => j.salary).filter((s) => s !== null));
  for (const s of [
    "15360 - 19200 zł",
    "50 zł / stawka godzinowa",
    "110 - 120 zł / stawka godzinowa",
    "banana",
  ]) {
    console.log(s, "→", parseJoobleSalary(s));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

export {};
