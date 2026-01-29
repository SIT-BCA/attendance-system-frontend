import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const isLoggedIn =
    request.cookies.get("attendance_logged_in")?.value === "true";

  const role = request.cookies.get("attendance_role")?.value;
  const { pathname } = request.nextUrl;

  // 🚫 Not logged in → login
  if (!isLoggedIn && pathname !== "/login") {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 🚫 Logged-in user opening login page
  if (isLoggedIn && pathname === "/login") {
    return NextResponse.redirect(
      new URL(
        role === "teacher" ? "/teacher/dashboard" : "/dashboard",
        request.url
      )
    );
  }

  // 🚫 Teacher accessing admin pages
  if (isLoggedIn && role === "teacher" && pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(
      new URL("/teacher/dashboard", request.url)
    );
  }

  // 🚫 Admin accessing teacher pages
  if (isLoggedIn && role === "admin" && pathname.startsWith("/teacher")) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/teacher/:path*", "/login"],
};
