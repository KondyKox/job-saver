import { getCvFile } from "@/lib/cv";
import { connection } from "next/server";

/** Private: `/api/cv` isn't on the public list in `proxy.ts`, so it needs the password. */
export async function GET() {
  await connection();

  const file = await getCvFile();
  if (!file) return new Response("No CV uploaded.", { status: 404 });

  return new Response(new Uint8Array(file.data), {
    headers: {
      "Content-Type": "application/pdf",
      // filename* because headers can't hold letters like "ł" directly
      "Content-Disposition": `inline; filename*=UTF-8''${encodeURIComponent(file.fileName).replace(/['()*]/g, "_")}`,
      "Cache-Control": "private, no-store", // always the newest version
      "X-Content-Type-Options": "nosniff",
    },
  });
}
