import { NextRequest, NextResponse } from "next/server";

export function proxy(req: NextRequest) {
  const password = process.env.APP_PASSWORD;
  if (!password) {
    console.error("No APP PASSWORD in .env!");
    return new NextResponse("Missing APP PASSWORD", {
      status: 500,
    });
  }

  const unauthorized = () =>
    new NextResponse("Unauthorized", {
      status: 401,
      headers: { "WWW-Authenticate": `Basic realm="job-saver"` },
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
