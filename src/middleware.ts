import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { COOKIE } from "./enum/auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/admin")) {
    const access_token = request.cookies.get(COOKIE.ACCESS_TOKEN)?.value;
    if (!access_token && pathname !== "/admin/login") {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    } else if (access_token && pathname === "/admin/login") {
      const loginUrl = new URL("/admin", request.url);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/admin/:path*",
};
