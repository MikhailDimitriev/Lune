import { NextResponse, type NextRequest } from "next/server";

import { auth } from "~/shared/auth";
import { resolveAdminAccess } from "~/shared/lib/adminAccess";

export async function proxy(request: NextRequest) {
  const session = await auth();
  const access = resolveAdminAccess(session?.user);

  if (access === "login") {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (access === "forbidden") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
