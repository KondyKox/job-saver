import type { DemoOffer, DemoSettings } from "./types";

const DAY_MS = 24 * 60 * 60 * 1000;

/** Everything here is made up. Dates are relative, so the demo never looks abandoned. */
export const seedOffers = (now: Date): DemoOffer[] => {
  const daysFromNow = (days: number) => new Date(now.getTime() + days * DAY_MS);

  return [
    {
      id: 4,
      title: "Junior Frontend Developer",
      company: "Northwind Labs",
      description: `We are looking for a Junior Frontend Developer to join our dashboard team.

What you will do:
- build new views in React and TypeScript
- work with designers on a shared component library
- write tests for the code you ship

What we expect:
- good knowledge of JavaScript and React
- basic experience with Next.js
- English that lets you read documentation

We offer flexible hours, a mentor for the first three months and a training budget.`,
      url: "https://example.com/jobs/junior-frontend-developer",
      status: "applied",
      postedAt: daysFromNow(-6),
      expiresAt: daysFromNow(24),
      remote: true,
      location: "Gdańsk, PL",
      employmentType: "FULL_TIME",
      salaryMin: 7000,
      salaryMax: 9500,
      salaryCurrency: "PLN",
      salaryUnit: "MONTH",
      coverLetter: `Dear Northwind Labs team,

Your dashboard team builds its views in React and TypeScript, the two technologies I use most. The shared component library caught my attention, because I like code that other people can pick up without asking questions.

In my last project I built an expense tracker in Next.js and TypeScript, with charts, filters and a small set of reusable form components. I also covered the main user flows with tests, which made later changes much calmer.

I would be happy to show you the code and talk about how I could help your team.

Jan Kowalski`,
      createdAt: daysFromNow(-1),
    },
    {
      id: 3,
      title: "Full Stack Developer (Next.js)",
      company: "Bluebird Studio",
      description: `Bluebird Studio builds web apps for small companies. You will own features from the database to the button.

Stack: Next.js, PostgreSQL, Tailwind CSS.`,
      url: "https://example.com/jobs/full-stack-developer-nextjs",
      status: "interview",
      postedAt: daysFromNow(-12),
      expiresAt: daysFromNow(9),
      remote: false,
      location: "Warszawa, PL",
      employmentType: "FULL_TIME",
      salaryMin: 90,
      salaryMax: 130,
      salaryCurrency: "PLN",
      salaryUnit: "HOUR",
      coverLetter: null,
      createdAt: daysFromNow(-3),
    },
    {
      id: 2,
      title: "React Developer (part-time)",
      company: "Paper Crane",
      description:
        "Part-time role for a student or a graduate. About 20 hours a week, working on an online store in React.",
      url: "https://example.com/jobs/react-developer-part-time",
      status: "saved",
      postedAt: daysFromNow(-40),
      expiresAt: daysFromNow(-2),
      remote: true,
      location: "Kraków, PL",
      employmentType: "PART_TIME",
      salaryMin: 50,
      salaryMax: 50,
      salaryCurrency: "PLN",
      salaryUnit: "HOUR",
      coverLetter: null,
      createdAt: daysFromNow(-8),
    },
    {
      id: 1,
      title: "TypeScript Intern",
      company: "Lighthouse Games",
      description: "Three-month paid internship. You will write tools for our game designers in TypeScript.",
      url: "https://example.com/jobs/typescript-intern",
      status: "rejected",
      postedAt: daysFromNow(-30),
      expiresAt: null,
      remote: false,
      location: "Wrocław, PL",
      employmentType: "INTERN",
      salaryMin: null,
      salaryMax: null,
      salaryCurrency: null,
      salaryUnit: null,
      coverLetter: null,
      createdAt: daysFromNow(-14),
    },
  ];
};

export const seedSettings: DemoSettings = {
  firstName: "Jan",
  lastName: "Kowalski",
  email: "jan.kowalski@example.com",
  phone: "+48 000 000 000",
  searchKeywords: "frontend",
  searchLocation: "Poland",
};
