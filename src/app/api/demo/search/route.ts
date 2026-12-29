import type { DemoSearchResponse } from "@/lib/demo/types";
import { takeDemoRequest } from "@/lib/demo/usage";
import { cachedJoobleSearch } from "@/lib/jooble-cache";
import type { NextRequest } from "next/server";

const MAX_LENGTH = 100;
const MAX_PAGE = 50;

const reply = (body: DemoSearchResponse, status = 200) =>
  Response.json(body, { status });

/** Public (see `proxy.ts`): job search for the demo, with a daily limit. */
export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  // same text = same cache entry, so " React " doesn't cost another request
  const keywords = params.get("keywords")?.trim().toLowerCase() ?? "";
  const location = params.get("location")?.trim().toLowerCase() ?? "";
  const page = Number(params.get("page") ?? 1);

  if (
    !keywords ||
    !location ||
    keywords.length > MAX_LENGTH ||
    location.length > MAX_LENGTH ||
    !Number.isInteger(page) ||
    page < 1 ||
    page > MAX_PAGE
  ) {
    return reply({ ok: false, message: "Invalid search." }, 400);
  }

  try {
    if (!(await takeDemoRequest("search"))) {
      return reply(
        {
          ok: false,
          message: "The demo used up its searches for today. Come back tomorrow.",
        },
        429,
      );
    }

    const result = await cachedJoobleSearch(keywords, location, page);
    return reply({ ok: true, ...result });
  } catch (err) {
    console.error("Demo search failed:", err);
    return reply(
      { ok: false, message: "Search failed. Try again later." },
      502,
    );
  }
}
