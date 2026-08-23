import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const isLoginPage = req.nextUrl.pathname === "/admin/login";
  const isLoggedIn = !!req.auth;

  if (isLoginPage) {
    if (isLoggedIn) {
      return NextResponse.redirect(new URL("/admin", req.nextUrl));
    }
    return NextResponse.next();
  }

  if (!isLoggedIn) {
    const loginUrl = new URL("/admin/login", req.nextUrl);
    const res = NextResponse.redirect(loginUrl);
    // Stash the intended destination in a short-lived cookie instead of a
    // query param, so the login URL stays clean (no ?callbackUrl=... in
    // the address bar) while still returning the user where they came from.
    res.cookies.set("admin_callback", req.nextUrl.pathname, {
      path: "/admin",
      httpOnly: true,
      sameSite: "lax",
      maxAge: 300,
    });
    return res;
  }

  // RBAC: Pengaturan (store settings + account management) is admin-only.
  const isAdminOnlyPath = req.nextUrl.pathname.startsWith("/admin/pengaturan");
  if (isAdminOnlyPath && req.auth?.user.role !== "admin") {
    return NextResponse.redirect(new URL("/admin", req.nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*"],
};
