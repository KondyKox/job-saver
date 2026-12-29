import type { DemoScrapeResponse } from "@/lib/demo/types";
import { takeDemoRequest } from "@/lib/demo/usage";
import {
  normalizeUrl,
  parseOfferFromUrl,
  scrapeErrorMessage,
} from "@/lib/scraper";
import { assertAllowedUrl } from "@/lib/scraper/http";
import type { NextRequest } from "next/server";

const reply = (body: DemoScrapeResponse, status = 200) =>
  Response.json(body, { status });

/** Public (see `proxy.ts`): reads one offer page for the demo, with a daily limit. */
export async function GET(req: NextRequest) {
  const url = normalizeUrl(req.nextUrl.searchParams.get("url") ?? "");
  if (!url) {
    return reply({ ok: false, message: "Paste a valid URL first." }, 400);
  }

  try {
    assertAllowedUrl(url); // before the limit, so unsupported sites don't use it up

    if (!(await takeDemoRequest("scrape"))) {
      return reply(
        {
          ok: false,
          message:
            "The demo used up its fetches for today. Fill in the fields manually.",
        },
        429,
      );
    }

    const offer = await parseOfferFromUrl(url);
    return reply({
      ok: true,
      // field by field, so `raw` stays on the server
      data: {
        title: offer.title,
        company: offer.company,
        description: offer.description,
        url: offer.url,
        postedAt: offer.postedAt?.toISOString() ?? null,
        expiresAt: offer.expiresAt?.toISOString() ?? null,
        remote: offer.remote,
        location: offer.location,
        employmentType: offer.employmentType,
        salary: offer.salary,
      },
    });
  } catch (err) {
    console.error("Demo scrape failed:", err);
    return reply({ ok: false, message: scrapeErrorMessage(err) }, 422);
  }
}
