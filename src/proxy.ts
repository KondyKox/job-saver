import { NextRequest, NextResponse } from "next/server";

/** Paths that work without the password. */
const PUBLIC_PATHS = ["/demo", "/api/demo", "/api/cron", "/api/bot", "/fonts"];

/**
 * Only GET and HEAD are public. A server action is a POST that can be sent to
 * ANY page, so an open POST on /demo would let strangers call the real
 * actions (delete an offer, save settings...).
 */
const isPublic = (req: NextRequest) => {
  if (req.method !== "GET" && req.method !== "HEAD") return false;

  const { pathname } = req.nextUrl;
  return PUBLIC_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
};

/** What the browser shows after "Cancel" in the password prompt: it goes to the demo. */
const UNAUTHORIZED_PAGE = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="refresh" content="0;url=/demo">
    <title>Job Saver</title>
  </head>
  <body>This app is private. <a href="/demo">Open the demo</a></body>
</html>`;

export function proxy(req: NextRequest) {
  if (isPublic(req)) return NextResponse.next();

  const password = process.env.APP_PASSWORD;
  if (!password) {
    console.error("No APP PASSWORD in .env!");
    return new NextResponse("Missing APP PASSWORD", {
      status: 500,
    });
  }

  const unauthorized = () =>
    new NextResponse(UNAUTHORIZED_PAGE, {
      status: 401,
      headers: {
        "WWW-Authenticate": `Basic realm="job-saver"`,
        "Content-Type": "text/html; charset=utf-8",
      },
    });

  const header = req.headers.get("authorization");
  if (!header?.startsWith("Basic ")) {
    return unauthorized();
  }

  try {
    const userHeader = atob(header.slice(6));
    const index = userHeader.indexOf(":");
    const userPassword = userHeader.slice(index + 1);

    if (userPassword !== password) {
      return unauthorized();
    }

    return NextResponse.next();
  } catch (err) {
    console.error(err);
    return unauthorized();
  }
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
