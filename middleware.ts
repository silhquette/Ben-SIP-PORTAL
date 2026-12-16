import { NextResponse, type NextRequest } from "next/server";

const COOKIE_NAME = "ben_sip_portal_session";
const PUBLIC_ROUTES = ["/", "/login", "/signup"];
const AUTHENTICATED_ONLY_ROUTES = ["/login", "/signup"];

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  const hasSession = request.cookies.has(COOKIE_NAME);

  if (hasSession && AUTHENTICATED_ONLY_ROUTES.includes(pathname)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }
  if (!hasSession && !PUBLIC_ROUTES.includes(pathname)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"] };
