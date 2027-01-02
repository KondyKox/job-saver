import { db } from "@/db";
import { offers } from "@/db/schema";
import { and, asc, eq, gt } from "drizzle-orm";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const secret = process.env.BOT_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`)
    return Response.json({ message: "Unauthorized." }, { status: 401 });

  const afterId = req.nextUrl.searchParams.get("afterId");
  if (!afterId || !/^\d+$/.test(afterId))
    return Response.json({ message: "Invalid afterId" }, { status: 400 });

  const rows = await db
    .select({
      id: offers.id,
      title: offers.title,
      company: offers.company,
      location: offers.location,
      url: offers.url,
      salaryMin: offers.salaryMin,
      salaryMax: offers.salaryMax,
      salaryCurrency: offers.salaryCurrency,
      salaryUnit: offers.salaryUnit,
    })
    .from(offers)
    .where(and(gt(offers.id, Number(afterId)), eq(offers.status, "new")))
    .orderBy(asc(offers.id))
    .limit(50);

  return Response.json(rows);
}
