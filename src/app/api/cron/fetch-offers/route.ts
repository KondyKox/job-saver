import { fetchNewOffers } from "@/lib/fetch-offers";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`)
    return Response.json({ message: "Unauthorized" }, { status: 401 });

  try {
    const result = await fetchNewOffers();
    console.log("Fetched offers:", result);
    return Response.json(result);
  } catch (err) {
    console.error("Failed to fetch offers:", err);
    return Response.json({ message: "Fetch failed" }, { status: 500 });
  }
}
