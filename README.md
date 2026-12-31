# Job Saver

Save job offers from different sites in one place, track where you applied and write cover letters with AI.

**[Try the demo](https://jobsaving.vercel.app/demo)** (no account, everything you save stays in your browser)

![List of saved offers](docs/screenshots/offers.png)

I built it for my own job hunt, so the main app has one user and sits behind a password. The demo is open to everyone.

## Features

- **Add an offer from a link.** Paste a JustJoin.it URL and the title, company, description, salary and dates fill in. Other offers can be added by hand.
- **Search for jobs** through the Jooble API and save an offer with one click. Offers you already saved are marked, dismissed ones are hidden.
- **Fetch new offers every day.** A scheduled job searches Jooble with the keywords and location from Settings and saves what it finds as `new`. Offers you already have, or dismissed, are skipped.
- **Track the status:** new, saved, applied, interview, rejected, dismissed.
- **Generate a cover letter** with Google Gemini, based on the offer, your profile and your CV. Then edit it, copy it or download it as a PDF.
- **Keep your CV at hand.** Upload a PDF in Settings and open it from any offer page.

![Offer page with a cover letter](docs/screenshots/offer.png)

## Demo and the full app

|                 | Demo (`/demo`)                  | Full app (`/`)       |
| --------------- | ------------------------------- | -------------------- |
| Password        | no                              | yes                  |
| Data            | `localStorage`                  | PostgreSQL           |
| Job search      | live, with a daily limit        | live                 |
| Add from a link | live, with a daily limit        | live                 |
| Daily fetch     | no                              | yes                  |
| Cover letters   | edit, copy and PDF, no AI       | AI, edit, copy, PDF  |
| Settings        | contact details, search defaults | also profile, AI rules and CV |

## Tech stack

Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, PostgreSQL with Drizzle ORM, Google Gemini, cheerio, react-pdf. Hosted on Vercel and Neon.

## How it works

- **Scraper.** Job boards put a schema.org `JobPosting` in their pages for Google. The scraper reads that instead of the visible HTML, so a redesign of the site doesn't break it. It only opens hosts from an allowlist, uses an honest User-Agent and doesn't get around sites that block bots (Pracuj.pl does).
- **Password gate.** `src/proxy.ts` checks every request except the demo. Without the password only `GET` requests to the demo work, because a server action is a `POST` that can be sent to any page.
- **Demo.** It uses the same components as the app. They get their save functions as props: server actions in the app, `localStorage` versions in the demo.
- **Daily fetch.** Vercel Cron calls `/api/cron/fetch-offers` once a day. That path skips the password gate and checks its own secret instead. Duplicates are found by link and by title + company, so a repeated run adds nothing twice.
- **API limits.** Jooble allows 100 requests a day, so results are cached and the demo has its own daily limit, counted in Postgres.

## Run it locally

You need Node.js 20.9 or newer and Docker.

```bash
git clone https://github.com/KondyKox/job-saver.git
cd job-saver
npm install
cp .env.example .env   # then fill it in, see below
docker compose up -d
npm run db:migrate
npm run dev
```

Open http://localhost:3000. The browser asks for a login: the user name can be anything, the password is `APP_PASSWORD`. The demo is at http://localhost:3000/demo.

| Variable            | What it is                                                                 |
| ------------------- | -------------------------------------------------------------------------- |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | Used by Docker to create the database      |
| `DATABASE_URL`      | Connection string with the same values                                     |
| `GEMINI_API_KEY`    | From [Google AI Studio](https://aistudio.google.com/api-keys)              |
| `JOOBLE_API_KEY`    | From [Jooble](https://jooble.org/api/about). The app searches Polish offers |
| `APP_PASSWORD`      | Password to the full app                                                   |
| `CRON_SECRET`       | Long random string that protects the daily fetch                           |

Before generating a cover letter, fill in your profile in Settings. The AI only uses facts from there.

## Project structure

```
src/
  app/            pages, server actions, public demo API
  components/     UI, shared by the app and the demo
  components/demo demo versions of the pages
  db/             Drizzle schema and client
  lib/            scraper, Jooble, Gemini, salary parsing
  lib/demo/       localStorage store, example offers, daily limit
  proxy.ts        password gate
drizzle/          SQL migrations
```

## Plans

- browser extension for saving offers from any site
